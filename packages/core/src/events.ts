import type { Json } from "./types";

export type AgentEventType =
  | "run.started"
  | "message.started"
  | "message.delta"
  | "message.completed"
  | "tool.call"
  | "run.completed"
  | "run.error"
  | "approval.request";

export interface AgentEvent {
  type: AgentEventType;
  data: Json;
}

export function encodeSSE(event: AgentEvent): string {
  return `event: ${event.type}\ndata: ${JSON.stringify(event.data)}\n\n`;
}
