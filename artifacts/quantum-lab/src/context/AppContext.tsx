import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import {
  quantumWS,
  Role,
  ClientInfo,
  TeacherState,
  WSMessage,
  PendingJoin,
} from "@/lib/websocket";
import { Language } from "@/lib/i18n";
import { getProgramStartDate, setProgramStartDate, getCurrentDay, TOTAL_DAYS } from "@/lib/lessons";
import { setTeacherApiToken } from "@/lib/teacher-api-auth";

const PARTICIPANT_ID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getOrCreateParticipantId(sessionCode: string): string {
  const storageKey = `quantum-participant-${sessionCode.trim().toUpperCase()}`;
  try {
    const storedId = sessionStorage.getItem(storageKey);
    if (storedId && PARTICIPANT_ID_PATTERN.test(storedId)) return storedId;
  } catch {
    // Continue with an in-memory participant ID if storage is unavailable.
  }

  const participantId = crypto.randomUUID();
  try {
    sessionStorage.setItem(storageKey, participantId);
  } catch {
    // This visit can still use the generated ID.
  }
  return participantId;
}

export interface BroadcastMessage {
  text: string;
  from: string;
  timestamp: number;
}

interface AppState {
  role: Role | null;
  clientId: string | null;
  clientName: string | null;
  sessionCode: string | null;
  participantId: string | null;
  connected: boolean;
  synced: boolean;
  clients: ClientInfo[];
  teacherState: TeacherState;
  joinError: string | null;
  language: Language;
  selfTeachingMode: boolean;
  programStartDate: string | null;
  currentDay: number;
  broadcastMessages: BroadcastMessage[];
}

interface AppContextValue extends AppState {
  join: (role: Role, name: string, sessionCode: string, teacherAccessCode?: string) => void;
  unsync: () => void;
  resync: () => void;
  updateTeacherState: (update: Partial<TeacherState>) => void;
  setLanguage: (lang: Language) => void;
  enableSelfTeachingMode: () => void;
  startProgram: () => void;
  sendBroadcast: (text: string) => void;
  dismissBroadcast: (timestamp: number) => void;
}

