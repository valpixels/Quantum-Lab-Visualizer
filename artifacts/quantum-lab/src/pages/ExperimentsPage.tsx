import { useState } from "react";
import { useApp } from "@/context/AppContext";
import BlochSphere from "@/components/BlochSphere";
import DoubleSlitSim from "@/pages/sims/DoubleSlitSim";
import BellSim from "@/pages/sims/BellSim";
import BB84Sim from "@/pages/sims/BB84Sim";

export type SimId = "bloch" | "circuit" | "double-slit" | "bell" | "bb84";

interface ExperimentsPageProps {
  defaultSim?: SimId;
}

const SIMS: { id: SimId; icon: string; label: string; label_ar: string; lesson: string; lesson_ar: string }[] = [
  { id: "double-slit", icon: "01", label: "Double-Slit", label_ar: "الشق المزدوج", lesson: "Lesson 1", lesson_ar: "درس 1" },
  { id: "bell", icon: "02", label: "Bell Inequality", label_ar: "متراجحة بيل", lesson: "Lesson 2", lesson_ar: "درس 2" },
  { id: "bb84", icon: "03", label: "BB84 Protocol", label_ar: "بروتوكول BB84", lesson: "Lesson 7", lesson_ar: "درس 7" },
  { id: "bloch", icon: "ψ", label: "Bloch Sphere", label_ar: "كرة بلوخ", lesson: "Qubits", lesson_ar: "الكيوبتات" },
];

const PRESET_STATES = [
  { label: "|0⟩", theta: 0, phi: 0 },
  { label: "|1⟩", theta: Math.PI, phi: 0 },
  { label: "|+⟩", theta: Math.PI / 2, phi: 0 },
  { label: "|-⟩", theta: Math.PI / 2, phi: Math.PI },
  { label: "|i⟩", theta: Math.PI / 2, phi: Math.PI / 2 },
  { label: "|-i⟩", theta: Math.PI / 2, phi: (3 * Math.PI) / 2 },
];

