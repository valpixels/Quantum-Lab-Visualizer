import { useRef, useState } from "react";
import BlochSphere from "@/components/BlochSphere";
import {
  evaluateCircuitTask,
  EXAMPLE_CIRCUITS,
  simulateCircuitProbabilities,
} from "@/lib/quantum";
import type { PracticeTask } from "@/lib/lessons";
import type { CircuitGate } from "@/lib/websocket";

interface LessonPracticeViewProps {
  tasks: PracticeTask[];
  language: string;
}

const COLORS: Record<string, { background: string; border: string }> = {
  H: { background: "#ded7fb", border: "#a99be2" },
  X: { background: "#cfeefa", border: "#87cbe2" },
  Z: { background: "#d4f2df", border: "#91ceaa" },
  S: { background: "#fce6c8", border: "#e3bc80" },
  CNOT: { background: "#ffe3eb", border: "#e8a8ba" },
};

function BlochPracticeCard({ task, language }: { task: Extract<PracticeTask, { kind: "bloch" }>; language: string }) {
  const isEnglish = language === "en";
  const [theta, setTheta] = useState(0);
  const [phi, setPhi] = useState(0);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const checkState = () => {
    let correct = false;
    if (task.spec.target) {
      const targetTheta = task.spec.target.theta;
      const targetPhi = task.spec.target.phi;
      const phaseDelta = phi - targetPhi;
      const realOverlap =
        Math.cos(targetTheta / 2) * Math.cos(theta / 2)
        + Math.sin(targetTheta / 2) * Math.sin(theta / 2) * Math.cos(phaseDelta);
      const imaginaryOverlap =
        Math.sin(targetTheta / 2) * Math.sin(theta / 2) * Math.sin(phaseDelta);
      const fidelity = realOverlap ** 2 + imaginaryOverlap ** 2;
      correct = fidelity >= 1 - (task.spec.tolerance ?? 0.05);
    } else if (task.spec.p0 !== undefined) {
      const probabilityZero = Math.cos(theta / 2) ** 2;
      correct = Math.abs(probabilityZero - task.spec.p0) <= (task.spec.tolerance ?? 0.05);
    }
    setChecked(correct);
  };

  const updateTheta = (value: number) => {
    setTheta(value);
    setChecked(null);
  };
  const updatePhi = (value: number) => {
    setPhi(value);
    setChecked(null);
  };
  const p0 = Math.cos(theta / 2) ** 2;

  return (
    <article className="rounded-2xl p-4 sm:p-5 bg-white" style={{ border: "2px solid #d8ccef" }} data-testid={`practice-${task.id}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-black uppercase tracking-wide px-2.5 py-1 rounded-full" style={{ background: "#ede8fb", color: "#514277" }}>
          {isEnglish ? "State check" : "تحقق من الحالة"}
        </span>
        {task.challenge && <span className="text-xs font-bold" style={{ color: "#91709d" }}>{isEnglish ? "Challenge" : "تحدٍّ"}</span>}
      </div>
      <p className="text-sm font-bold leading-relaxed mb-4" style={{ color: "#1a0f6e" }}>
        {isEnglish ? task.prompt : task.prompt_ar}
      </p>
      <div className="grid sm:grid-cols-[minmax(190px,240px)_1fr] gap-4 items-center">
        <div className="h-56 rounded-2xl overflow-hidden" style={{ background: "#f5f0ff", border: "2px solid #e3dcf4" }}>
          <BlochSphere
            theta={theta}
            phi={phi}
            interactive
            onStateChange={(nextTheta, nextPhi) => {
              setTheta(nextTheta);
              setPhi(nextPhi);
              setChecked(null);
            }}
          />
        </div>
        <div className="space-y-4">
          <label className="block text-xs font-bold" style={{ color: "#514277" }}>
            <span className="flex justify-between mb-1">
              <span>θ</span>
              <span className="font-mono">{(theta / Math.PI).toFixed(2)}π</span>
            </span>
            <input
              aria-label="Theta angle"
              type="range"
              min="0"
              max={Math.PI}
              step="0.01"
              value={theta}
              onChange={(event) => updateTheta(Number(event.target.value))}
              className="w-full accent-violet-700"
              data-testid={`input-theta-${task.id}`}
            />
          </label>
          <label className="block text-xs font-bold" style={{ color: "#514277" }}>
            <span className="flex justify-between mb-1">
              <span>φ</span>
              <span className="font-mono">{(phi / Math.PI).toFixed(2)}π</span>
            </span>
            <input
              aria-label="Phi angle"
              type="range"
              min="0"
              max={Math.PI * 2}
              step="0.01"
              value={phi}
              onChange={(event) => updatePhi(Number(event.target.value))}
              className="w-full accent-violet-700"
              data-testid={`input-phi-${task.id}`}
            />
          </label>
          <div className="p-3 rounded-xl text-xs font-bold" style={{ background: "#f7f4fc", color: "#514277" }}>
            P(|0⟩) = {(p0 * 100).toFixed(1)}% <span className="mx-2">·</span> P(|1⟩) = {((1 - p0) * 100).toFixed(1)}%
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={checkState}
              className="px-4 py-2 rounded-xl text-xs font-black"
              style={{ background: "#514277", color: "white", border: "1px solid #41345f" }}
              data-testid={`button-check-state-${task.id}`}
            >
              {isEnglish ? "Check state" : "تحقق من الحالة"}
            </button>
            <button
              type="button"
              onClick={() => { setTheta(0); setPhi(0); setChecked(null); }}
              className="px-4 py-2 rounded-xl text-xs font-bold"
              style={{ background: "white", color: "#514277", border: "1px solid #cfc5e5" }}
            >
              {isEnglish ? "Reset" : "إعادة ضبط"}
            </button>
            <button
              type="button"
              onClick={() => setShowHint((visible) => !visible)}
              className="px-4 py-2 rounded-xl text-xs font-bold"
              style={{ background: "white", color: "#514277", border: "1px solid #cfc5e5" }}
              aria-expanded={showHint}
            >
              {showHint ? (isEnglish ? "Hide hint" : "إخفاء التلميح") : (isEnglish ? "Show hint" : "عرض التلميح")}
            </button>
          </div>
          {showHint && <p className="text-xs leading-relaxed p-3 rounded-xl" style={{ background: "#f7f4fc", color: "#514277" }}>{isEnglish ? task.hint : task.hint_ar}</p>}
          {checked !== null && (
            <div
              role="status"
              className="text-xs font-bold p-3 rounded-xl"
              style={{ background: checked ? "#e7f5ec" : "#fff0f3", color: checked ? "#356e55" : "#90415e", border: `1px solid ${checked ? "#b2dec0" : "#e9c0cb"}` }}
              data-testid={`status-state-${task.id}`}
            >
              {checked
                ? (isEnglish ? "Correct — your state matches the target." : "صحيح — حالتك تطابق الحالة المطلوبة.")
                : (isEnglish ? "Not quite yet. Adjust the angles and check again." : "ليس بعد. عدّل الزوايا ثم تحقق مرة أخرى.")}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function CircuitPracticeCard({ task, language }: { task: Extract<PracticeTask, { kind: "circuit" }>; language: string }) {
  const isEnglish = language === "en";
  const numQubits = task.spec.numQubits;
  const [gates, setGates] = useState<CircuitGate[]>([]);
  const [selectedGate, setSelectedGate] = useState(task.palette[0] ?? "H");
  const [checked, setChecked] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [notice, setNotice] = useState("");
  const nextGateId = useRef(0);

  let evaluation: ReturnType<typeof evaluateCircuitTask> | null = null;
  try {
    evaluation = evaluateCircuitTask(gates, task.spec);
  } catch {
    evaluation = null;
  }

  const resetResult = () => {
    setChecked(null);
    setNotice("");
  };

  const placeOrRemoveGate = (qubit: number, step: number) => {
    resetResult();
    const placedAtCell = gates.find((gate) => gate.qubit === qubit && gate.step === step);
    if (placedAtCell) {
      setGates((current) => current.filter((gate) => gate.id !== placedAtCell.id));
      return;
    }
    const cnotTarget = gates.find((gate) => gate.type === "CNOT" && gate.target === qubit && gate.step === step);
    if (cnotTarget) {
      setGates((current) => current.filter((gate) => gate.id !== cnotTarget.id));
      return;
    }

    if (selectedGate === "CNOT") {
      const target = qubit + 1;
      if (target >= numQubits) {
        setNotice(isEnglish ? "Choose a control on a wire with a target below it." : "اختر متحكماً على سلك تحته هدف.");
        return;
      }
      const conflict = gates.some((gate) =>
        gate.step === step
        && (gate.qubit === qubit || gate.qubit === target || gate.target === qubit || gate.target === target),
      );
      if (conflict) {
        setNotice(isEnglish ? "A connected wire already has a gate in this step." : "يوجد بوابة على أحد السلكين في هذه الخطوة.");
        return;
      }
      nextGateId.current += 1;
      setGates((current) => [...current, {
        id: `${task.id}-${nextGateId.current}`,
        type: "CNOT",
        qubit,
        target,
        step,
      }]);
      return;
    }

    const conflict = gates.some((gate) =>
      gate.step === step && (gate.qubit === qubit || gate.target === qubit),
    );
    if (conflict) {
      setNotice(isEnglish ? "That wire is already used in this step." : "هذا السلك مستخدم بالفعل في هذه الخطوة.");
      return;
    }
    nextGateId.current += 1;
    setGates((current) => [...current, {
      id: `${task.id}-${nextGateId.current}`,
      type: selectedGate,
      qubit,
      step,
    }]);
  };

  const loadGroverExample = () => {
    const example = EXAMPLE_CIRCUITS.find((item) => item.id === "grover");
    if (!example) return;
    setGates(example.gates.map((gate) => ({ ...gate, id: `${task.id}-${gate.id}` })));
    resetResult();
  };

  const probabilities = evaluation?.probabilities
    ?? simulateCircuitProbabilities([], numQubits);
  const resultRows = Object.entries(probabilities);

  return (
    <article className="rounded-2xl p-4 sm:p-5 bg-white" style={{ border: "2px solid #d8ccef" }} data-testid={`practice-${task.id}`}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs font-black uppercase tracking-wide px-2.5 py-1 rounded-full" style={{ background: "#ede8fb", color: "#514277" }}>
          {isEnglish ? "Circuit check" : "تحقق من الدائرة"}
        </span>
        {task.challenge && <span className="text-xs font-bold" style={{ color: "#91709d" }}>{isEnglish ? "Challenge" : "تحدٍّ"}</span>}
      </div>
      <p className="text-sm font-bold leading-relaxed mb-2" style={{ color: "#1a0f6e" }}>
        {isEnglish ? task.prompt : task.prompt_ar}
      </p>
      <p className="text-xs mb-4" style={{ color: "#756c8d" }}>
        {isEnglish ? "Choose a gate, then select a wire and time step. Click a gate to remove it." : "اختر بوابة ثم حدّد السلك والخطوة الزمنية. انقر على البوابة لإزالتها."}
      </p>

      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs font-black" style={{ color: "#514277" }}>{isEnglish ? "Gate palette" : "البوابات"}</span>
        {task.palette.map((gate) => {
          const color = COLORS[gate] ?? COLORS.H;
          return (
            <button
              key={gate}
              type="button"
              onClick={() => { setSelectedGate(gate); resetResult(); }}
              className="w-10 h-9 rounded-lg text-xs font-black"
              style={{ background: color.background, color: "#342b59", border: `2px solid ${selectedGate === gate ? "#514277" : color.border}` }}
              aria-pressed={selectedGate === gate}
              data-testid={`button-select-gate-${task.id}-${gate}`}
            >
              {gate}
            </button>
          );
        })}
        <span className="text-xs" style={{ color: "#756c8d" }}>{isEnglish ? `Selected: ${selectedGate}` : `المحدد: ${selectedGate}`}</span>
      </div>

      <div className="overflow-x-auto rounded-xl mb-3" style={{ border: "1px solid #e5dff1" }}>
        <div className="min-w-max">
          <div className="flex items-center" style={{ background: "#f7f4fc" }}>
            <div className="w-14 px-2 py-2 text-[10px] font-bold" style={{ color: "#756c8d" }}>Qubit</div>
            {Array.from({ length: task.numSteps }, (_, step) => (
              <div key={step} className="w-12 text-center py-2 text-[10px] font-bold" style={{ color: "#756c8d" }}>
                {step + 1}
              </div>
            ))}
          </div>
          {Array.from({ length: numQubits }, (_, qubit) => (
            <div key={qubit} className="flex items-center border-t" style={{ borderColor: "#eee9f5" }}>
              <div className="w-14 px-2 py-2 text-xs font-mono font-bold" style={{ color: "#514277" }}>q{qubit}</div>
              {Array.from({ length: task.numSteps }, (_, step) => {
                const gate = gates.find((item) => item.qubit === qubit && item.step === step);
                const cnotTarget = gates.some((item) => item.type === "CNOT" && item.target === qubit && item.step === step);
                const type = gate?.type ?? (cnotTarget ? "⊕" : "");
                const color = COLORS[gate?.type ?? "CNOT"] ?? COLORS.H;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => placeOrRemoveGate(qubit, step)}
                    className="w-12 h-12 flex items-center justify-center border-s"
                    style={{
                      borderColor: "#eee9f5",
                      background: type ? color.background : "white",
                      color: "#342b59",
                      fontWeight: 900,
                    }}
                    aria-label={`${type ? `${type} on q${qubit}` : `Place ${selectedGate} on q${qubit}`} at step ${step + 1}`}
                    data-testid={`circuit-cell-${task.id}-${qubit}-${step}`}
                  >
                    {gate?.type === "CNOT" ? "●" : type}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button
          type="button"
          onClick={() => { setChecked(evaluation?.correct ?? false); setNotice(""); }}
          disabled={gates.length === 0}
          className="px-4 py-2 rounded-xl text-xs font-black disabled:opacity-40"
          style={{ background: "#514277", color: "white", border: "1px solid #41345f" }}
          data-testid={`button-check-circuit-${task.id}`}
        >
          {isEnglish ? "Check circuit" : "تحقق من الدائرة"}
        </button>
        <button
          type="button"
          onClick={() => { setGates([]); resetResult(); }}
          className="px-4 py-2 rounded-xl text-xs font-bold"
          style={{ background: "white", color: "#514277", border: "1px solid #cfc5e5" }}
        >
          {isEnglish ? "Clear circuit" : "مسح الدائرة"}
        </button>
        <button
          type="button"
          onClick={() => setShowHint((visible) => !visible)}
          className="px-4 py-2 rounded-xl text-xs font-bold"
          style={{ background: "white", color: "#514277", border: "1px solid #cfc5e5" }}
          aria-expanded={showHint}
        >
          {showHint ? (isEnglish ? "Hide hint" : "إخفاء التلميح") : (isEnglish ? "Show hint" : "عرض التلميح")}
        </button>
        {task.id === "algorithms-1" && (
          <button
            type="button"
            onClick={loadGroverExample}
            className="px-4 py-2 rounded-xl text-xs font-bold"
            style={{ background: "#ede8fb", color: "#514277", border: "1px solid #cfc5e5" }}
            data-testid="button-load-grover-example"
          >
            {isEnglish ? "Load Grover example" : "تحميل مثال غروفر"}
          </button>
        )}
      </div>

      {notice && <p className="text-xs mb-3 font-bold" style={{ color: "#90415e" }} role="status">{notice}</p>}
      {showHint && <p className="text-xs leading-relaxed p-3 rounded-xl mb-3" style={{ background: "#f7f4fc", color: "#514277" }}>{isEnglish ? task.hint : task.hint_ar}</p>}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3" aria-label={isEnglish ? "Measurement probabilities" : "احتمالات القياس"}>
        {resultRows.map(([state, probability]) => (
          <div key={state} className="rounded-lg p-2" style={{ background: "#f7f4fc", color: "#514277" }}>
            <div className="flex justify-between text-[10px] font-bold mb-1">
              <span>|{state}⟩</span>
              <span>{(probability * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#e7e1f0" }}>
              <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, probability * 100))}%`, background: "#8070bd" }} />
            </div>
          </div>
        ))}
      </div>

      {checked !== null && (
        <div
          role="status"
          className="text-xs font-bold p-3 rounded-xl"
          style={{ background: checked ? "#e7f5ec" : "#fff0f3", color: checked ? "#356e55" : "#90415e", border: `1px solid ${checked ? "#b2dec0" : "#e9c0cb"}` }}
          data-testid={`status-circuit-${task.id}`}
        >
          {checked
            ? (isEnglish ? "Correct — your circuit produces the expected measurement results." : "صحيح — دائرتك تنتج نتائج القياس المتوقعة.")
            : (isEnglish ? "Not yet. Check your gates and measurement probabilities, then try again." : "ليس بعد. راجع البوابات واحتمالات القياس ثم حاول مرة أخرى.")}
        </div>
      )}
    </article>
  );
}

export default function LessonPracticeView({ tasks, language }: LessonPracticeViewProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-4 py-2">
      {tasks.map((task) => task.kind === "bloch"
        ? <BlochPracticeCard key={task.id} task={task} language={language} />
        : <CircuitPracticeCard key={task.id} task={task} language={language} />)}
    </div>
  );
}
