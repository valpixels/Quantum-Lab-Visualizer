import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getCreateClassroomPollMutationOptions,
  getGetActiveClassroomPollQueryKey,
  getGetClassroomAssessmentSummaryQueryKey,
  getGetClassroomPollResultsQueryKey,
  getGetMyClassroomAssessmentsQueryKey,
  getSubmitClassroomPollResponseMutationOptions,
  useCreateClassroomPoll,
  useGetActiveClassroomPoll,
  useGetClassroomAssessmentSummary,
  useGetClassroomPollResults,
  useGetMyClassroomAssessments,
  useSubmitClassroomPollResponse,
} from "@workspace/api-client-react";
import { Activity, BarChart3, CircleCheck, Radio, Users } from "lucide-react";
import { useApp } from "@/context/AppContext";

const colors = ["#a9dce8", "#c5b8f5", "#f2b2c5", "#f4d69b", "#9dcbb8"];
const english = {
  eyebrow: "LIVE CLASSROOM",
  title: "Make the invisible visible.",
  description: "Quick checks, clear signals. Keep the whole room thinking together.",
  poll: "Live pulse",
  create: "Start a quick poll",
  question: "What should we observe next?",
  option: "Answer",
  add: "Add option",
  launch: "Launch poll",
  active: "Your class is thinking",
  waiting: "No poll is live yet",
  waitingDesc: "When your teacher starts a quick poll, it will appear here.",
  submit: "Send my answer",
  saved: "Answer recorded",
  results: "Class responses",
  assessments: "Learning signals",
  quiz: "Quiz attempts",
  survey: "Survey pulse",
  avg: "Average score",
  rating: "Average rating",
  difficulty: "Average difficulty",
  responses: "responses",
  noQuiz: "Quiz results will appear here as students finish lessons.",
  noSurvey: "Survey feedback has not arrived yet.",
  yourResults: "Your saved results",
  noResults: "Your quiz and survey results will show here after you submit them.",
  myQuizzes: "My quiz results",
  mySurvey: "My survey response",
  refresh: "Reload",
  loading: "Gathering classroom signals…",
  error: "We could not load this classroom data.",
  retry: "Try again",
  participant: "Your classroom identity is still connecting.",
  name: "Student",
};
const arabic = {
  eyebrow: "الفصل المباشر",
  title: "اجعل غير المرئي مرئياً.",
  description: "أسئلة سريعة وإشارات واضحة؛ ليفكر الصف معاً.",
  poll: "نبض مباشر",
  create: "ابدأ استطلاعاً سريعاً",
  question: "ما الذي نلاحظه بعد ذلك؟",
  option: "إجابة",
  add: "أضف خياراً",
  launch: "ابدأ الاستطلاع",
  active: "الصف يفكر الآن",
  waiting: "لا يوجد استطلاع مباشر",
  waitingDesc: "سيظهر الاستطلاع هنا عندما يبدأ معلمك سؤالاً سريعاً.",
  submit: "أرسل إجابتي",
  saved: "تم تسجيل الإجابة",
  results: "إجابات الصف",
  assessments: "مؤشرات التعلم",
  quiz: "نتائج الاختبارات",
  survey: "نبض الاستبيان",
  avg: "متوسط النتيجة",
  rating: "متوسط التقييم",
  difficulty: "متوسط الصعوبة",
  responses: "إجابات",
  noQuiz: "ستظهر نتائج الاختبارات هنا عند إكمال الطلاب للدروس.",
  noSurvey: "لم تصل ملاحظات الاستبيان بعد.",
  yourResults: "نتائجك المحفوظة",
  noResults: "ستظهر نتائجك هنا بعد إرسالها.",
  myQuizzes: "نتائج اختباراتي",
  mySurvey: "إجابتي على الاستبيان",
  refresh: "إعادة التحميل",
  loading: "نجمع إشارات الفصل…",
  error: "تعذر تحميل بيانات هذا الفصل.",
  retry: "حاول مرة أخرى",
  participant: "جارٍ الاتصال بهويتك في الفصل.",
  name: "طالب",
};

function Skeleton({ rows = 3 }: { rows?: number }) {
  return <div className="space-y-2" aria-label="Loading">
    {Array.from({ length: rows }, (_, i) => <div key={i} className="h-3 animate-pulse rounded-full bg-[#e9e2f4]" style={{ width: `${92 - i * 13}%` }} />)}
  </div>;
}

