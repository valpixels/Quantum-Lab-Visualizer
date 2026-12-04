import type { CircuitGate } from "@/lib/websocket";
import type { BlochTaskSpec, CircuitTaskSpec } from "@/lib/quantum";

export interface LessonCircuit {
  gates: CircuitGate[];
  numQubits: number;
  numSteps: number;
}

interface PracticeBase {
  id: string;
  prompt: string;
  prompt_ar: string;
  hint: string;
  hint_ar: string;
  /** Optional, harder tasks are labelled as challenges. */
  challenge?: boolean;
}

export interface BlochPractice extends PracticeBase {
  kind: "bloch";
  spec: BlochTaskSpec;
}

export interface CircuitPractice extends PracticeBase {
  kind: "circuit";
  spec: CircuitTaskSpec;
  numSteps: number;
  /** Gate ids offered in the palette for this task. */
  palette: string[];
}

export interface CodePractice extends PracticeBase {
  kind: "code";
  spec: CircuitTaskSpec;
  /** Code the student starts from. */
  starter: string;
  /** Words the program must contain, for example "for" when the point is to use a loop. */
  requireText?: string[];
}

export type PracticeTask = BlochPractice | CircuitPractice | CodePractice;

export const previewGate = (id: string, type: string, qubit: number, step: number, target?: number): CircuitGate => ({
  id,
  type,
  qubit,
  step,
  ...(target === undefined ? {} : { target }),
});

export interface QuizQuestion {
  question: string;
  question_ar?: string;
  options: string[];
  options_ar?: string[];
  correctIndex: number;
  explanation: string;
  explanation_ar?: string;
}

export interface FAQItem {
  question: string;
  question_ar?: string;
  answer: string;
  answer_ar?: string;
}

export type ExperimentId = "stern-gerlach" | "double-slit" | "bell" | "bb84";

export interface LessonSection {
  /** A live experiment shown under the text. */
  experiment?: ExperimentId;
  /** Explanation kept hidden until the student asks for it. */
  reveal?: string;
  reveal_ar?: string;
  id: string;
  title: string;
  title_ar?: string;
  body: string;
  body_ar?: string;
  visualHint?: "bloch" | "circuit" | "none";
  blochState?: { theta: number; phi: number };
  /** A read-only picture of a circuit shown under the text. */
  circuit?: LessonCircuit;
}

export interface LessonModule {
  id: string;
  title: string;
  title_ar?: string;
  description: string;
  description_ar?: string;
  topics: string[];
  topics_ar?: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  dayIndex: number;
  isFinalDay?: boolean;
  /** Hands-on tasks that are checked automatically. */
  practice?: PracticeTask[];
  content: LessonSection[];
  faqs: FAQItem[];
  quiz: QuizQuestion[];
}
