import { Router, type IRouter } from "express";
import { and, desc, eq } from "drizzle-orm";
import {
  classroomPollResponsesTable,
  classroomPollsTable,
  db,
} from "@workspace/db";
import {
  CreateClassroomPollBody,
  CreateClassroomPollParams,
  GetActiveClassroomPollHeader,
  GetActiveClassroomPollParams,
  GetActiveClassroomPollResponse,
  GetClassroomPollResultsParams,
  GetClassroomPollResultsResponse,
  SubmitClassroomPollResponseBody,
  SubmitClassroomPollResponseParams,
  SubmitClassroomPollResponseResponse,
} from "@workspace/api-zod";
import {
  isActiveClassroomMember,
  isActiveClassroomStudent,
} from "../quantum-ws";
import {
  normalizeSessionCode,
  requireClassroomTeacher,
} from "./common";

const router: IRouter = Router();

router.post(
  "/classrooms/:sessionCode/polls",
  async (req, res): Promise<void> => {
    const params = CreateClassroomPollParams.safeParse(req.params);
    const body = CreateClassroomPollBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Poll needs a question and two to five answer options." });
      return;
    }
    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    if (!requireClassroomTeacher(req, res, sessionCode)) return;

    const question = body.data.question.trim();
    const options = body.data.options.map((option) => option.trim());
    if (!question || options.some((option) => !option)) {
      res.status(400).json({ error: "Question and options cannot be blank." });
      return;
    }

    const poll = await db.transaction(async (transaction) => {
      await transaction
        .update(classroomPollsTable)
        .set({ isActive: false })
        .where(
          and(
            eq(classroomPollsTable.sessionCode, sessionCode),
            eq(classroomPollsTable.isActive, true),
          ),
        );
      const [created] = await transaction
        .insert(classroomPollsTable)
        .values({ sessionCode, question, options, isActive: true })
        .returning();
      return created;
    });

    const validatedPoll = GetActiveClassroomPollResponse.parse({
      poll: {
        id: poll.id,
        question: poll.question,
        options: poll.options,
        createdAt: poll.createdAt,
      },
      selectedOptionIndex: null,
    }).poll;
    if (!validatedPoll) {
      res.status(500).json({ error: "Could not validate the created poll." });
      return;
    }
    res.status(201).json(validatedPoll);
  },
);

router.get(
  "/classrooms/:sessionCode/polls/active",
  async (req, res): Promise<void> => {
    const params = GetActiveClassroomPollParams.safeParse(req.params);
    const header = GetActiveClassroomPollHeader.safeParse({
      participantId: req.get("participantId"),
    });
    if (!params.success || !header.success) {
      res.status(400).json({ error: "Invalid classroom poll request." });
      return;
    }
    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    const { participantId } = header.data;
    if (!isActiveClassroomMember(sessionCode, participantId)) {
      res.status(403).json({ error: "Join this classroom to view its active poll." });
      return;
    }

    const [poll] = await db
      .select()
      .from(classroomPollsTable)
      .where(
        and(
          eq(classroomPollsTable.sessionCode, sessionCode),
          eq(classroomPollsTable.isActive, true),
        ),
      )
      .orderBy(desc(classroomPollsTable.createdAt))
      .limit(1);

    let selectedOptionIndex: number | null = null;
    if (poll) {
      const [response] = await db
        .select({ optionIndex: classroomPollResponsesTable.optionIndex })
        .from(classroomPollResponsesTable)
        .where(
          and(
            eq(classroomPollResponsesTable.sessionCode, sessionCode),
            eq(classroomPollResponsesTable.pollId, poll.id),
            eq(classroomPollResponsesTable.participantId, participantId),
          ),
        )
        .limit(1);
      selectedOptionIndex = response?.optionIndex ?? null;
    }

    const response = {
      poll: poll
        ? {
            id: poll.id,
            question: poll.question,
            options: poll.options,
            createdAt: poll.createdAt,
          }
        : null,
      selectedOptionIndex,
    };
    res.json(GetActiveClassroomPollResponse.parse(response));
  },
);

