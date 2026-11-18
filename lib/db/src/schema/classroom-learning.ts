import { createInsertSchema } from "drizzle-zod";
import { sql } from "drizzle-orm";
import { z } from "zod/v4";
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const quizResultsTable = pgTable(
  "quantum_quiz_results",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionCode: varchar("session_code", { length: 24 }).notNull(),
    participantId: uuid("participant_id").notNull(),
    studentName: varchar("student_name", { length: 32 }).notNull(),
    lessonId: varchar("lesson_id", { length: 120 }).notNull(),
    score: integer("score").notNull(),
    total: integer("total").notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("quantum_quiz_results_participant_lesson_idx").on(
      table.sessionCode,
      table.participantId,
      table.lessonId,
    ),
    index("quantum_quiz_results_session_idx").on(
      table.sessionCode,
      table.submittedAt,
    ),
  ],
);

export const insertQuizResultSchema = createInsertSchema(quizResultsTable).omit({
  id: true,
  submittedAt: true,
});
export type InsertQuizResult = z.infer<typeof insertQuizResultSchema>;
export type QuizResult = typeof quizResultsTable.$inferSelect;

export const surveyResponsesTable = pgTable(
  "quantum_survey_responses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionCode: varchar("session_code", { length: 24 }).notNull(),
    participantId: uuid("participant_id").notNull(),
    overallRating: integer("overall_rating").notNull(),
    difficulty: integer("difficulty").notNull(),
    mostInteresting: varchar("most_interesting", { length: 80 }).notNull(),
    leastClear: varchar("least_clear", { length: 80 }).notNull(),
    wouldRecommend: varchar("would_recommend", { length: 8 }).notNull(),
    comments: varchar("comments", { length: 1000 }).notNull().default(""),
    submittedAt: timestamp("submitted_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("quantum_survey_responses_participant_idx").on(
      table.sessionCode,
      table.participantId,
    ),
    index("quantum_survey_responses_session_idx").on(
      table.sessionCode,
      table.submittedAt,
    ),
  ],
);

export const insertSurveyResponseSchema = createInsertSchema(
  surveyResponsesTable,
).omit({
  id: true,
  submittedAt: true,
});
export type InsertSurveyResponse = z.infer<typeof insertSurveyResponseSchema>;
export type SurveyResponse = typeof surveyResponsesTable.$inferSelect;

export const classroomPollsTable = pgTable(
  "quantum_classroom_polls",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    sessionCode: varchar("session_code", { length: 24 }).notNull(),
    question: varchar("question", { length: 240 }).notNull(),
    options: jsonb("options").$type<string[]>().notNull(),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("quantum_classroom_polls_one_active_idx")
      .on(table.sessionCode)
      .where(sql`${table.isActive} = true`),
    index("quantum_classroom_polls_session_active_idx").on(
      table.sessionCode,
      table.isActive,
      table.createdAt,
    ),
  ],
);

export const insertClassroomPollSchema = createInsertSchema(
  classroomPollsTable,
).omit({
  id: true,
  createdAt: true,
});
export type InsertClassroomPoll = z.infer<typeof insertClassroomPollSchema>;
export type ClassroomPoll = typeof classroomPollsTable.$inferSelect;

export const classroomPollResponsesTable = pgTable(
  "quantum_classroom_poll_responses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    pollId: uuid("poll_id")
      .notNull()
      .references(() => classroomPollsTable.id, { onDelete: "cascade" }),
    sessionCode: varchar("session_code", { length: 24 }).notNull(),
    participantId: uuid("participant_id").notNull(),
    studentName: varchar("student_name", { length: 32 }).notNull(),
    optionIndex: integer("option_index").notNull(),
    submittedAt: timestamp("submitted_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("quantum_classroom_poll_responses_participant_idx").on(
      table.pollId,
      table.participantId,
    ),
    index("quantum_classroom_poll_responses_session_idx").on(
      table.sessionCode,
      table.pollId,
    ),
  ],
);

export const insertClassroomPollResponseSchema = createInsertSchema(
  classroomPollResponsesTable,
).omit({
  id: true,
  submittedAt: true,
});
export type InsertClassroomPollResponse = z.infer<
  typeof insertClassroomPollResponseSchema
>;
export type ClassroomPollResponse =
  typeof classroomPollResponsesTable.$inferSelect;
