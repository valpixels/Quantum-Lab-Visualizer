import { WebSocketServer, WebSocket } from "ws";
import { IncomingMessage } from "http";
import { Server } from "http";
import { createHash, randomBytes, randomUUID, timingSafeEqual } from "node:crypto";
import { logger } from "../lib/logger";

const MAX_NAME_LENGTH = 32;
const MAX_ROOM_CODE_LENGTH = 24;
const MAX_BROADCAST_LENGTH = 500;
const MAX_MESSAGE_BYTES = 16 * 1024;
const MIN_TEACHER_CODE_LENGTH = 12;
const VALID_ROOM_CODE = /^[A-Z0-9-]+$/;
const VALID_PARTICIPANT_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const VALID_ROLES = new Set(["teacher", "student"]);
const VALID_VIEWS = new Set(["lessons", "bloch", "circuit", "experiments"]);
const TEACHER_ACCESS_CODE = process.env.TEACHER_ACCESS_CODE?.trim() ?? "";

interface Client {
  ws: WebSocket;
  role: "teacher" | "student";
  clientId: string;
  synced: boolean;
  name: string;
  sessionCode: string;
  participantId: string;
}

interface TeacherState {
  currentLessonId: string | null;
  blochState: { theta: number; phi: number };
  circuitGates: CircuitGate[];
  activeView: "lessons" | "bloch" | "circuit" | "experiments";
}

interface CircuitGate {
  id: string;
  type: string;
  qubit: number;
  step: number;
}

interface WSMessage {
  type: string;
  payload?: Record<string, unknown>;
  clientId?: string;
}

interface ClassroomSession {
  clients: Map<string, Client>;
  teacherState: TeacherState;
  teacherApiTokenHash: Buffer | null;
}

const sessions = new Map<string, ClassroomSession>();
const clients = new Map<string, Client>();

function createTeacherState(): TeacherState {
  return {
    currentLessonId: null,
    blochState: { theta: 0, phi: 0 },
    circuitGates: [],
    activeView: "lessons",
  };
}

function broadcastToSession(
  sessionCode: string,
  message: WSMessage,
  excludeClientId?: string,
) {
  const session = sessions.get(sessionCode);
  if (!session) return;
  const data = JSON.stringify(message);
  session.clients.forEach((client, id) => {
    if (id !== excludeClientId && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(data);
    }
  });
}

function broadcastToSyncedStudents(sessionCode: string, message: WSMessage) {
  const session = sessions.get(sessionCode);
  if (!session) return;
  const data = JSON.stringify(message);
  session.clients.forEach((client) => {
    if (client.role === "student" && client.synced && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(data);
    }
  });
}

function broadcastToAllStudents(sessionCode: string, message: WSMessage) {
  const session = sessions.get(sessionCode);
  if (!session) return;
  const data = JSON.stringify(message);
  session.clients.forEach((client) => {
    if (client.role === "student" && client.ws.readyState === WebSocket.OPEN) {
      client.ws.send(data);
    }
  });
}

function getClientList(sessionCode: string) {
  const session = sessions.get(sessionCode);
  if (!session) return [];
  return Array.from(session.clients.values()).map((c) => ({
    clientId: c.clientId,
    role: c.role,
    synced: c.synced,
    name: c.name,
  }));
}

function hasTeacher(session: ClassroomSession): boolean {
  return Array.from(session.clients.values()).some((c) => c.role === "teacher");
}

function normalizeSessionCode(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toUpperCase();
  if (
    normalized.length < 4 ||
    normalized.length > MAX_ROOM_CODE_LENGTH ||
    !VALID_ROOM_CODE.test(normalized)
  ) {
    return null;
  }
  return normalized;
}

function normalizeParticipantId(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase();
  return VALID_PARTICIPANT_ID.test(normalized) ? normalized : null;
}

function hashTeacherApiToken(token: string): Buffer {
  return createHash("sha256").update(token).digest();
}

export function isTeacherApiTokenValid(
  sessionCodeValue: string,
  token: string | undefined,
): boolean {
  const sessionCode = normalizeSessionCode(sessionCodeValue);
  if (!sessionCode || !token || token.length > 256) return false;
  const tokenHash = sessions.get(sessionCode)?.teacherApiTokenHash;
  return Boolean(
    tokenHash &&
      timingSafeEqual(tokenHash, hashTeacherApiToken(token)),
  );
}

export function isActiveClassroomMember(
  sessionCodeValue: string,
  participantIdValue: string,
): boolean {
  const sessionCode = normalizeSessionCode(sessionCodeValue);
  const participantId = normalizeParticipantId(participantIdValue);
  if (!sessionCode || !participantId) return false;
  return Array.from(sessions.get(sessionCode)?.clients.values() ?? []).some(
    (client) => client.participantId === participantId,
  );
}

