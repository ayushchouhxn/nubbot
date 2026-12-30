export type Json =
  string | number | boolean | null | Json[] | { [key: string]: Json };

export type UserRole = "admin" | "member";

export interface User {
  id: string;
  email: string;
  name: string | null;
  role: UserRole;
  createdAt: string;
}

export interface Session {
  id: string;
  userId: string;
  expiresAt: string;
  createdAt: string;
}

export interface Bot {
  id: string;
  name: string;
  instructions: string;
  model: string;
  visibility: "private" | "public";
  ownerId: string;
  isolated: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Thread {
  id: string;
  userId: string;
  botId: string;
  title: string | null;
  createdAt: string;
  updatedAt: string;
}

export type MessageRole = "user" | "assistant" | "tool";

export interface ToolCall {
  id: string;
  name: string;
  args: Json;
}

export interface ToolResult {
  toolCallId: string;
  output: Json;
  isError?: boolean;
}

export interface MessageContent {
  text?: string;
  parts?: Json[];
  toolCalls?: ToolCall[];
  toolResults?: ToolResult[];
}

export interface Message {
  id: string;
  threadId: string;
  role: MessageRole;
  content: MessageContent;
  createdAt: string;
}

export type RunStatus = "running" | "completed" | "error" | "stopped";

export interface Run {
  id: string;
  threadId: string;
  status: RunStatus;
  startedAt: string;
  finishedAt: string | null;
}

export interface RunEvent {
  id: string;
  runId: string;
  threadId: string;
  eventType: string;
  data: Json;
  sequence: number;
  createdAt: string;
}

export type AuditOutcome = "allowed" | "refused" | "failed";

export interface AuditEvent {
  id: string;
  actorId: string | null;
  botId: string | null;
  threadId: string | null;
  eventType: string;
  outcome: AuditOutcome | null;
  payload: Json | null;
  createdAt: string;
}

export type ComputerStatus = "none" | "starting" | "running" | "suspended";

export interface Computer {
  id: string;
  userId: string;
  botId: string | null;
  podName: string | null;
  status: ComputerStatus;
  lastUsedAt: string | null;
  createdAt: string;
}

export type ApprovalStatus = "pending" | "approved" | "denied";

export interface Approval {
  id: string;
  toolCallId: string;
  toolName: string;
  args: Json;
  status: ApprovalStatus;
  createdAt: string;
}
