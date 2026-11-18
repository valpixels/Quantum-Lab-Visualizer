import { Router, type IRouter } from "express";
import { and, desc, eq } from "drizzle-orm";
import {
  db,
  quizResultsTable,
  surveyResponsesTable,
} from "@workspace/db";
import {
  GetClassroomAssessmentSummaryParams,
  GetClassroomAssessmentSummaryResponse,
  GetMyClassroomAssessmentsHeader,
  GetMyClassroomAssessmentsParams,
  GetMyClassroomAssessmentsResponse,
  SubmitQuizResultBody,
  SubmitQuizResultParams,
  SubmitSurveyResponseBody,
  SubmitSurveyResponseParams,
} from "@workspace/api-zod";
import { isActiveClassroomStudent } from "../quantum-ws";
import { normalizeSessionCode, requireClassroomTeacher } from "./common";

const router: IRouter = Router();

router.post(
  "/classrooms/:sessionCode/quiz-results",
  async (req, res): Promise<void> => {
    const params = SubmitQuizResultParams.safeParse(req.params);
    const body = SubmitQuizResultBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Invalid quiz result." });
      return;
    }
    if (
      !Number.isInteger(body.data.score) ||
      !Number.isInteger(body.data.total) ||
      body.data.score > body.data.total
    ) {
      res.status(400).json({ error: "Quiz score must be an integer within the total." });
      return;
    }
    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    if (!isActiveClassroomStudent(sessionCode, body.data.participantId)) {
      res.status(403).json({ error: "Join this classroom as a student before saving a score." });
      return;
    }

    const studentName = body.data.studentName.trim();
    if (!studentName) {
      res.status(400).json({ error: "Student name cannot be blank." });
      return;
    }
    const [saved] = await db
      .insert(quizResultsTable)
      .values({
        sessionCode,
        participantId: body.data.participantId,
        studentName,
        lessonId: body.data.lessonId,
        score: body.data.score,
        total: body.data.total,
      })
      .onConflictDoUpdate({
        target: [
          quizResultsTable.sessionCode,
          quizResultsTable.participantId,
          quizResultsTable.lessonId,
        ],
        set: {
          studentName,
          score: body.data.score,
          total: body.data.total,
          submittedAt: new Date(),
        },
      })
      .returning();

    const response = GetMyClassroomAssessmentsResponse.parse({
      quizResults: [
        {
          lessonId: saved.lessonId,
          studentName: saved.studentName,
          score: saved.score,
          total: saved.total,
          submittedAt: saved.submittedAt,
        },
      ],
      surveyResponse: null,
    }).quizResults[0];
    res.status(201).json(response);
  },
);

router.post(
  "/classrooms/:sessionCode/surveys",
  async (req, res): Promise<void> => {
    const params = SubmitSurveyResponseParams.safeParse(req.params);
    const body = SubmitSurveyResponseBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Invalid survey response." });
      return;
    }
    if (
      !Number.isInteger(body.data.overallRating) ||
      !Number.isInteger(body.data.difficulty)
    ) {
      res.status(400).json({ error: "Survey ratings must be whole numbers." });
      return;
    }

    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    if (!isActiveClassroomStudent(sessionCode, body.data.participantId)) {
      res.status(403).json({ error: "Join this classroom as a student before submitting feedback." });
      return;
    }

    const [saved] = await db
      .insert(surveyResponsesTable)
      .values({
        sessionCode,
        participantId: body.data.participantId,
        overallRating: body.data.overallRating,
        difficulty: body.data.difficulty,
        mostInteresting: body.data.mostInteresting.trim(),
        leastClear: body.data.leastClear.trim(),
        wouldRecommend: body.data.wouldRecommend,
        comments: body.data.comments.trim(),
      })
      .onConflictDoUpdate({
        target: [
          surveyResponsesTable.sessionCode,
          surveyResponsesTable.participantId,
        ],
        set: {
          overallRating: body.data.overallRating,
          difficulty: body.data.difficulty,
          mostInteresting: body.data.mostInteresting.trim(),
          leastClear: body.data.leastClear.trim(),
          wouldRecommend: body.data.wouldRecommend,
          comments: body.data.comments.trim(),
          submittedAt: new Date(),
        },
      })
      .returning();

    const response = GetMyClassroomAssessmentsResponse.parse({
      quizResults: [],
      surveyResponse: {
        overallRating: saved.overallRating,
        difficulty: saved.difficulty,
        mostInteresting: saved.mostInteresting,
        leastClear: saved.leastClear,
        wouldRecommend: saved.wouldRecommend,
        comments: saved.comments,
        submittedAt: saved.submittedAt,
      },
    }).surveyResponse;
    if (!response) {
      res.status(500).json({ error: "Could not validate the saved survey response." });
      return;
    }
    res.status(201).json(response);
  },
);

