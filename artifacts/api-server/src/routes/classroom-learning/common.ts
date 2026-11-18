import type { Request, Response } from "express";
import { isTeacherApiTokenValid } from "../quantum-ws";

export function normalizeSessionCode(sessionCode: string): string {
  return sessionCode.trim().toUpperCase();
}

export function requireClassroomTeacher(
  req: Request,
  res: Response,
  sessionCode: string,
): boolean {
  const authorization = req.get("authorization");
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (isTeacherApiTokenValid(sessionCode, token)) return true;
  res.status(403).json({ error: "Teacher access is required for this classroom." });
  return false;
}
