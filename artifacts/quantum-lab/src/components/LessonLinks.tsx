import { useApp } from "@/context/AppContext";

type LinkView = "experiments" | "circuit";

interface LessonLink {
  view: LinkView;
  sim?: "double-slit" | "bell" | "bb84" | "bloch";
  en: string;
  ar: string;
}

/** Hands-on follow-ups for each lesson: an experiment and/or the Circuit Lab. */
const LESSON_LINKS: Record<string, LessonLink[]> = {
  "qubits-intro": [
    { view: "experiments", sim: "bloch", en: "Explore the Bloch sphere", ar: "استكشف كرة بلوخ" },
  ],
  superposition: [
    { view: "experiments", sim: "double-slit", en: "Try the double-slit experiment", ar: "جرّب تجربة الشق المزدوج" },
    { view: "circuit", en: "Build it in the Circuit Lab", ar: "ابنِه في مختبر الدوائر" },
  ],
  entanglement: [
    { view: "experiments", sim: "bell", en: "Try the Bell inequality experiment", ar: "جرّب تجربة متراجحة بيل" },
    { view: "circuit", en: "Build a Bell pair in the Circuit Lab", ar: "ابنِ زوج بيل في مختبر الدوائر" },
  ],
  cryptography: [
    { view: "experiments", sim: "bb84", en: "Try the BB84 key exchange", ar: "جرّب تبادل المفاتيح BB84" },
  ],
  biochemistry: [
    { view: "experiments", sim: "bloch", en: "Explore the Bloch sphere", ar: "استكشف كرة بلوخ" },
  ],
  algorithms: [
    { view: "circuit", en: "Build Grover's search in the Circuit Lab", ar: "ابنِ بحث غروفر في مختبر الدوائر" },
  ],
};

interface Props {
  lessonId: string;
  onOpen: (view: LinkView, sim?: string) => void;
  className?: string;
}

/**
 * Buttons that jump from a lesson to a hands-on tool.
 * A student who follows the teacher (synced) cannot open them on their own: the teacher's screen decides.
 */
export default function LessonLinks({ lessonId, onOpen, className = "" }: Props) {
  const { language, role, synced } = useApp();
  const links = LESSON_LINKS[lessonId];
  if (!links?.length) return null;
  const isRTL = language === "ar";
  const locked = role !== "teacher" && synced;

  return (
    <div className={className}>
      <p className="text-xs font-black uppercase tracking-wider mb-2" style={{ color: "#2f8a62" }}>
        {language === "ar" ? "جرّبها بنفسك" : "Try it yourself"}
      </p>
      <div className="flex flex-wrap gap-2">
        {links.map((l) => (
          <button
            key={`${l.view}-${l.sim ?? ""}`}
            type="button"
            disabled={locked}
            onClick={() => onOpen(l.view, l.sim)}
            className="px-4 py-2 rounded-xl text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            style={
              l.view === "circuit"
                ? { background: "#a8d8f5", color: "#1a0f6e", border: "2px solid #1c85b5" }
                : { background: "#a8e0c4", color: "#1a0f6e", border: "2px solid #2f8a62" }
            }
          >
            {language === "ar" ? l.ar : l.en} {isRTL ? "←" : "→"}
          </button>
        ))}
      </div>
      {locked && (
        <p className="text-xs mt-2" style={{ color: "#7c6fcd" }}>
          {language === "ar"
            ? "أنت تتابع معلمك. سيفتح المعلم هذه الأداة، أو اضغط «مزامنة» لإيقاف المتابعة والاستكشاف بنفسك."
            : "You are following your teacher, who will open this. Or turn off sync (top right) to explore on your own."}
        </p>
      )}
    </div>
  );
}
