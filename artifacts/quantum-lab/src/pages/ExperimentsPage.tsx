import { useState } from "react";
import { useApp } from "@/context/AppContext";
import { CircuitGate } from "@/lib/websocket";
import BlochSphere from "@/components/BlochSphere";
import QuantumCircuit from "@/components/QuantumCircuit";
import DoubleSlitSim from "@/pages/sims/DoubleSlitSim";
import BellSim from "@/pages/sims/BellSim";
import BB84Sim from "@/pages/sims/BB84Sim";

export type SimId = "bloch" | "circuit" | "double-slit" | "bell" | "bb84";

interface ExperimentsPageProps {
  defaultSim?: SimId;
}

const SIMS: { id: SimId; icon: string; label: string; label_ar: string; lesson: string; lesson_ar: string }[] = [
  { id: "double-slit", icon: "🌊", label: "Double-Slit", label_ar: "الشق المزدوج", lesson: "Lesson 1", lesson_ar: "درس 1" },
  { id: "bell", icon: "🔔", label: "Bell Inequality", label_ar: "متراجحة بيل", lesson: "Lesson 2", lesson_ar: "درس 2" },
  { id: "bb84", icon: "🔑", label: "BB84 Protocol", label_ar: "بروتوكول BB84", lesson: "Lesson 7", lesson_ar: "درس 7" },
  { id: "bloch", icon: "🌐", label: "Bloch Sphere", label_ar: "كرة بلوخ", lesson: "Qubits", lesson_ar: "الكيوبتات" },
  { id: "circuit", icon: "⚡", label: "Circuit Lab", label_ar: "مختبر الدوائر", lesson: "Gates", lesson_ar: "البوابات" },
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
  const displayTheta = synced && !isTeacher ? teacherState.blochState.theta : localTheta;
  const displayPhi = synced && !isTeacher ? teacherState.blochState.phi : localPhi;
  const interactive = isTeacher || !synced;
  const en = language === "en";

  const handleStateChange = (th: number, ph: number) => {
    setLocalTheta(th);
    setLocalPhi(ph);
    if (isTeacher) updateTeacherState({ blochState: { theta: th, phi: ph } });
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
          <div className="p-3 rounded-2xl" style={{ background: "white", border: "2px solid #fce4e4" }}>
            <p className="text-xs font-black mb-2 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>Presets</p>
            <div className="grid grid-cols-3 gap-1">
              {PRESET_STATES.map((p) => (
                <button key={p.label} onClick={() => interactive && handleStateChange(p.theta, p.phi)} disabled={!interactive}
                  className="py-1.5 rounded-lg text-xs font-black disabled:opacity-40"
                  style={{ background: "#a8d8f5", color: "#1a0f6e", border: "2px solid #7ac0e8" }}>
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
                className="w-full mb-2 accent-purple-400" />
              <label className="block text-xs mb-1" style={{ color: "#7c6fcd" }}>φ (azimuthal)</label>
              <input type="range" min={0} max={Math.PI * 2} step={0.01} value={localPhi}
                onChange={(e) => handleStateChange(localTheta, parseFloat(e.target.value))}
                className="w-full accent-blue-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CircuitPanel({ language }: { language: string }) {
  const en = language === "en";
  const [gates, setGates] = useState<CircuitGate[]>([]);
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h3 className="font-black text-lg mb-1" style={{ color: "#1a0f6e" }}>
          {en ? "Quantum Circuit Lab" : "مختبر الدوائر الكمية"}
        </h3>
        <p className="text-xs" style={{ color: "#7c6fcd" }}>
          {en ? "Build circuits by dragging gates onto qubit wires. Generates QASM code automatically." : "ابنِ دوائر بسحب البوابات على أسلاك الكيوبت. يُنشئ كود QASM تلقائياً."}
        </p>
      </div>
      <div className="flex-1 min-h-0" style={{ minHeight: 400 }}>
        <QuantumCircuit gates={gates} editable onChange={setGates} />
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
        {activeSim === "circuit" && <CircuitPanel language={language} />}
      </div>
    </div>
  );
}