function BlochPanel({ language }: { language: string }) {
  const { role, teacherState, updateTeacherState, synced } = useApp();
  const isTeacher = role === "teacher";
  const [localTheta, setLocalTheta] = useState(teacherState.blochState.theta);
  const [localPhi, setLocalPhi] = useState(teacherState.blochState.phi);
  const [challengeMode, setChallengeMode] = useState(false);
  const [challengeIndex, setChallengeIndex] = useState(2);
  const [challengeChecked, setChallengeChecked] = useState(false);
  const [challengeCorrect, setChallengeCorrect] = useState(false);
  const displayTheta = synced && !isTeacher && !challengeMode ? teacherState.blochState.theta : localTheta;
  const displayPhi = synced && !isTeacher && !challengeMode ? teacherState.blochState.phi : localPhi;
  const interactive = isTeacher || !synced || challengeMode;
  const en = language === "en";

  const handleStateChange = (th: number, ph: number) => {
    setLocalTheta(th);
    setLocalPhi(ph);
    setChallengeChecked(false);
    if (isTeacher) updateTeacherState({ blochState: { theta: th, phi: ph } });
  };
  const target = PRESET_STATES[challengeIndex];
  const checkChallenge = () => {
    const thetaDistance = Math.abs(displayTheta - target.theta);
    const phiDistance = Math.min(Math.abs(displayPhi - target.phi), Math.PI * 2 - Math.abs(displayPhi - target.phi));
    const targetCos = Math.cos(target.theta / 2);
    const targetSin = Math.sin(target.theta / 2);
    const stateCos = Math.cos(displayTheta / 2);
    const stateSin = Math.sin(displayTheta / 2);
    const fidelity = targetCos ** 2 * stateCos ** 2 + targetSin ** 2 * stateSin ** 2 +
      2 * targetCos * targetSin * stateCos * stateSin * Math.cos(phiDistance);
    const correct = fidelity > 0.985;
    setChallengeCorrect(correct);
    setChallengeChecked(true);
  };
  const startChallenge = () => {
    if (!challengeMode) {
      setLocalTheta(teacherState.blochState.theta);
      setLocalPhi(teacherState.blochState.phi);
    }
    setChallengeMode(true);
    setChallengeChecked(false);
  };
  const nextChallenge = () => {
    setChallengeIndex((index) => (index + 1) % PRESET_STATES.length);
    setChallengeChecked(false);
  };

  const p0 = Math.cos(displayTheta / 2) ** 2;
  const p1 = Math.sin(displayTheta / 2) ** 2;

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-black text-lg mb-1" style={{ color: "#1a0f6e" }}>
          {en ? "Bloch Sphere" : "كرة بلوخ"}
        </h3>
        <p className="text-xs" style={{ color: "#7c6fcd" }}>
          {en ? "Visualize qubit states on the Bloch sphere. Drag to rotate or use presets." : "صوّر حالات الكيوبت على كرة بلوخ. اسحب للتدوير أو استخدم القيم المسبقة."}
        </p>
      </div>
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 min-h-72 rounded-2xl overflow-hidden" style={{ background: "white", border: "3px solid #c5b8f5" }}>
          <BlochSphere theta={displayTheta} phi={displayPhi} interactive={interactive} onStateChange={interactive ? handleStateChange : undefined} />
        </div>
        <div className="flex flex-col gap-3 w-full lg:w-56 shrink-0">
          <div className="p-3 rounded-2xl" style={{ background: "white", border: "2px solid #fce4e4" }}>
            <p className="text-xs font-black mb-2 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>State</p>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span style={{ color: "#7c6fcd" }}>θ</span>
                <span className="font-mono font-bold" style={{ color: "#1a0f6e" }}>{(displayTheta / Math.PI).toFixed(3)}π</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "#7c6fcd" }}>φ</span>
                <span className="font-mono font-bold" style={{ color: "#1a0f6e" }}>{(displayPhi / Math.PI).toFixed(3)}π</span>
              </div>
              <hr style={{ borderColor: "#fce4e4" }} />
              <div className="flex justify-between items-center">
                <span style={{ color: "#7c6fcd" }}>P(|0⟩)</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-12 h-1.5 rounded-full overflow-hidden" style={{ background: "#fce4e4" }}>
                    <div className="h-full rounded-full" style={{ width: `${p0 * 100}%`, background: "#a8d8f5" }} />
                  </div>
                  <span className="font-mono font-bold w-10 text-right" style={{ color: "#1a0f6e" }}>{(p0 * 100).toFixed(1)}%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span style={{ color: "#7c6fcd" }}>P(|1⟩)</span>
                <div className="flex items-center gap-1.5">
                  <div className="w-12 h-1.5 rounded-full overflow-hidden" style={{ background: "#fce4e4" }}>
                    <div className="h-full rounded-full" style={{ width: `${p1 * 100}%`, background: "#c5b8f5" }} />
                  </div>
                  <span className="font-mono font-bold w-10 text-right" style={{ color: "#1a0f6e" }}>{(p1 * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-3 rounded-2xl" style={{ background: "#f2eef9", border: "2px solid #d8ccef" }} data-testid="panel-bloch-challenge">
            <p className="text-xs font-black mb-1 uppercase tracking-wider" style={{ color: "#6d5d91" }}>{en ? "State check" : "تحقق من الحالة"}</p>
            <p className="text-[11px] leading-relaxed mb-3" style={{ color: "#665d83" }}>
              {en ? "Set the Bloch vector to the target state. Nothing is graded; use the picture and coordinates to reason it out." : "اضبط متجه بلوخ على الحالة المطلوبة. لا يوجد تقييم؛ استخدم الرسم والإحداثيات للتفكير."}
            </p>
            {!challengeMode ? <button onClick={startChallenge} className="w-full py-2 rounded-xl text-xs font-black" style={{ background: "#514277", color: "white", border: "1px solid #41345f" }} data-testid="button-start-bloch-challenge">
              {en ? "Begin self-check" : "ابدأ التحقق"}
            </button> : <>
              <div className="rounded-xl bg-white p-3 mb-2" style={{ border: "1px solid #ded6eb" }}>
                <span className="text-[9px] font-bold uppercase tracking-wider" style={{ color: "#9185a8" }}>{en ? "Target state" : "الحالة المستهدفة"}</span>
                <strong className="block text-xl font-black mt-1" style={{ color: "#433568" }}>{target.label}</strong>
              </div>
              <button onClick={checkChallenge} className="w-full py-2 rounded-xl text-xs font-black" style={{ background: "#514277", color: "white", border: "1px solid #41345f" }} data-testid="button-check-bloch-state">
                {en ? "Check my state" : "تحقق من حالتي"}
              </button>
              {challengeChecked && <div className="mt-2 rounded-xl p-2 text-[10px] font-bold" style={{ background: challengeCorrect ? "#e6f3ed" : "#fae8ee", color: challengeCorrect ? "#356e55" : "#90415e" }} role="status" data-testid="status-bloch-challenge">
                {challengeCorrect
                  ? (en ? "That state matches. Nice observation." : "الحالة مطابقة. ملاحظة جيدة.")
                  : (en ? "Not quite yet. Compare the polar and azimuthal angles, then adjust." : "ليس تماماً. قارن الزاويتين القطبية والسمتية ثم عدّل.")}
              </div>}
              {challengeChecked && challengeCorrect && <button onClick={nextChallenge} className="w-full py-2 mt-2 rounded-xl text-xs font-black" style={{ background: "#dfeaf0", color: "#35596a", border: "1px solid #b9d4dc" }} data-testid="button-next-bloch-challenge">{en ? "Next state" : "الحالة التالية"}</button>}
              {synced && !isTeacher && <p className="mt-2 text-[9px] leading-relaxed" style={{ color: "#817798" }}>{en ? "Self-check uses your local view and does not change the teacher's state." : "يستخدم التحقق عرضك المحلي ولا يغير حالة المعلم."}</p>}
            </>}
          </div>
          <div className="p-3 rounded-2xl" style={{ background: "white", border: "2px solid #fce4e4" }}>
            <p className="text-xs font-black mb-2 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>Presets</p>
            <div className="grid grid-cols-3 gap-1">
              {PRESET_STATES.map((p) => (
                <button key={p.label} onClick={() => interactive && handleStateChange(p.theta, p.phi)} disabled={!interactive}
                  className="py-1.5 rounded-lg text-xs font-black disabled:opacity-40"
                  style={{ background: "#a8d8f5", color: "#1a0f6e", border: "2px solid #7ac0e8" }}
                  data-testid={`button-bloch-preset-${p.label.replace(/[^a-z0-9]/gi, "")}`}>
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          {interactive && (
            <div className="p-3 rounded-2xl" style={{ background: "white", border: "2px solid #fce4e4" }}>
              <p className="text-xs font-black mb-2 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>Adjust</p>
              <label className="block text-xs mb-1" style={{ color: "#7c6fcd" }}>θ (polar)</label>
              <input type="range" min={0} max={Math.PI} step={0.01} value={localTheta}
                onChange={(e) => handleStateChange(parseFloat(e.target.value), localPhi)}
                className="w-full mb-2 accent-purple-400" data-testid="input-bloch-theta" />
              <label className="block text-xs mb-1" style={{ color: "#7c6fcd" }}>φ (azimuthal)</label>
              <input type="range" min={0} max={Math.PI * 2} step={0.01} value={localPhi}
                onChange={(e) => handleStateChange(localTheta, parseFloat(e.target.value))}
                className="w-full accent-blue-400" data-testid="input-bloch-phi" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


export default function ExperimentsPage({ defaultSim = "double-slit" }: ExperimentsPageProps) {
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
              onClick={() => setActiveSim(sim.id)}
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

        <div className="mt-auto px-2 pb-2">
          <div className="text-xs rounded-xl p-2" style={{ background: "#a8f5c8", color: "#065f46" }}>
            {en ? "✓ Works offline — no WiFi needed" : "✓ يعمل بدون إنترنت"}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5">
        {activeSim === "double-slit" && <DoubleSlitSim language={language} />}
        {activeSim === "bell" && <BellSim language={language} />}
        {activeSim === "bb84" && <BB84Sim language={language} />}
        {activeSim === "bloch" && <BlochPanel language={language} />}
      </div>
    </div>
  );
}
