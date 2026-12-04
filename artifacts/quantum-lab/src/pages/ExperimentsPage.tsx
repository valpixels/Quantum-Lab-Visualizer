import { useState } from "react";
import { useApp } from "@/context/AppContext";
import DoubleSlitSim from "@/pages/sims/DoubleSlitSim";
import BellSim from "@/pages/sims/BellSim";
import BB84Sim from "@/pages/sims/BB84Sim";
import SternGerlachSim from "@/pages/sims/SternGerlachSim";
import BlochPage from "@/pages/BlochPage";

export type SimId = "stern-gerlach" | "double-slit" | "bell" | "bb84" | "bloch";

interface ExperimentsPageProps {
  defaultSim?: SimId;
  /** Called when the user picks another experiment (the teacher's choice is shared with synced students). */
  onSimChange?: (sim: SimId) => void;
}

const SIMS: { id: SimId; icon: string; label: string; label_ar: string; lesson: string; lesson_ar: string }[] = [
  { id: "stern-gerlach", icon: "00", label: "Stern–Gerlach", label_ar: "شتيرن وغيرلاخ", lesson: "Lesson 1", lesson_ar: "درس 1" },
  { id: "double-slit", icon: "01", label: "Double-Slit", label_ar: "الشق المزدوج", lesson: "Lesson 2", lesson_ar: "درس 2" },
  { id: "bell", icon: "02", label: "Bell Inequality", label_ar: "متراجحة بيل", lesson: "Lesson 3", lesson_ar: "درس 3" },
  { id: "bb84", icon: "03", label: "BB84 Protocol", label_ar: "بروتوكول BB84", lesson: "Lesson 4", lesson_ar: "درس 4" },
  { id: "bloch", icon: "ψ", label: "Bloch Sphere", label_ar: "كرة بلوخ", lesson: "Lessons 1 and 5", lesson_ar: "الدرسان 1 و5" },
];

export default function ExperimentsPage({ defaultSim = "double-slit", onSimChange }: ExperimentsPageProps) {
  const { language } = useApp();
  const isRTL = language === "ar";
  const [activeSim, setActiveSim] = useState<SimId>(defaultSim);
  const en = language === "en";

  return (
    <div className="flex h-full min-h-0" dir={isRTL ? "rtl" : "ltr"}>
      {/* Sidebar */}
      <div className="w-44 shrink-0 flex flex-col overflow-y-auto p-2 gap-1" style={{ background: "#fce4e4", borderInlineEnd: "2px solid #f0b8b8" }}>
        <p className="text-xs font-black px-2 pt-2 pb-1 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>
          {en ? "Experiments" : "التجارب"}
        </p>
        {SIMS.map((sim) => {
          const isActive = activeSim === sim.id;
          return (
            <button
              key={sim.id}
              onClick={() => { setActiveSim(sim.id); onSimChange?.(sim.id); }}
              className="flex flex-col items-start gap-0.5 px-3 py-2.5 rounded-xl transition-all text-start"
              style={{
                background: isActive ? "#1a0f6e" : "white",
                border: `2px solid ${isActive ? "#1a0f6e" : "hsl(340 40% 88%)"}`,
              }}
            >
              <span className="text-base leading-none">{sim.icon}</span>
              <span className="font-bold text-xs leading-snug" style={{ color: isActive ? "white" : "#1a0f6e" }}>
                {en ? sim.label : sim.label_ar}
              </span>
              <span className="text-xs" style={{ color: isActive ? "#c5b8f5" : "#7c6fcd" }}>
                {en ? sim.lesson : sim.lesson_ar}
              </span>
            </button>
          );
        })}

      </div>

      {/* Content */}
      <div className={activeSim === "bloch" ? "flex-1 overflow-y-auto" : "flex-1 overflow-y-auto p-5"}>
        {activeSim === "stern-gerlach" && <SternGerlachSim language={language} />}
        {activeSim === "double-slit" && <DoubleSlitSim language={language} />}
        {activeSim === "bell" && <BellSim language={language} />}
        {activeSim === "bb84" && <BB84Sim language={language} />}
        {activeSim === "bloch" && <BlochPage />}
      </div>
    </div>
  );
}