export function isActiveClassroomStudent(
  sessionCodeValue: string,
  participantIdValue: string,
): boolean {
  const sessionCode = normalizeSessionCode(sessionCodeValue);
  const participantId = normalizeParticipantId(participantIdValue);
  if (!sessionCode || !participantId) return false;
  return Array.from(sessions.get(sessionCode)?.clients.values() ?? []).some(
    (client) =>
      client.role === "student" && client.participantId === participantId,
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function stringLength(value: string): number {
  return Array.from(value).length;
}

function matchesTeacherCode(candidate: unknown): boolean {
  if (
    !TEACHER_ACCESS_CODE ||
    stringLength(TEACHER_ACCESS_CODE) < MIN_TEACHER_CODE_LENGTH ||
    typeof candidate !== "string" ||
    stringLength(candidate) < MIN_TEACHER_CODE_LENGTH ||
    stringLength(candidate) > 128
  ) {
    return false;
  }
  const expectedHash = createHash("sha256").update(TEACHER_ACCESS_CODE).digest();
  const candidateHash = createHash("sha256").update(candidate.trim()).digest();
  return timingSafeEqual(expectedHash, candidateHash);
}

function getOrCreateSession(sessionCode: string): ClassroomSession {
  const existing = sessions.get(sessionCode);
  if (existing) return existing;
  const session: ClassroomSession = {
    clients: new Map(),
    teacherState: createTeacherState(),
    teacherApiTokenHash: null,
  };
  sessions.set(sessionCode, session);
  return session;
}

function send(ws: WebSocket, message: WSMessage) {
  if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify(message));
}

function sanitizeTeacherStateUpdate(
  value: unknown,
): Partial<TeacherState> | null {
  if (!isRecord(value)) return null;
  const update: Partial<TeacherState> = {};

  if ("currentLessonId" in value) {
    const lessonId = value.currentLessonId;
    if (
      lessonId !== null &&
      (typeof lessonId !== "string" || stringLength(lessonId) > 120)
    ) {
      return null;
    }
    update.currentLessonId = lessonId;
  }

  if ("activeView" in value) {
    if (typeof value.activeView !== "string" || !VALID_VIEWS.has(value.activeView)) {
      return null;
    }
    update.activeView = value.activeView as TeacherState["activeView"];
  }

  if ("blochState" in value) {
    const blochState = value.blochState;
    if (
      !isRecord(blochState) ||
      typeof blochState.theta !== "number" ||
      !Number.isFinite(blochState.theta) ||
      typeof blochState.phi !== "number" ||
      !Number.isFinite(blochState.phi)
    ) {
      return null;
    }
    update.blochState = { theta: blochState.theta, phi: blochState.phi };
  }

  if ("circuitGates" in value) {
    if (
      !Array.isArray(value.circuitGates) ||
      value.circuitGates.length > 256 ||
      !value.circuitGates.every(
        (gate) =>
          isRecord(gate) &&
          typeof gate.id === "string" &&
          stringLength(gate.id) <= 64 &&
          typeof gate.type === "string" &&
          stringLength(gate.type) <= 24 &&
          Number.isInteger(gate.qubit) &&
          Number.isInteger(gate.step),
      )
    ) {
      return null;
    }
    update.circuitGates = value.circuitGates as CircuitGate[];
  }

  return update;
}

export function setupWebSocketServer(server: Server) {
  const wss = new WebSocketServer({
    server,
    path: "/ws",
    maxPayload: MAX_MESSAGE_BYTES,
  });

  wss.on("connection", (ws: WebSocket, _req: IncomingMessage) => {
    const clientId = randomUUID();
    logger.info({ clientId }, "WebSocket client connected");

    ws.on("message", (data) => {
      let msg: WSMessage;
      try {
        msg = JSON.parse(data.toString()) as WSMessage;
      } catch {
        return;
      }

      const client = clients.get(clientId);

      switch (msg.type) {
        case "join": {
          if (client || !isRecord(msg.payload)) break;
          const payload = msg.payload;
          const requestedRole = payload.role;
          const name = typeof payload.name === "string" ? payload.name.trim() : "";
          const sessionCode = normalizeSessionCode(payload.sessionCode);
          const participantId = normalizeParticipantId(payload.participantId);

          if (typeof requestedRole !== "string" || !VALID_ROLES.has(requestedRole)) {
            send(ws, {
              type: "join_rejected",
              payload: { reason: "Choose Teacher or Student to join." },
            });
            return;
          }
          if (!name || stringLength(name) > MAX_NAME_LENGTH) {
            send(ws, {
              type: "join_rejected",
              payload: { reason: `Name must be between 1 and ${MAX_NAME_LENGTH} characters.` },
            });
            return;
          }
          if (!sessionCode) {
            send(ws, {
              type: "join_rejected",
              payload: {
                reason: `Class code must be 4–${MAX_ROOM_CODE_LENGTH} letters, numbers, or hyphens.`,
              },
            });
            return;
          }
          if (!participantId) {
            send(ws, {
              type: "join_rejected",
              payload: { reason: "This browser needs a valid classroom participant ID." },
            });
            return;
          }

          let session = sessions.get(sessionCode);
          let teacherApiToken: string | null = null;
          if (requestedRole === "teacher") {
            if (!TEACHER_ACCESS_CODE || stringLength(TEACHER_ACCESS_CODE) < MIN_TEACHER_CODE_LENGTH) {
              send(ws, {
                type: "join_rejected",
                payload: {
                  reason: "Teacher access is not configured. Ask the classroom administrator.",
                },
              });
              return;
            }
            if (!matchesTeacherCode(payload.teacherAccessCode)) {
              send(ws, {
                type: "join_rejected",
                payload: { reason: "The teacher access code is incorrect." },
              });
              return;
            }
            session = session ?? getOrCreateSession(sessionCode);
            if (hasTeacher(session)) {
              send(ws, {
                type: "join_rejected",
                payload: { reason: "A teacher is already active in this classroom." },
              });
              return;
            }
            teacherApiToken = randomBytes(32).toString("base64url");
            session.teacherApiTokenHash = hashTeacherApiToken(teacherApiToken);
          } else if (!session || session.clients.size === 0) {
            send(ws, {
              type: "join_rejected",
              payload: { reason: "Classroom not found. Check the class code with your teacher." },
            });
            return;
          }

          const synced =
            requestedRole === "student" &&
            (typeof payload.synced === "boolean" ? payload.synced : true);
          const newClient: Client = {
            ws,
            role: requestedRole as Client["role"],
            clientId,
            synced,
            name,
            sessionCode,
            participantId,
          };
          session.clients.set(clientId, newClient);
          clients.set(clientId, newClient);

          send(ws, {
            type: "joined",
            payload: {
              clientId,
              role: newClient.role,
              sessionCode,
              participantId,
              synced,
              teacherState: session.teacherState,
              clients: getClientList(sessionCode),
              ...(teacherApiToken ? { teacherApiToken } : {}),
            },
          });

          broadcastToSession(
            sessionCode,
            { type: "client_list_update", payload: { clients: getClientList(sessionCode) } },
            clientId,
          );
          logger.info({ clientId, role: newClient.role }, "Client joined classroom");
          break;
        }

        case "teacher_state_update": {
          if (client?.role !== "teacher") break;
          const session = sessions.get(client.sessionCode);
          const update = sanitizeTeacherStateUpdate(msg.payload);
          if (!session || !update) break;
          session.teacherState = { ...session.teacherState, ...update };
          broadcastToSyncedStudents(client.sessionCode, {
            type: "state_sync",
            payload: { teacherState: session.teacherState },
          });
          break;
        }

        case "unsync": {
          if (client?.role !== "student") break;
          client.synced = false;
          clients.set(clientId, client);
          sessions.get(client.sessionCode)?.clients.set(clientId, client);
          broadcastToSession(client.sessionCode, {
            type: "client_list_update",
            payload: { clients: getClientList(client.sessionCode) },
          });
          send(ws, { type: "unsync_confirmed", payload: {} });
          break;
        }

        case "resync": {
          if (client?.role !== "student") break;
          client.synced = true;
          clients.set(clientId, client);
          const session = sessions.get(client.sessionCode);
          if (!session) break;
          session.clients.set(clientId, client);
          send(ws, {
            type: "state_sync",
            payload: { teacherState: session.teacherState },
          });
          broadcastToSession(client.sessionCode, {
            type: "client_list_update",
            payload: { clients: getClientList(client.sessionCode) },
          });
          break;
        }

        case "broadcast_message": {
          if (client?.role !== "teacher") break;
          const payload = msg.payload;
          const text = isRecord(payload) && typeof payload.text === "string"
            ? payload.text.trim()
            : "";
          if (!text || stringLength(text) > MAX_BROADCAST_LENGTH) break;
          broadcastToAllStudents(client.sessionCode, {
            type: "broadcast_message",
            payload: {
              text,
              from: client.name,
              timestamp: Date.now(),
            },
          });
          logger.info({ clientId, textLength: stringLength(text) }, "Teacher broadcast sent");
          break;
        }

        case "ping": {
          send(ws, { type: "pong" });
          break;
        }

        default:
          break;
      }
    });

    ws.on("close", () => {
      const c = clients.get(clientId);
      logger.info({ clientId, role: c?.role }, "WebSocket client disconnected");
      clients.delete(clientId);
      if (!c) return;
      const session = sessions.get(c.sessionCode);
      if (!session) return;
      session.clients.delete(clientId);
      if (c.role === "teacher") session.teacherApiTokenHash = null;
      broadcastToSession(c.sessionCode, {
        type: "client_list_update",
        payload: { clients: getClientList(c.sessionCode) },
      });
      if (session.clients.size === 0) sessions.delete(c.sessionCode);
    });

    ws.on("error", (err) => {
      logger.error({ clientId, err }, "WebSocket error");
    });
  });

  logger.info("WebSocket server setup complete on /ws");
  return wss;
}
