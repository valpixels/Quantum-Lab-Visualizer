export type Role = "teacher" | "student";

export interface ClientInfo {
  clientId: string;
  role: Role;
  synced: boolean;
  name: string;
}

export interface BlochState {
  theta: number;
  phi: number;
}

export interface CircuitGate {
  id: string;
  type: string;
  qubit: number;
  step: number;
  target?: number;
}

export interface TeacherState {
  currentLessonId: string | null;
  blochState: BlochState;
  circuitGates: CircuitGate[];
  activeView: "lessons" | "bloch" | "circuit" | "experiments";
}

export interface WSMessage {
  type: string;
  payload?: Record<string, unknown>;
}

export interface PendingJoin {
  role: Role;
  name: string;
  sessionCode: string;
  participantId: string;
  teacherAccessCode?: string;
  synced: boolean;
}

type MessageHandler = (msg: WSMessage) => void;

class QuantumWebSocket {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, MessageHandler[]>();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private connected = false;

  connect() {
    if (
      this.ws &&
      (this.ws.readyState === WebSocket.CONNECTING ||
        this.ws.readyState === WebSocket.OPEN)
    ) {
      return;
    }
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const host = window.location.host;
    const url = `${protocol}//${host}/ws`;

    const socket = new WebSocket(url);
    this.ws = socket;

    socket.onopen = () => {
      if (this.ws !== socket) return;
      this.connected = true;
      this.emit({ type: "connected" });
    };

    socket.onmessage = (event) => {
      if (this.ws !== socket) return;
      try {
        const msg = JSON.parse(event.data as string) as WSMessage;
        this.emit(msg);
      } catch {
      }
    };

    socket.onclose = () => {
      if (this.ws !== socket) return;
      this.connected = false;
      this.ws = null;
      this.emit({ type: "disconnected" });
      this.scheduleReconnect();
    };

    socket.onerror = () => {
      if (this.ws === socket) socket.close();
    };
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, 2000);
  }

  send(msg: WSMessage) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(msg));
    }
  }

  on(type: string, handler: MessageHandler) {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, []);
    }
    this.handlers.get(type)!.push(handler);
  }

  off(type: string, handler: MessageHandler) {
    const list = this.handlers.get(type) ?? [];
    this.handlers.set(
      type,
      list.filter((h) => h !== handler)
    );
  }

  private emit(msg: WSMessage) {
    (this.handlers.get(msg.type) ?? []).forEach((h) => h(msg));
    (this.handlers.get("*") ?? []).forEach((h) => h(msg));
  }

  isConnected() {
    return this.connected;
  }

  disconnect() {
    if (this.reconnectTimer) clearTimeout(this.reconnectTimer);
    this.ws?.close();
  }
}

export const quantumWS = new QuantumWebSocket();