const defaultTeacherState: TeacherState = {
  currentLessonId: null,
  blochState: { theta: 0, phi: 0 },
  circuitGates: [],
  activeView: "lessons",
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const programStartDate = getProgramStartDate();
    return {
      role: null,
      clientId: null,
      clientName: null,
      sessionCode: null,
      participantId: null,
      connected: false,
      synced: false,
      clients: [],
      teacherState: defaultTeacherState,
      joinError: null,
      language: (localStorage.getItem("quantum_lang") as Language) ?? "en",
      selfTeachingMode: false,
      programStartDate,
      currentDay: programStartDate ? getCurrentDay(programStartDate) : 1,
      broadcastMessages: [],
    };
  });

  const pendingJoinRef = useRef<PendingJoin | null>(null);
  const hasJoinedRef = useRef(false);
  const reconnectingRef = useRef(false);
  const retryJoinTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sendJoin = useCallback((pendingJoin: PendingJoin) => {
    quantumWS.send({
      type: "join",
      payload: {
        role: pendingJoin.role,
        name: pendingJoin.name,
        sessionCode: pendingJoin.sessionCode,
        participantId: pendingJoin.participantId,
        teacherAccessCode: pendingJoin.teacherAccessCode,
        synced: pendingJoin.synced,
      },
    });
  }, []);

  useEffect(() => {
    quantumWS.connect();

    const onConnected = () => {
      setState((s) => ({ ...s, connected: true }));
      if (pendingJoinRef.current) sendJoin(pendingJoinRef.current);
    };
    const onDisconnected = () => {
      setState((s) => ({ ...s, connected: false }));
      setTeacherApiToken(null);
      if (hasJoinedRef.current) reconnectingRef.current = true;
    };
    const onJoined = (msg: WSMessage) => {
      const payload = msg.payload as {
        clientId: string;
        role: Role;
        sessionCode: string;
        participantId: string;
        synced: boolean;
        teacherState: TeacherState;
        clients: ClientInfo[];
        teacherApiToken?: string;
      };
      setTeacherApiToken(payload.teacherApiToken ?? null);
      hasJoinedRef.current = true;
      reconnectingRef.current = false;
      if (retryJoinTimerRef.current) clearTimeout(retryJoinTimerRef.current);
      retryJoinTimerRef.current = null;
      if (pendingJoinRef.current) {
        pendingJoinRef.current = {
          ...pendingJoinRef.current,
          synced: payload.synced,
        };
      }
      setState((s) => ({
        ...s,
        clientId: payload.clientId,
        role: payload.role,
        sessionCode: payload.sessionCode,
        participantId: payload.participantId,
        synced: payload.synced,
        teacherState: payload.teacherState,
        clients: payload.clients,
        joinError: null,
      }));
    };
    const onJoinRejected = (msg: WSMessage) => {
      const payload = msg.payload as { reason: string };
      if (
        reconnectingRef.current &&
        payload.reason?.startsWith("Classroom not found")
      ) {
        if (!retryJoinTimerRef.current) {
          retryJoinTimerRef.current = setTimeout(() => {
            retryJoinTimerRef.current = null;
            if (quantumWS.isConnected() && pendingJoinRef.current) {
              sendJoin(pendingJoinRef.current);
            }
          }, 1500);
        }
        return;
      }
      pendingJoinRef.current = null;
      hasJoinedRef.current = false;
      reconnectingRef.current = false;
      setTeacherApiToken(null);
      setState((s) => ({
        ...s,
        joinError: payload.reason,
        role: null,
        clientId: null,
        sessionCode: null,
        participantId: null,
        synced: false,
        clients: [],
      }));
    };
    const onStateSync = (msg: WSMessage) => {
      const payload = msg.payload as { teacherState: TeacherState };
      setState((s) => ({ ...s, teacherState: payload.teacherState }));
    };
    const onClientListUpdate = (msg: WSMessage) => {
      const payload = msg.payload as { clients: ClientInfo[] };
      setState((s) => ({ ...s, clients: payload.clients }));
    };
    const onUnsyncConfirmed = () => setState((s) => ({ ...s, synced: false }));
    const onBroadcastMessage = (msg: WSMessage) => {
      const payload = msg.payload as unknown as BroadcastMessage;
      setState((s) => ({
        ...s,
        broadcastMessages: [...s.broadcastMessages, payload],
      }));
    };

    quantumWS.on("connected", onConnected);
    quantumWS.on("disconnected", onDisconnected);
    quantumWS.on("joined", onJoined);
    quantumWS.on("join_rejected", onJoinRejected);
    quantumWS.on("state_sync", onStateSync);
    quantumWS.on("client_list_update", onClientListUpdate);
    quantumWS.on("unsync_confirmed", onUnsyncConfirmed);
    quantumWS.on("broadcast_message", onBroadcastMessage);

    return () => {
      quantumWS.off("connected", onConnected);
      quantumWS.off("disconnected", onDisconnected);
      quantumWS.off("joined", onJoined);
      quantumWS.off("join_rejected", onJoinRejected);
      quantumWS.off("state_sync", onStateSync);
      quantumWS.off("client_list_update", onClientListUpdate);
      quantumWS.off("unsync_confirmed", onUnsyncConfirmed);
      quantumWS.off("broadcast_message", onBroadcastMessage);
      if (retryJoinTimerRef.current) clearTimeout(retryJoinTimerRef.current);
    };
  }, [sendJoin]);

  const join = useCallback((role: Role, name: string, sessionCode: string, teacherAccessCode?: string) => {
    const participantId = getOrCreateParticipantId(sessionCode);
    const pendingJoin: PendingJoin = {
      role,
      name,
      sessionCode,
      participantId,
      teacherAccessCode,
      synced: role === "student",
    };
    pendingJoinRef.current = pendingJoin;
    hasJoinedRef.current = false;
    reconnectingRef.current = false;
    setTeacherApiToken(null);
    setState((s) => ({ ...s, clientName: name, sessionCode, participantId, joinError: null }));
    sendJoin(pendingJoin);
  }, [sendJoin]);

  const unsync = useCallback(() => {
    if (pendingJoinRef.current) pendingJoinRef.current.synced = false;
    quantumWS.send({ type: "unsync" });
    setState((s) => ({ ...s, synced: false }));
  }, []);

  const resync = useCallback(() => {
    if (pendingJoinRef.current) pendingJoinRef.current.synced = true;
    quantumWS.send({ type: "resync" });
    setState((s) => ({ ...s, synced: true }));
  }, []);

  const updateTeacherState = useCallback((update: Partial<TeacherState>) => {
    setState((s) => {
      if (s.role !== "teacher") return s;
      const next = { ...s.teacherState, ...update };
      quantumWS.send({ type: "teacher_state_update", payload: update as Record<string, unknown> });
      return { ...s, teacherState: next };
    });
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    localStorage.setItem("quantum_lang", lang);
    setState((s) => ({ ...s, language: lang }));
  }, []);

  const enableSelfTeachingMode = useCallback(() => {
    setState((s) => ({ ...s, selfTeachingMode: true }));
  }, []);

  const startProgram = useCallback(() => {
    const date = setProgramStartDate();
    setState((s) => ({ ...s, programStartDate: date, currentDay: 1 }));
  }, []);

  const sendBroadcast = useCallback((text: string) => {
    const boundedText = Array.from(text.trim()).slice(0, 500).join("");
    if (!boundedText) return;
    quantumWS.send({ type: "broadcast_message", payload: { text: boundedText } });
  }, []);

  const dismissBroadcast = useCallback((timestamp: number) => {
    setState((s) => ({
      ...s,
      broadcastMessages: s.broadcastMessages.filter((m) => m.timestamp !== timestamp),
    }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        ...state,
        join,
        unsync,
        resync,
        updateTeacherState,
        setLanguage,
        enableSelfTeachingMode,
        startProgram,
        sendBroadcast,
        dismissBroadcast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