router.get(
  "/classrooms/:sessionCode/assessments/me",
  async (req, res): Promise<void> => {
    const params = GetMyClassroomAssessmentsParams.safeParse(req.params);
    const header = GetMyClassroomAssessmentsHeader.safeParse({
      participantId: req.get("participantId"),
    });
    if (!params.success || !header.success) {
      res.status(400).json({ error: "Invalid classroom assessment request." });
      return;
    }

    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    const { participantId } = header.data;
    if (!isActiveClassroomStudent(sessionCode, participantId)) {
      res.status(403).json({ error: "Join this classroom as a student to view saved results." });
      return;
    }

    const quizResults = await db
      .select({
        lessonId: quizResultsTable.lessonId,
        studentName: quizResultsTable.studentName,
        score: quizResultsTable.score,
        total: quizResultsTable.total,
        submittedAt: quizResultsTable.submittedAt,
      })
      .from(quizResultsTable)
      .where(
        and(
          eq(quizResultsTable.sessionCode, sessionCode),
          eq(quizResultsTable.participantId, participantId),
        ),
      )
      .orderBy(desc(quizResultsTable.submittedAt));

    const [survey] = await db
      .select()
      .from(surveyResponsesTable)
      .where(
        and(
          eq(surveyResponsesTable.sessionCode, sessionCode),
          eq(surveyResponsesTable.participantId, participantId),
        ),
      )
      .limit(1);

    const surveyResponse = survey
      ? {
          overallRating: survey.overallRating,
          difficulty: survey.difficulty,
          mostInteresting: survey.mostInteresting,
          leastClear: survey.leastClear,
          wouldRecommend: survey.wouldRecommend,
          comments: survey.comments,
          submittedAt: survey.submittedAt,
        }
      : null;
    res.json(GetMyClassroomAssessmentsResponse.parse({ quizResults, surveyResponse }));
  },
);

router.get(
  "/classrooms/:sessionCode/assessments/summary",
  async (req, res): Promise<void> => {
    const params = GetClassroomAssessmentSummaryParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: "Invalid classroom code." });
      return;
    }
    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    if (!requireClassroomTeacher(req, res, sessionCode)) return;

    const quizResults = await db
      .select({
        lessonId: quizResultsTable.lessonId,
        studentName: quizResultsTable.studentName,
        score: quizResultsTable.score,
        total: quizResultsTable.total,
        submittedAt: quizResultsTable.submittedAt,
      })
      .from(quizResultsTable)
      .where(eq(quizResultsTable.sessionCode, sessionCode))
      .orderBy(desc(quizResultsTable.submittedAt));

    const surveys = await db
      .select()
      .from(surveyResponsesTable)
      .where(eq(surveyResponsesTable.sessionCode, sessionCode))
      .orderBy(desc(surveyResponsesTable.submittedAt));

    const countByTopic = (field: "mostInteresting" | "leastClear") => {
      const counts = new Map<string, number>();
      surveys.forEach((response) => {
        const topic = response[field];
        counts.set(topic, (counts.get(topic) ?? 0) + 1);
      });
      return Array.from(counts, ([topic, count]) => ({ topic, count })).sort(
        (a, b) => b.count - a.count || a.topic.localeCompare(b.topic),
      );
    };
    const recommendationCounts = { yes: 0, maybe: 0, no: 0 };
    surveys.forEach((response) => {
      recommendationCounts[response.wouldRecommend as keyof typeof recommendationCounts] += 1;
    });

    const average = (getValue: (rating: (typeof surveys)[number]) => number) =>
      surveys.length
        ? Math.round(
            (surveys.reduce((sum, response) => sum + getValue(response), 0) /
              surveys.length) *
              10,
          ) / 10
        : null;

    const surveySummary = {
      responseCount: surveys.length,
      averageRating: average((response) => response.overallRating),
      averageDifficulty: average((response) => response.difficulty),
      recommendationCounts,
      mostInteresting: countByTopic("mostInteresting"),
      leastClear: countByTopic("leastClear"),
      comments: surveys
        .filter((response) => response.comments.trim().length > 0)
        .map((response) => ({
          comments: response.comments,
          submittedAt: response.submittedAt,
        })),
    };
    res.json(
      GetClassroomAssessmentSummaryResponse.parse({ quizResults, surveySummary }),
    );
  },
);

export default router;
