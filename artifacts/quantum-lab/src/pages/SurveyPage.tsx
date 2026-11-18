import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import {
  getGetMyClassroomAssessmentsQueryKey,
  getSubmitSurveyResponseMutationOptions,
  useGetMyClassroomAssessments,
  useSubmitSurveyResponse,
} from "@workspace/api-client-react";
import type { StudentSurvey, SurveyResponseInput } from "@workspace/api-client-react";
import { useApp } from "@/context/AppContext";
import { t } from "@/lib/i18n";

interface SurveyData {
  overallRating: number;
  difficulty: number;
  mostInteresting: string;
  leastClear: string;
  wouldRecommend: string;
  comments: string;
}

export default function SurveyPage({ onClose }: { onClose?: () => void }) {
  const { language, sessionCode, clientName, participantId } = useApp();
  const isRTL = language === "ar";
  const queryClient = useQueryClient();
  const [submitted, setSubmitted] = useState(false);
  const [editing, setEditing] = useState(false);
  const [savedResponse, setSavedResponse] = useState<StudentSurvey | null>(null);
  const initializedRef = useRef(false);
  const assessments = useGetMyClassroomAssessments(sessionCode ?? "", {
    query: {
      enabled: !!sessionCode && !!participantId,
      queryKey: getGetMyClassroomAssessmentsQueryKey(sessionCode ?? ""),
    },
    request: { headers: { participantId: participantId ?? "" } },
  });
  const saveSurvey = useSubmitSurveyResponse({
    mutation: getSubmitSurveyResponseMutationOptions({
      mutation: {
        onSuccess: (response) => {
          setSavedResponse(response);
          setSubmitted(true);
          setEditing(false);
          if (sessionCode && participantId) void queryClient.invalidateQueries({ queryKey: getGetMyClassroomAssessmentsQueryKey(sessionCode) });
        },
      },
    }),
  });
  const [data, setData] = useState<SurveyData>({
    overallRating: 0,
    difficulty: 3,
    mostInteresting: "",
    leastClear: "",
    wouldRecommend: "",
    comments: "",
  });

  const set = (key: keyof SurveyData, value: string | number) =>
    setData((d) => ({ ...d, [key]: value }));

  useEffect(() => {
    const response = assessments.data?.surveyResponse;
    if (!response || initializedRef.current) return;
    initializedRef.current = true;
    setSavedResponse(response);
    setSubmitted(true);
    setData({
      overallRating: response.overallRating,
      difficulty: response.difficulty,
      mostInteresting: response.mostInteresting,
      leastClear: response.leastClear,
      wouldRecommend: response.wouldRecommend,
      comments: response.comments,
    });
  }, [assessments.data]);

  if (submitted && !editing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-96 p-8 text-center" dir={isRTL ? "rtl" : "ltr"}>
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
          style={{ background: "#a8f5c8" }}
        >
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="#0f6e3a" strokeWidth="2.5">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="text-2xl font-black mb-2" style={{ color: "#1a0f6e" }}>
          {t(language, "surveySubmitted")}
        </h2>
        <p className="text-sm" style={{ color: "#7c6fcd" }}>
          {language === "en" ? "Your feedback helps improve Quantum Lab for future students." : "ملاحظاتك تساعد على تحسين مختبر الكم للطلاب القادمين."}
        </p>
        {savedResponse && <div className="mt-4 rounded-2xl p-4 text-start w-full max-w-sm" style={{ background: "white", border: "2px solid #ded6eb" }} data-testid="panel-saved-survey-response">
          <p className="text-xs font-bold" style={{ color: "#6b5d93" }}>{language === "en" ? "Your saved response" : "إجابتك المحفوظة"}</p>
          <p className="mt-2 text-sm font-black" style={{ color: "#2e2552" }}>{language === "en" ? "Rating" : "التقييم"}: {savedResponse.overallRating} / 5</p>
          <p className="mt-1 text-xs" style={{ color: "#766d96" }}>{language === "en" ? "Most interesting" : "الأكثر إثارة"}: {savedResponse.mostInteresting || "—"}</p>
          <p className="mt-1 text-xs" style={{ color: "#766d96" }}>{new Date(savedResponse.submittedAt).toLocaleDateString(language === "ar" ? "ar" : "en")}</p>
        </div>}
        <button onClick={() => { setSubmitted(false); setEditing(true); }} className="mt-4 px-5 py-2 rounded-xl text-sm font-bold" style={{ background: "#eee8f8", color: "#514277", border: "1px solid #ded6eb" }} data-testid="button-edit-survey">
          {language === "en" ? "Edit response" : "تعديل الإجابة"}
        </button>
        {onClose && (
          <button onClick={onClose} className="mt-4 px-6 py-2 rounded-xl text-sm font-bold"
            style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
            {language === "en" ? "Close" : "إغلاق"}
          </button>
        )}
      </div>
    );
  }

  const questions_en = [
    "Overall, how would you rate the Quantum Lab program?",
    "How would you rate the difficulty of the material?",
    "Which topic did you find most interesting?",
    "Which topic was least clear to you?",
    "Would you recommend this program to others?",
  ];
  const questions_ar = [
    "بشكل عام، كيف تقيّم برنامج مختبر الكم؟",
    "كيف تقيّم صعوبة المادة؟",
    "أي موضوع وجدته الأكثر إثارةً للاهتمام؟",
    "أي موضوع كان أقل وضوحًا لك؟",
    "هل توصي بهذا البرنامج للآخرين؟",
  ];
  const questions = language === "ar" ? questions_ar : questions_en;

  const topics = ["Qubits", "Superposition", "Entanglement", "Cryptography", "Biochemistry", "Algorithms"];
  const topicsAr = ["الكيوبتات", "التراكب", "التشابك الكمومي", "التشفير", "الكيمياء الحيوية", "الخوارزميات"];
  const topicList = language === "ar" ? topicsAr : topics;

  return (
    <div className="p-5 max-w-xl mx-auto" dir={isRTL ? "rtl" : "ltr"}>
      {assessments.isLoading && <div className="mb-4 rounded-xl p-3 text-xs" style={{ background: "white", border: "1px solid #ded6eb", color: "#766d96" }} data-testid="status-survey-loading">{language === "en" ? "Checking for your saved response…" : "جارٍ التحقق من إجابتك المحفوظة…"}</div>}
      {assessments.isError && <div className="mb-4 rounded-xl p-3 flex items-center justify-between text-xs" style={{ background: "#fff0f2", border: "1px solid #f0cad2", color: "#8a4052" }} role="alert" data-testid="status-survey-load-error">
        <span>{language === "en" ? "Could not load your saved response." : "تعذر تحميل إجابتك المحفوظة."}</span>
        <button onClick={() => void assessments.refetch()} className="underline font-bold" data-testid="button-retry-load-survey">{language === "en" ? "Retry" : "إعادة المحاولة"}</button>
      </div>}
      <div className="mb-5">
        <h2 className="text-2xl font-black" style={{ color: "#1a0f6e" }}>
          {t(language, "survey")}
        </h2>
        <p className="text-sm mt-1" style={{ color: "#7c6fcd" }}>
          {t(language, "surveyIntro")}
        </p>
      </div>

      <div className="space-y-5">
        {/* Overall rating */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-3" style={{ color: "#1a0f6e" }}>{questions[0]}</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => set("overallRating", star)}
                className="text-2xl transition-all"
                style={{ opacity: data.overallRating >= star ? 1 : 0.3 }}
                aria-label={`${star} / 5`}
                data-testid={`button-survey-rating-${star}`}
              >
                <span aria-hidden="true" className="inline-block w-5 h-5 rounded-sm" style={{ background: data.overallRating >= star ? "#d9a84b" : "#e8e3ee", transform: "rotate(45deg)" }} />
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-3" style={{ color: "#1a0f6e" }}>{questions[1]}</p>
          <div className="flex gap-2">
            {["1", "2", "3", "4", "5"].map((v) => {
              const labels_en = ["Very easy", "Easy", "Just right", "Hard", "Very hard"];
              const labels_ar = ["سهل جداً", "سهل", "مناسب", "صعب", "صعب جداً"];
              const labels = language === "ar" ? labels_ar : labels_en;
              return (
                <button
                  key={v}
                  onClick={() => set("difficulty", Number(v))}
                  data-testid={`button-survey-difficulty-${v}`}
                  className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                  style={{
                    background: data.difficulty === Number(v) ? "#c5b8f5" : "#f5f0ff",
                    color: "#1a0f6e",
                    border: `2px solid ${data.difficulty === Number(v) ? "#a89ae8" : "transparent"}`,
                  }}
                >
                  {labels[Number(v) - 1]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Most interesting topic */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-3" style={{ color: "#1a0f6e" }}>{questions[2]}</p>
          <div className="flex flex-wrap gap-2">
            {topicList.map((topic) => (
              <button
                key={topic}
                onClick={() => set("mostInteresting", topic)}
                data-testid={`button-survey-interest-${topic.toLowerCase().replaceAll(" ", "-")}`}
                className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: data.mostInteresting === topic ? "#a8d8f5" : "#eef8ff",
                  color: "#1a0f6e",
                  border: `2px solid ${data.mostInteresting === topic ? "#7ac0e8" : "transparent"}`,
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Least clear */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-3" style={{ color: "#1a0f6e" }}>{questions[3]}</p>
          <div className="flex flex-wrap gap-2">
            {topicList.map((topic) => (
              <button
                key={topic}
                onClick={() => set("leastClear", topic)}
                data-testid={`button-survey-unclear-${topic.toLowerCase().replaceAll(" ", "-")}`}
                className="px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: data.leastClear === topic ? "#f5a8c0" : "#fff0f4",
                  color: "#1a0f6e",
                  border: `2px solid ${data.leastClear === topic ? "#e87aa0" : "transparent"}`,
                }}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>

        {/* Would recommend */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-3" style={{ color: "#1a0f6e" }}>{questions[4]}</p>
          <div className="flex gap-3">
            {[
              { v: "yes", en: "Yes, definitely!", ar: "نعم، بالتأكيد!" },
              { v: "maybe", en: "Maybe", ar: "ربما" },
              { v: "no", en: "Not sure", ar: "غير متأكد" },
            ].map(({ v, en, ar }) => (
              <button
                key={v}
                onClick={() => set("wouldRecommend", v)}
                data-testid={`button-survey-recommend-${v}`}
                className="flex-1 py-2 rounded-xl text-xs font-bold transition-all"
                style={{
                  background: data.wouldRecommend === v ? "#c5b8f5" : "#f5f0ff",
                  color: "#1a0f6e",
                  border: `2px solid ${data.wouldRecommend === v ? "#a89ae8" : "transparent"}`,
                }}
              >
                {language === "ar" ? ar : en}
              </button>
            ))}
          </div>
        </div>

        {/* Open comments */}
        <div className="p-4 rounded-2xl bg-white" style={{ border: "2px solid #fce4e4" }}>
          <p className="text-sm font-bold mb-2" style={{ color: "#1a0f6e" }}>
            {language === "en" ? "Any other comments or suggestions?" : "أي تعليقات أو اقتراحات أخرى؟"}
          </p>
          <textarea
            value={data.comments}
            onChange={(e) => set("comments", e.target.value)}
            maxLength={1000}
            data-testid="input-survey-comments"
            dir={isRTL ? "rtl" : "ltr"}
            rows={3}
            placeholder={language === "en" ? "Your thoughts..." : "أفكارك..."}
            className="w-full p-3 rounded-xl text-sm resize-none outline-none"
            style={{ background: "#fce4e4", border: "none", color: "#1a0f6e" }}
          />
        </div>
      </div>

      <button
        onClick={() => {
          if (!sessionCode || !participantId || data.overallRating < 1 || !data.wouldRecommend) return;
          const payload: SurveyResponseInput = {
            participantId,
            overallRating: data.overallRating,
            difficulty: data.difficulty,
            mostInteresting: data.mostInteresting.slice(0, 80),
            leastClear: data.leastClear.slice(0, 80),
            wouldRecommend: data.wouldRecommend as SurveyResponseInput["wouldRecommend"],
            comments: data.comments.slice(0, 1000),
          };
          saveSurvey.mutate({ sessionCode, data: payload });
        }}
        disabled={saveSurvey.isPending || !participantId || data.overallRating < 1 || !data.wouldRecommend}
        className="w-full mt-5 py-3 rounded-2xl font-black text-sm transition-all"
        style={{ background: "#c5b8f5", color: "#1a0f6e" }}
        data-testid="button-submit-survey"
      >
        {saveSurvey.isPending ? (language === "en" ? "Saving…" : "جارٍ الحفظ…") : t(language, "submitSurvey")}
      </button>
      {!participantId && <p className="mt-2 text-center text-xs" style={{ color: "#8b829a" }} data-testid="status-survey-identity">{language === "en" ? "Your classroom identity is connecting before this can be saved." : "جارٍ الاتصال بهويتك في الفصل قبل الحفظ."}</p>}
      {saveSurvey.isError && <p className="mt-2 text-center text-xs font-bold" style={{ color: "#a14258" }} role="alert" data-testid="status-survey-save-error">{language === "en" ? "Could not save your response. Please try again." : "تعذر حفظ إجابتك. حاول مرة أخرى."}</p>}
    </div>
  );
}
