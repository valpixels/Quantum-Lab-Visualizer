import { useEffect, useRef, useState, useCallback } from "react";
import { useApp } from "@/context/AppContext";
import { LessonModule } from "@/lib/lessons";
import { t } from "@/lib/i18n";
import BlochSphere from "@/components/BlochSphere";
import QuantumCircuit from "@/components/QuantumCircuit";
import LessonText from "@/components/LessonText";
import LessonExperiment from "@/components/LessonExperiment";
import Reveal from "@/components/Reveal";
import LessonLinks from "@/components/LessonLinks";

interface Props {
  lesson: LessonModule;
  onClose: () => void;
  /** Open an experiment or the circuit lab; the presentation closes first. */
  onOpenLink: (view: "experiments" | "circuit", sim?: string) => void;
}

const SIZES = [0.9, 1, 1.15, 1.3, 1.5, 1.75];

/**
 * Full-screen slides for the projector.
 * Keys: → / Space next, ← back, Home / End, + / - text size, F full screen, Esc close.
 * Long slides scroll (mouse wheel, ↑ / ↓ / Page Up / Page Down or touch) and always start at the top.
 */
export default function PresentationView({ lesson, onClose, onOpenLink }: Props) {
  const { language } = useApp();
  const isRTL = language === "ar";
  const [slide, setSlide] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(2);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sections = lesson.content;
  const current = sections[slide];
  const last = sections.length - 1;
  const scale = SIZES[sizeIdx];

  const go = useCallback(
    (n: number) => setSlide((s) => Math.max(0, Math.min(last, typeof n === "number" ? n : s))),
    [last],
  );
  const next = useCallback(() => setSlide((s) => Math.min(last, s + 1)), [last]);
  const prev = useCallback(() => setSlide((s) => Math.max(0, s - 1)), []);

  // Every slide starts at the top, and the scroll area keeps keyboard focus so ↑ / ↓ scroll it.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: 0 });
    el.focus({ preventScroll: true });
  }, [slide]);

  // Stop the page behind from scrolling while the presentation is open.
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prevOverflow; };
  }, []);

  const toggleFullscreen = () => {
    try {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void document.documentElement.requestFullscreen?.();
    } catch { /* not supported */ }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      // Let experiment controls use their own keys instead of changing slide.
      if (e.key !== "Escape" && (e.target as HTMLElement).closest?.("input, button")) return;
      // In right-to-left languages "forward" is the left arrow.
      const fwd = isRTL ? "ArrowLeft" : "ArrowRight";
      const back = isRTL ? "ArrowRight" : "ArrowLeft";
      switch (e.key) {
        case fwd: case " ": case "Enter":
          e.preventDefault(); next(); break;
        case back: case "Backspace":
          e.preventDefault(); prev(); break;
        case "Home": e.preventDefault(); go(0); break;
        case "End": e.preventDefault(); go(last); break;
        case "+": case "=": setSizeIdx((i) => Math.min(SIZES.length - 1, i + 1)); break;
        case "-": case "_": setSizeIdx((i) => Math.max(0, i - 1)); break;
        case "f": case "F": toggleFullscreen(); break;
        case "Escape": onClose(); break;
        default: break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isRTL, next, prev, go, last, onClose]);

  // Leaving full screen with Esc should not leave a stale full-screen state behind.
  useEffect(() => () => {
    try { if (document.fullscreenElement) void document.exitFullscreen(); } catch { /* ignore */ }
  }, []);

  const title = language === "ar" && current.title_ar ? current.title_ar : current.title;
  const body = language === "ar" && current.body_ar ? current.body_ar : current.body;
  const lessonTitle = language === "ar" && lesson.title_ar ? lesson.title_ar : lesson.title;
  const en = language === "en";

  const iconBtn = "w-9 h-9 rounded-full flex items-center justify-center text-sm font-black shrink-0";

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "#fce4e4" }}
      dir={isRTL ? "rtl" : "ltr"}
      role="dialog"
      aria-modal="true"
      aria-label={lessonTitle}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 bg-white shrink-0" style={{ borderBottom: "2px solid #f0b8b8" }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm shrink-0" style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
            {lesson.dayIndex}
          </div>
          <span className="font-black text-lg truncate" style={{ color: "#1a0f6e" }}>{lessonTitle}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-sm font-bold whitespace-nowrap me-1" style={{ color: "#7c6fcd" }}>{slide + 1} / {sections.length}</span>
          <button onClick={() => setSizeIdx((i) => Math.max(0, i - 1))} disabled={sizeIdx === 0} className={iconBtn}
            style={{ background: "#fce4e4", color: "#1a0f6e" }} title={en ? "Smaller text (-)" : "نص أصغر (-)"} aria-label={en ? "Smaller text" : "نص أصغر"}>A−</button>
          <button onClick={() => setSizeIdx((i) => Math.min(SIZES.length - 1, i + 1))} disabled={sizeIdx === SIZES.length - 1} className={iconBtn}
            style={{ background: "#fce4e4", color: "#1a0f6e" }} title={en ? "Larger text (+)" : "نص أكبر (+)"} aria-label={en ? "Larger text" : "نص أكبر"}>A+</button>
          <button onClick={toggleFullscreen} className={iconBtn} style={{ background: "#fce4e4", color: "#1a0f6e" }}
            title={en ? "Full screen (F)" : "ملء الشاشة (F)"} aria-label={en ? "Full screen" : "ملء الشاشة"}>⛶</button>
          <button onClick={onClose} className={`${iconBtn} text-xl`} style={{ background: "#f0b8b8", color: "#1a0f6e" }}
            title={en ? "Close (Esc)" : "إغلاق (Esc)"} aria-label={en ? "Close presentation" : "إغلاق العرض"}>×</button>
        </div>
      </div>

      {/* Progress */}
      <div className="h-1.5 shrink-0" style={{ background: "#f0b8b8" }} aria-hidden="true">
        <div className="h-full transition-all" style={{ width: `${((slide + 1) / sections.length) * 100}%`, background: "#1a0f6e" }} />
      </div>

      {/* Slide: this area scrolls when the slide is taller than the screen */}
      <div ref={scrollRef} tabIndex={0} className="flex-1 overflow-y-auto outline-none" aria-live="polite">
        <div className="min-h-full flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-4xl rounded-3xl p-6 sm:p-10 solid-shadow bg-white" style={{ border: "2px solid #f0b8b8" }}>
            <h2 className="font-black mb-5" style={{ color: "#1a0f6e", fontSize: `${1.875 * scale}rem`, lineHeight: 1.2 }}>{title}</h2>
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <LessonText
                text={body}
                className="flex-1 min-w-0 leading-relaxed"
                style={{ color: "#3a2a6e", fontSize: `${1 * scale}rem` }}
              />
              {current.visualHint === "bloch" && current.blochState && (
                <div className="w-full md:w-72 h-64 md:h-72 rounded-2xl overflow-hidden shrink-0" style={{ background: "#f5f0ff", border: "2px solid #c5b8f5" }}>
                  <BlochSphere theta={current.blochState.theta} phi={current.blochState.phi} interactive={false} />
                </div>
              )}
            </div>
            {current.circuit && (
              <div className="mt-6 overflow-x-auto rounded-2xl p-3 bg-white" style={{ border: "2px solid #f0b8b8" }}>
                <QuantumCircuit gates={current.circuit.gates} numQubits={current.circuit.numQubits} numSteps={current.circuit.numSteps} />
              </div>
            )}
            {current.experiment && <LessonExperiment key={current.id} id={current.experiment} language={language} />}
            {current.reveal && <Reveal key={current.id} text={(language === "ar" && current.reveal_ar) || current.reveal} language={language} />}
            {slide === last && (
              <LessonLinks lessonId={lesson.id} onOpen={onOpenLink} className="mt-6" />
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-3 px-5 py-3 bg-white shrink-0" style={{ borderTop: "2px solid #f0b8b8" }}>
        <button onClick={prev} disabled={slide === 0}
          className="px-5 py-2 rounded-xl font-bold text-sm disabled:opacity-30 whitespace-nowrap"
          style={{ background: "#fce4e4", color: "#1a0f6e" }}>
          {isRTL ? "→" : "←"} {t(language, "prevSection")}
        </button>
        <div className="flex gap-2 flex-wrap justify-center" role="tablist" aria-label={en ? "Slides" : "الشرائح"}>
          {sections.map((s, i) => (
            <button key={s.id} role="tab" aria-selected={i === slide} onClick={() => setSlide(i)}
              title={`${i + 1}. ${language === "ar" && s.title_ar ? s.title_ar : s.title}`}
              aria-label={`${en ? "Slide" : "الشريحة"} ${i + 1}`}
              className="w-3 h-3 rounded-full transition-all"
              style={{ background: i === slide ? "#1a0f6e" : "#c5b8f5", transform: i === slide ? "scale(1.25)" : undefined }} />
          ))}
        </div>
        {slide < last ? (
          <button onClick={next} className="px-5 py-2 rounded-xl font-bold text-sm whitespace-nowrap" style={{ background: "#1a0f6e", color: "white" }}>
            {t(language, "nextSection")} {isRTL ? "←" : "→"}
          </button>
        ) : (
          <button onClick={onClose} className="px-5 py-2 rounded-xl font-bold text-sm whitespace-nowrap" style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
            {en ? "End presentation" : "إنهاء العرض"}
          </button>
        )}
      </div>
    </div>
  );
}