router.post(
  "/classrooms/:sessionCode/polls/:pollId/responses",
  async (req, res): Promise<void> => {
    const params = SubmitClassroomPollResponseParams.safeParse(req.params);
    const body = SubmitClassroomPollResponseBody.safeParse(req.body);
    if (!params.success || !body.success) {
      res.status(400).json({ error: "Invalid poll response." });
      return;
    }
    if (!Number.isInteger(body.data.optionIndex)) {
      res.status(400).json({ error: "Choose one of the available poll options." });
      return;
    }

    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    const { participantId, studentName, optionIndex } = body.data;
    if (!isActiveClassroomStudent(sessionCode, participantId)) {
      res.status(403).json({ error: "Join this classroom as a student to respond." });
      return;
    }

    const [poll] = await db
      .select()
      .from(classroomPollsTable)
      .where(
        and(
          eq(classroomPollsTable.id, params.data.pollId),
          eq(classroomPollsTable.sessionCode, sessionCode),
          eq(classroomPollsTable.isActive, true),
        ),
      )
      .limit(1);
    if (!poll) {
      res.status(404).json({ error: "That poll is no longer active." });
      return;
    }
    if (optionIndex < 0 || optionIndex >= poll.options.length) {
      res.status(400).json({ error: "Choose one of the available poll options." });
      return;
    }

    const [saved] = await db
      .insert(classroomPollResponsesTable)
      .values({
        pollId: poll.id,
        sessionCode,
        participantId,
        studentName: studentName.trim(),
        optionIndex,
      })
      .onConflictDoUpdate({
        target: [
          classroomPollResponsesTable.pollId,
          classroomPollResponsesTable.participantId,
        ],
        set: {
          studentName: studentName.trim(),
          optionIndex,
          submittedAt: new Date(),
        },
      })
      .returning({
        optionIndex: classroomPollResponsesTable.optionIndex,
        submittedAt: classroomPollResponsesTable.submittedAt,
      });
    res.json(SubmitClassroomPollResponseResponse.parse(saved));
  },
);

router.get(
  "/classrooms/:sessionCode/polls/:pollId/results",
  async (req, res): Promise<void> => {
    const params = GetClassroomPollResultsParams.safeParse(req.params);
    if (!params.success) {
      res.status(400).json({ error: "Invalid poll request." });
      return;
    }
    const sessionCode = normalizeSessionCode(params.data.sessionCode);
    if (!requireClassroomTeacher(req, res, sessionCode)) return;

    const [poll] = await db
      .select()
      .from(classroomPollsTable)
      .where(
        and(
          eq(classroomPollsTable.id, params.data.pollId),
          eq(classroomPollsTable.sessionCode, sessionCode),
        ),
      )
      .limit(1);
    if (!poll) {
      res.status(404).json({ error: "Poll not found in this classroom." });
      return;
    }

    const responses = await db
      .select({
        studentName: classroomPollResponsesTable.studentName,
        optionIndex: classroomPollResponsesTable.optionIndex,
        submittedAt: classroomPollResponsesTable.submittedAt,
      })
      .from(classroomPollResponsesTable)
      .where(
        and(
          eq(classroomPollResponsesTable.pollId, poll.id),
          eq(classroomPollResponsesTable.sessionCode, sessionCode),
        ),
      )
      .orderBy(desc(classroomPollResponsesTable.submittedAt));
    const optionCounts = poll.options.map((option, optionIndex) => ({
      optionIndex,
      option,
      count: responses.filter((response) => response.optionIndex === optionIndex)
        .length,
    }));
    res.json(
      GetClassroomPollResultsResponse.parse({
        poll: {
          id: poll.id,
          question: poll.question,
          options: poll.options,
          createdAt: poll.createdAt,
        },
        responseCount: responses.length,
        optionCounts,
        responses,
      }),
    );
  },
);

export default router;
