import type { LessonModule } from "./lesson-types";
import { lesson1 } from "./lessons/lesson1";
import { lesson2 } from "./lessons/lesson2";
import { lesson3 } from "./lessons/lesson3";
import { lesson4 } from "./lessons/lesson4";
import { lesson5 } from "./lessons/lesson5";
import { lesson6 } from "./lessons/lesson6";

export * from "./lesson-types";

export const LESSONS: LessonModule[] = [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6];

export function getLessonById(id: string): LessonModule | undefined {
  return LESSONS.find((l) => l.id === id);
}

export function getLessonForDay(day: number): LessonModule | undefined {
  return LESSONS.find((l) => l.dayIndex === day);
}

export const TOTAL_DAYS = LESSONS.length;

export function getCurrentDay(startDateISO: string): number {
  const start = new Date(startDateISO).setHours(0, 0, 0, 0);
  const now = new Date().setHours(0, 0, 0, 0);
  const diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.min(Math.max(diffDays, 1), TOTAL_DAYS);
}

export function getProgramStartDate(): string | null {
  return localStorage.getItem("quantum_program_start");
}

export function setProgramStartDate(): string {
  const today = new Date().toISOString().split("T")[0];
  localStorage.setItem("quantum_program_start", today);
  return today;
}