export default function ClassroomPanel() {
  const { role, sessionCode, participantId, clientName, language } = useApp();
  const isTeacher = role === "teacher";
  const rtl = language === "ar";
  const copy = rtl ? arabic : english;
  const queryClient = useQueryClient();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [createdPollId, setCreatedPollId] = useState("");

  const assessments = useGetMyClassroomAssessments(sessionCode ?? "", {
    query: { enabled: !!sessionCode && !isTeacher && !!participantId, queryKey: getGetMyClassroomAssessmentsQueryKey(sessionCode ?? "") },
    request: { headers: { participantId: participantId ?? "" } },
  });
  const summary = useGetClassroomAssessmentSummary(sessionCode ?? "", {
    query: { enabled: !!sessionCode && isTeacher, queryKey: getGetClassroomAssessmentSummaryQueryKey(sessionCode ?? ""), refetchInterval: 7000 },
  });
  const activePoll = useGetActiveClassroomPoll(sessionCode ?? "", {
    query: { enabled: !!sessionCode && !!participantId, queryKey: getGetActiveClassroomPollQueryKey(sessionCode ?? ""), refetchInterval: 5000 },
    request: { headers: { participantId: participantId ?? "" } },
  });
  const visiblePollId = activePoll.data?.poll?.id;
  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
  }, [visiblePollId]);
  const pollId = createdPollId || (activePoll.data?.poll?.id ?? "");
  const pollResults = useGetClassroomPollResults(sessionCode ?? "", pollId, {
    query: { enabled: !!sessionCode && isTeacher && !!pollId, queryKey: getGetClassroomPollResultsQueryKey(sessionCode ?? "", pollId), refetchInterval: 5000 },
  });
  const createPoll = useCreateClassroomPoll({
    mutation: getCreateClassroomPollMutationOptions({
      mutation: { onSuccess: (poll) => {
        setCreatedPollId(poll.id);
        setQuestion("");
        setOptions(["", ""]);
        void queryClient.invalidateQueries({ queryKey: getGetActiveClassroomPollQueryKey(sessionCode ?? "") });
        void queryClient.invalidateQueries({ queryKey: getGetClassroomAssessmentSummaryQueryKey(sessionCode ?? "") });
      } },
    }),
  });
  const submitResponse = useSubmitClassroomPollResponse({
    mutation: getSubmitClassroomPollResponseMutationOptions({
      mutation: { onSuccess: () => {
        setSubmitted(true);
        void queryClient.invalidateQueries({ queryKey: getGetActiveClassroomPollQueryKey(sessionCode ?? "") });
        if (pollId) void queryClient.invalidateQueries({ queryKey: getGetClassroomPollResultsQueryKey(sessionCode ?? "", pollId) });
      } },
    }),
  });

  const launchPoll = () => {
    const cleanOptions = options.map((option) => option.trim()).filter(Boolean);
    if (!sessionCode || question.trim().length === 0 || cleanOptions.length < 2) return;
    setCreatedPollId("");
    createPoll.mutate({ sessionCode, data: { question: question.trim(), options: cleanOptions } });
  };
  const sendAnswer = () => {
    const poll = activePoll.data?.poll;
    if (!sessionCode || !participantId || !poll || selected === null) return;
    submitResponse.mutate({
      sessionCode,
      pollId: poll.id,
      data: { participantId, studentName: clientName || copy.name, optionIndex: selected },
    });
  };

  const queryError = isTeacher
    ? summary.isError || activePoll.isError
    : assessments.isError || activePoll.isError;
  const refetch = () => {
    if (isTeacher) { void summary.refetch(); void activePoll.refetch(); }
    else { void assessments.refetch(); void activePoll.refetch(); }
  };

  return (
    <section className="classroom-panel" dir={rtl ? "rtl" : "ltr"} aria-label={copy.eyebrow}>
      <div className="classroom-hero">
        <div className="hero-copy">
          <span className="eyebrow"><Activity size={14} strokeWidth={2.5} />{copy.eyebrow}</span>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <span className="orbit orbit-one" /><span className="orbit orbit-two" />
          <span className="orbit-core">ψ</span><i className="orbit-dot dot-a" /><i className="orbit-dot dot-b" />
        </div>
      </div>

      {queryError && <div className="classroom-alert" role="alert" data-testid="status-classroom-error">
        <span>{copy.error}</span><button onClick={refetch} data-testid="button-retry-classroom">{copy.retry}</button>
      </div>}

      {isTeacher ? (
        <>
          <div className="classroom-section-heading">
            <div><span className="eyebrow"><Radio size={14} />{copy.poll}</span><h2>{copy.create}</h2></div>
            <span className="live-tag"><i /> LIVE</span>
          </div>
          <div className="teacher-grid">
            <div className="lab-card poll-builder">
              <label htmlFor="poll-question">{copy.question}</label>
              <textarea id="poll-question" value={question} maxLength={240} onChange={(e) => setQuestion(e.target.value)} rows={2} data-testid="input-poll-question" />
              <div className="option-list">
                {options.map((option, index) => <div className="option-input" key={index}>
                  <span>{String.fromCharCode(65 + index)}</span>
                  <input value={option} maxLength={80} onChange={(e) => setOptions((old) => old.map((value, i) => i === index ? e.target.value : value))} placeholder={`${copy.option} ${index + 1}`} data-testid={`input-poll-option-${index}`} />
                  {options.length > 2 && <button onClick={() => setOptions((old) => old.filter((_, i) => i !== index))} aria-label={`Remove option ${index + 1}`} data-testid={`button-remove-option-${index}`}>×</button>}
                </div>)}
              </div>
              <div className="builder-actions">
                <button className="button-quiet" onClick={() => options.length < 5 && setOptions((old) => [...old, ""])} disabled={options.length >= 5} data-testid="button-add-poll-option">{copy.add}</button>
                <button className="button-primary" onClick={launchPoll} disabled={createPoll.isPending || !question.trim() || options.filter((x) => x.trim()).length < 2} data-testid="button-launch-poll">
                  {createPoll.isPending ? copy.loading : copy.launch}
                </button>
              </div>
              {createPoll.isError && <p className="inline-error" role="alert" data-testid="status-poll-create-error">{copy.error}</p>}
            </div>
            <div className="lab-card result-card">
              <div className="card-heading"><div><span className="eyebrow"><BarChart3 size={14} />{copy.results}</span><h3>{pollResults.data?.responseCount ?? 0} <small>{copy.responses}</small></h3></div><span className="count-mark"><Users size={17} /></span></div>
              {pollResults.isLoading ? <Skeleton /> : pollResults.isError ? <div className="inline-error" role="alert">{copy.error} <button onClick={() => void pollResults.refetch()}>{copy.retry}</button></div> : pollResults.data ? (
                <>
                  <p className="poll-current-question" data-testid="text-live-poll-question">{pollResults.data.poll.question}</p>
                  <div className="results-list">
                    {pollResults.data.optionCounts.map((item, index) => {
                      const percent = pollResults.data!.responseCount ? Math.round(item.count / pollResults.data!.responseCount * 100) : 0;
                      return <div className="result-row" key={item.optionIndex} data-testid={`result-poll-option-${item.optionIndex}`}>
                        <div className="result-label"><span>{item.option}</span><b>{item.count}<small> · {percent}%</small></b></div>
                        <div className="result-track"><i style={{ width: `${percent}%`, background: colors[index % colors.length] }} /></div>
                      </div>;
                    })}
                  </div>
                  <div className="response-names" data-testid="list-poll-responses">
                    {pollResults.data.responses.map((response, index) => <span key={`${response.studentName}-${response.submittedAt}`} data-testid={`text-poll-response-${index}`}>{response.studentName} · {pollResults.data?.poll.options[response.optionIndex]}</span>)}
                    {!pollResults.data.responses.length && <p>{copy.waitingDesc}</p>}
                  </div>
                </>
              ) : <div className="empty-state"><span className="empty-glyph">?</span><p>{copy.waiting}</p><small>{copy.waitingDesc}</small></div>}
            </div>
          </div>

          <div className="classroom-section-heading lower-heading"><div><span className="eyebrow"><BarChart3 size={14} />{copy.assessments}</span><h2>{copy.assessments}</h2></div></div>
          <div className="lab-card assessment-card">
            {summary.isLoading ? <Skeleton rows={4} /> : summary.data ? <div className="assessment-columns">
              <div className="assessment-column">
                <h3>{copy.quiz} <span>{summary.data.quizResults.length}</span></h3>
                {summary.data.quizResults.length ? summary.data.quizResults.slice(0, 8).map((item, index) => <div className="student-score" key={`${item.studentName}-${item.lessonId}-${item.submittedAt}`} data-testid={`row-class-quiz-${index}`}>
                  <span className="initial-avatar">{item.studentName.slice(0, 1).toLocaleUpperCase()}</span><span className="student-score-name">{item.studentName}<small>{item.lessonId}</small></span><b>{item.score}<small> / {item.total}</small></b>
                </div>) : <p className="muted-copy">{copy.noQuiz}</p>}
              </div>
              <div className="assessment-column survey-summary" data-testid="panel-class-survey-summary">
                <h3>{copy.survey} <span>{summary.data.surveySummary.responseCount}</span></h3>
                <div className="summary-stat"><span>{copy.rating}</span><b>{summary.data.surveySummary.averageRating?.toFixed(1) ?? "—"}<small> / 5</small></b></div>
                <div className="summary-stat"><span>{copy.difficulty}</span><b>{summary.data.surveySummary.averageDifficulty?.toFixed(1) ?? "—"}<small> / 5</small></b></div>
                <div className="topic-cloud">{summary.data.surveySummary.mostInteresting.slice(0, 4).map((item) => <span key={item.topic}>{item.topic} <b>{item.count}</b></span>)}</div>
                {summary.data.surveySummary.comments.slice(0, 3).map((item, index) => <blockquote key={`${item.submittedAt}-${index}`}>{item.comments}</blockquote>)}
                {!summary.data.surveySummary.responseCount && <p className="muted-copy">{copy.noSurvey}</p>}
              </div>
            </div> : <div className="empty-state"><span className="empty-glyph">∅</span><p>{copy.noQuiz}</p></div>}
          </div>
        </>
      ) : (
        <>
          <div className="classroom-section-heading">
            <div><span className="eyebrow"><Radio size={14} />{copy.poll}</span><h2>{copy.active}</h2></div>
            <span className="live-tag"><i /> LIVE</span>
          </div>
          <div className="student-grid">
            <div className="lab-card active-poll" data-testid="panel-student-active-poll">
              {!participantId ? <div className="empty-state"><span className="empty-glyph">…</span><p>{copy.participant}</p></div>
                : activePoll.isLoading ? <Skeleton rows={4} />
                : activePoll.data?.poll ? <>
                  <p className="poll-current-question" data-testid="text-student-poll-question">{activePoll.data.poll.question}</p>
                  <div className="student-options">
                    {activePoll.data.poll.options.map((option, index) => {
                      const chosen = selected === index || activePoll.data?.selectedOptionIndex === index;
                      return <button key={index} disabled={activePoll.data?.selectedOptionIndex !== null || submitted} onClick={() => setSelected(index)} className={chosen ? "student-option selected" : "student-option"} data-testid={`button-student-poll-option-${index}`}>
                        <span>{String.fromCharCode(65 + index)}</span>{option}{chosen && <CircleCheck size={17} />}
                      </button>;
                    })}
                  </div>
                  {activePoll.data.selectedOptionIndex !== null || submitted ? <div className="success-note" data-testid="status-poll-response-saved"><CircleCheck size={17} />{copy.saved}</div>
                    : <button className="button-primary full-button" onClick={sendAnswer} disabled={selected === null || submitResponse.isPending} data-testid="button-submit-poll-response">{submitResponse.isPending ? copy.loading : copy.submit}</button>}
                  {submitResponse.isError && <p className="inline-error" role="alert" data-testid="status-poll-submit-error">{copy.error}</p>}
                </> : <div className="empty-state"><span className="empty-glyph">?</span><p>{copy.waiting}</p><small>{copy.waitingDesc}</small></div>}
            </div>
            <div className="lab-card saved-results" data-testid="panel-student-saved-results">
              <div className="card-heading"><div><span className="eyebrow"><CircleCheck size={14} />{copy.yourResults}</span><h3>{copy.yourResults}</h3></div>
                <button className="reload-button" onClick={() => void assessments.refetch()} disabled={assessments.isFetching} data-testid="button-reload-my-results">{copy.refresh}</button>
              </div>
              {!participantId ? <div className="empty-state"><p>{copy.participant}</p></div>
                : assessments.isLoading ? <Skeleton rows={4} />
                : assessments.data ? <>
                  <h4>{copy.myQuizzes}</h4>
                  {assessments.data.quizResults.map((item, index) => <div className="my-score-row" key={`${item.lessonId}-${item.submittedAt}`} data-testid={`row-my-quiz-${index}`}>
                    <span>{item.lessonId}</span><b>{item.score} / {item.total}</b><time>{new Date(item.submittedAt).toLocaleDateString(language === "ar" ? "ar" : "en")}</time>
                  </div>)}
                  {!assessments.data.quizResults.length && <p className="muted-copy">{copy.noResults}</p>}
                  <h4 className="my-survey-heading">{copy.mySurvey}</h4>
                  {assessments.data.surveyResponse ? <div className="my-survey" data-testid="panel-my-survey-response">
                    <div><b>{assessments.data.surveyResponse.overallRating} / 5</b><span>{copy.rating}</span></div>
                    <p>{assessments.data.surveyResponse.mostInteresting}</p>
                    <small>{new Date(assessments.data.surveyResponse.submittedAt).toLocaleDateString(language === "ar" ? "ar" : "en")}</small>
                  </div> : <p className="muted-copy">{copy.noResults}</p>}
                </> : <div className="empty-state"><p>{copy.noResults}</p></div>}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
