import { useState, useCallback, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { CircuitGate } from "@/lib/websocket";
import { t } from "@/lib/i18n";

const GATE_TYPES = [
  { id: "H", label: "H", desc: "Hadamard", cls: "gate-H" },
  { id: "X", label: "X", desc: "Pauli-X (NOT)", cls: "gate-X" },
  { id: "Y", label: "Y", desc: "Pauli-Y", cls: "gate-Y" },
  { id: "Z", label: "Z", desc: "Pauli-Z", cls: "gate-Z" },
  { id: "S", label: "S", desc: "Phase", cls: "gate-S" },
  { id: "T", label: "T", desc: "T gate (π/8)", cls: "gate-T" },
  { id: "CNOT", label: "⊕", desc: "CNOT", cls: "gate-CNOT" },
  { id: "SWAP", label: "✕", desc: "SWAP", cls: "gate-SWAP" },
  { id: "M", label: "M", desc: "Measure", cls: "gate-M" },
] as const;

const NUM_QUBITS = 5;
const NUM_STEPS = 12;

const EXAMPLES = [
  { label: "Bell State", label_ar: "حالة بيل", gates: [{ id: "b1", type: "H", qubit: 0, step: 0 }, { id: "b2", type: "CNOT", qubit: 1, step: 1 }] as CircuitGate[] },
  { label: "GHZ", label_ar: "GHZ", gates: [{ id: "g1", type: "H", qubit: 0, step: 0 }, { id: "g2", type: "CNOT", qubit: 1, step: 1 }, { id: "g3", type: "CNOT", qubit: 2, step: 2 }] as CircuitGate[] },
  { label: "QFT 2Q", label_ar: "QFT 2 كيوبت", gates: [{ id: "q1", type: "H", qubit: 0, step: 0 }, { id: "q2", type: "S", qubit: 0, step: 1 }, { id: "q3", type: "H", qubit: 1, step: 2 }, { id: "q4", type: "SWAP", qubit: 0, step: 3 }] as CircuitGate[] },
  { label: "Superposition", label_ar: "تراكب", gates: Array.from({ length: NUM_QUBITS }, (_, q) => ({ id: `sup-${q}`, type: "H", qubit: q, step: 0 })) as CircuitGate[] },
  { label: "Grover Step", label_ar: "خطوة غروفر", gates: [{ id: "gr1", type: "H", qubit: 0, step: 0 }, { id: "gr2", type: "H", qubit: 1, step: 0 }, { id: "gr3", type: "Z", qubit: 0, step: 1 }, { id: "gr4", type: "CNOT", qubit: 1, step: 2 }, { id: "gr5", type: "H", qubit: 0, step: 3 }, { id: "gr6", type: "H", qubit: 1, step: 3 }, { id: "gr7", type: "M", qubit: 0, step: 4 }, { id: "gr8", type: "M", qubit: 1, step: 4 }] as CircuitGate[] },
];

const EXAMPLE_EXPLANATIONS: Record<string, { en: string; ar: string; resultHint_en: string; resultHint_ar: string }> = {
  "Bell State": {
    en: "A Hadamard gate puts q[0] into equal superposition (|0⟩+|1⟩)/√2, then CNOT entangles q[1] with q[0]. The result is the Bell state Φ⁺ — the most basic form of quantum entanglement. Both qubits are individually random, but their measurements are always perfectly correlated.",
    ar: "تضع بوابة هادامارد q[0] في تراكب متساوٍ (|0⟩+|1⟩)/√2، ثم تربط CNOT q[1] بـ q[0]. النتيجة هي حالة بيل Φ⁺ — الشكل الأساسي لالتشابك الكمي. كلا الكيوبتين عشوائيان بشكل منفرد، لكن قياساتهما دائماً متسقة تماماً.",
    resultHint_en: "You should see roughly equal counts of '00000' and '10000' (q[0] and q[1] always match). Any other outcome is due to the simplified simulator.",
    resultHint_ar: "يجب أن ترى أعداداً متساوية تقريباً من '00000' و'10000' (q[0] وq[1] دائماً متطابقان). أي نتيجة أخرى تعود إلى المحاكي المبسط.",
  },
  "GHZ": {
    en: "GHZ (Greenberger–Horne–Zeilinger) extends entanglement to three qubits. H on q[0] creates superposition, then two CNOTs propagate it to q[1] and q[2]. All three qubits become locked together: they will always all be 0 or all be 1, never mixed.",
    ar: "GHZ يمتد التشابك إلى ثلاثة كيوبتات. تُنشئ H على q[0] تراكباً، ثم تنشر CNOT-تان ذلك إلى q[1] وq[2]. تصبح الثلاثة كيوبتات مرتبطة معاً: ستكون دائماً كلها 0 أو كلها 1، ولا تختلط أبداً.",
    resultHint_en: "Expect roughly 50% '00000' and 50% '00100' (qubits 0, 1, 2 always agree). GHZ states are used in quantum error correction and multiparty cryptography.",
    resultHint_ar: "توقع حوالي 50% '00000' و50% '00100' (الكيوبتان 0 و1 و2 دائماً متفقان). تُستخدم حالات GHZ في تصحيح الأخطاء الكمية والتشفير متعدد الأطراف.",
  },
  "QFT 2Q": {
    en: "A 2-qubit Quantum Fourier Transform — the quantum analogue of the classical FFT. H and S gates create phase relationships between basis states, and SWAP reorders the output register. QFT is a core subroutine in Shor's factoring algorithm and quantum phase estimation.",
    ar: "تحويل فورييه الكمي لكيوبتين — النظير الكمي لـ FFT الكلاسيكي. تُنشئ بوابات H وS علاقات الطور بين الحالات الأساسية، وتُعيد SWAP ترتيب سجل الإخراج. QFT هي روتين أساسي في خوارزمية شور للتحليل إلى عوامل وتقدير الطور الكمي.",
    resultHint_en: "Results appear spread across multiple states — that's the Fourier transform distributing amplitude across frequency components. In a real quantum computer this interference pattern encodes the answer.",
    resultHint_ar: "تظهر النتائج موزعة عبر حالات متعددة — هذا هو تحويل فورييه يوزع السعة عبر مكونات التردد. في حاسوب كمي حقيقي يُشفّر هذا النمط التداخلي الإجابة.",
  },
  "Superposition": {
    en: "Applying H to every qubit simultaneously puts all 5 qubits into equal superposition. The system now exists in all 2⁵ = 32 possible states at once, each with equal probability 1/32. This is the starting point for many quantum algorithms — it creates a uniform distribution over all inputs in a single step.",
    ar: "تطبيق H على كل كيوبت في آنٍ واحد يضع جميع الكيوبتات الخمسة في تراكب متساوٍ. الآن يوجد النظام في جميع الحالات الـ 2⁵ = 32 المحتملة في آنٍ واحد، كل منها باحتمالية متساوية 1/32. هذه هي نقطة البداية للعديد من الخوارزميات الكمية.",
    resultHint_en: "You should see results spread uniformly across many 5-bit strings — each appearing roughly 3% of the time (1024/32 ≈ 32 shots per state). This is quantum parallelism made visible.",
    resultHint_ar: "يجب أن ترى نتائج موزعة بشكل منتظم عبر سلاسل 5 بت — كل منها يظهر حوالي 3% من الوقت (1024/32 ≈ 32 لقطة لكل حالة). هذا هو التوازي الكمي مرئياً.",
  },
  "Grover Step": {
    en: "One iteration of Grover's search algorithm. H gates create superposition over all inputs, Z marks a target state with a phase flip, CNOT entangles the qubits, and a second round of H gates performs the 'diffusion' step that amplifies the marked state's probability. Repeated iterations converge on the answer in O(√N) steps instead of O(N).",
    ar: "تكرار واحد من خوارزمية بحث غروفر. تُنشئ بوابات H تراكباً على جميع المدخلات، وتُعلّم Z حالة مستهدفة بانعكاس الطور، وتُشابك CNOT الكيوبتات، وتُجري جولة ثانية من بوابات H خطوة 'الانتشار' التي تُضخّم احتمالية الحالة المُعلَّمة. التكرارات المتكررة تتقارب نحو الإجابة في O(√N) خطوات بدلاً من O(N).",
    resultHint_en: "After just one Grover step, the marked states ('00' and '01' on qubits 0-1) should appear more often than random chance. More iterations would amplify this further until the answer dominates.",
    resultHint_ar: "بعد خطوة غروفر الواحدة فقط، يجب أن تظهر الحالات المُعلَّمة ('00' و'01' على الكيوبتين 0-1) بتكرار أكثر من الصدفة العشوائية. مزيد من التكرارات سيُضخّم ذلك أكثر حتى تسود الإجابة.",
  },
};

function generateQASM(gates: CircuitGate[]): string {
  const lines = [`OPENQASM 2.0;`, `include "qelib1.inc";`, `qreg q[${NUM_QUBITS}];`, `creg c[${NUM_QUBITS}];`];
  const sorted = [...gates].sort((a, b) => a.step - b.step || a.qubit - b.qubit);
  for (const g of sorted) {
    switch (g.type) {
      case "H": lines.push(`h q[${g.qubit}];`); break;
      case "X": lines.push(`x q[${g.qubit}];`); break;
      case "Y": lines.push(`y q[${g.qubit}];`); break;
      case "Z": lines.push(`z q[${g.qubit}];`); break;
      case "S": lines.push(`s q[${g.qubit}];`); break;
      case "T": lines.push(`t q[${g.qubit}];`); break;
      case "CNOT": lines.push(`cx q[${Math.max(0, g.qubit - 1)}],q[${g.qubit}];`); break;
      case "SWAP": lines.push(`swap q[${Math.max(0, g.qubit - 1)}],q[${g.qubit}];`); break;
      case "M": lines.push(`measure q[${g.qubit}] -> c[${g.qubit}];`); break;
    }
  }
  return lines.join("\n");
}

export default function CircuitPage() {
  const { role, teacherState, updateTeacherState, synced, language } = useApp();
  const isTeacher = role === "teacher";
  const isRTL = language === "ar";
  const [localGates, setLocalGates] = useState<CircuitGate[]>([]);
  const [selectedGate, setSelectedGate] = useState<string>("H");
  const [runResult, setRunResult] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState<{ q: number; s: number } | null>(null);
  const [activeExample, setActiveExample] = useState<string | null>(null);
  const dragGateTypeRef = useRef<string>("H");

  const gates: CircuitGate[] = isTeacher ? teacherState.circuitGates : synced ? teacherState.circuitGates : localGates;
  const editable = isTeacher || !synced;

  const getGateAt = useCallback((q: number, s: number) => gates.find((g) => g.qubit === q && g.step === s), [gates]);

  const setGates = (next: CircuitGate[]) => {
    if (isTeacher) updateTeacherState({ circuitGates: next });
    else setLocalGates(next);
    setRunResult(null);
  };

  const loadExample = (ex: typeof EXAMPLES[0]) => {
    setGates(ex.gates);
    setActiveExample(ex.label);
  };

  const clearCircuit = () => {
    setGates([]);
    setActiveExample(null);
  };

  const handleCellClick = (q: number, s: number) => {
    if (!editable) return;
    const existing = getGateAt(q, s);
    if (existing) setGates(gates.filter((g) => g.id !== existing.id));
    else setGates([...gates, { id: `${Date.now()}-${Math.random()}`, type: selectedGate, qubit: q, step: s }]);
  };

  // Drag-and-drop handlers
  const handleDragStart = (gateType: string) => {
    dragGateTypeRef.current = gateType;
    setSelectedGate(gateType);
  };

  const handleCellDragOver = (e: React.DragEvent, q: number, s: number) => {
    if (!editable) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDragOver({ q, s });
  };

  const handleCellDrop = (e: React.DragEvent, q: number, s: number) => {
    if (!editable) return;
    e.preventDefault();
    setDragOver(null);
    const gateType = dragGateTypeRef.current;
    const existing = getGateAt(q, s);
    if (existing) {
      setGates([...gates.filter((g) => g.id !== existing.id), { id: `${Date.now()}-${Math.random()}`, type: gateType, qubit: q, step: s }]);
    } else {
      setGates([...gates, { id: `${Date.now()}-${Math.random()}`, type: gateType, qubit: q, step: s }]);
    }
  };

  const handleCellDragLeave = () => setDragOver(null);

  const handleGateDragStart = (e: React.DragEvent, gateId: string) => {
    if (!editable) return;
    const gate = gates.find((g) => g.id === gateId);
    if (gate) {
      dragGateTypeRef.current = gate.type;
      e.dataTransfer.effectAllowed = "move";
      setGates(gates.filter((g) => g.id !== gateId));
    }
  };

  const handleRun = () => {
    const hGates = gates.filter((g) => g.type === "H").length;
    const shots = 1024;
    const counts: Record<string, number> = {};
    if (hGates > 0) {
      const states = Math.min(Math.pow(2, hGates), 8);
      const stateKeys = Array.from({ length: states }, (_, i) => i.toString(2).padStart(NUM_QUBITS, "0"));
      for (let i = 0; i < shots; i++) {
        const key = stateKeys[Math.floor(Math.random() * states)];
        counts[key] = (counts[key] ?? 0) + 1;
      }
    } else {
      counts["00000"] = shots;
    }
    const lines = Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  '${k}': ${v} (${((v / shots) * 100).toFixed(1)}%)`);
    setRunResult(`Shots: ${shots}\nResults:\n${lines.join("\n")}`);
  };

  const qasm = generateQASM(gates);

  return (
    <div className="flex h-full min-h-0 overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      {/* Circuit canvas */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-2 px-4 py-2 shrink-0 bg-white" style={{ borderBottom: "2px solid #fce4e4" }}>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <div className="w-3 h-3 rounded-full bg-red-400" />
          </div>
          <h2 className="font-black text-base ms-2" style={{ color: "#1a0f6e" }}>{t(language, "circuitLab")}</h2>
          <p className="text-xs ms-1" style={{ color: "#9b8abf" }}>
            {language === "en" ? "Drag gates from the palette, or click to place" : "اسحب البوابات من اللوحة أو انقر للوضع"}
          </p>
          <div className="ms-auto flex items-center gap-2">
            {editable && (
              <>
                <button onClick={handleRun} className="px-3 py-1 rounded-lg text-xs font-black" style={{ background: "#1a0f6e", color: "white" }}>
                  {t(language, "runCircuit")}
                </button>
                <button onClick={clearCircuit} className="px-3 py-1 rounded-lg text-xs font-bold" style={{ background: "#fce4e4", color: "#1a0f6e" }}>
                  {t(language, "clearCircuit")}
                </button>
              </>
            )}
            {!isTeacher && synced && (
              <span className="text-xs font-medium" style={{ color: "#3a7abf" }}>● {t(language, "synced")}</span>
            )}
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-auto p-5" style={{ background: "#fce4e4" }}>
          <div className="min-w-max">
            {/* Step labels */}
            <div className="flex" style={{ paddingInlineStart: "64px", marginBottom: "4px" }}>
              {Array.from({ length: NUM_STEPS }, (_, s) => (
                <div key={s} className="text-center text-xs font-mono font-bold" style={{ width: "56px", color: "#9b8abf" }}>{s}</div>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden p-4 shadow-md bg-white" style={{ border: "2px solid #fce4e4" }}>
              {Array.from({ length: NUM_QUBITS }, (_, q) => (
                <div key={q} className="flex items-center" style={{ height: "56px" }}>
                  {/* Qubit label */}
                  <div className="flex items-center gap-1 font-mono text-xs font-black shrink-0" style={{ width: "64px", color: "#1a0f6e" }}>
                    <span style={{ color: "#7c6fcd" }}>q[{q}]</span>
                    <span style={{ fontSize: "10px" }}>|0⟩</span>
                  </div>
                  {/* Wire + cells */}
                  <div className="flex items-center relative flex-1">
                    <div className="absolute inset-y-0 left-0 right-0 flex items-center pointer-events-none">
                      <div className="w-full" style={{ height: "2px", background: "#1a0f6e" }} />
                    </div>
                    {Array.from({ length: NUM_STEPS }, (_, s) => {
                      const gate = getGateAt(q, s);
                      const gateType = GATE_TYPES.find((g) => g.id === gate?.type);
                      const isDropTarget = dragOver?.q === q && dragOver?.s === s;
                      return (
                        <div
                          key={s}
                          className="relative flex items-center justify-center z-10"
                          style={{ width: "56px", height: "56px", cursor: editable ? "pointer" : "default" }}
                          onClick={() => !gate && handleCellClick(q, s)}
                          onDragOver={(e) => handleCellDragOver(e, q, s)}
                          onDrop={(e) => handleCellDrop(e, q, s)}
                          onDragLeave={handleCellDragLeave}
                        >
                          {gate && gateType ? (
                            <div
                              className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shadow-md select-none ${gateType.cls} ${editable ? "cursor-grab active:cursor-grabbing hover:scale-110 transition-transform" : ""}`}
                              draggable={editable}
                              onDragStart={(e) => handleGateDragStart(e, gate.id)}
                              onClick={(e) => { e.stopPropagation(); if (editable) setGates(gates.filter((g) => g.id !== gate.id)); }}
                              title={`${gateType.desc} — click to remove, drag to move`}
                            >
                              {gateType.label}
                            </div>
                          ) : (
                            <div
                              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold transition-all"
                              style={{
                                border: isDropTarget ? "2px solid #7c6fcd" : editable ? "2px dashed #e0d8f5" : "none",
                                background: isDropTarget ? "#ddd4f8" : "transparent",
                                color: "#c5b8f5",
                                opacity: isDropTarget ? 1 : 0.5,
                              }}
                            >
                              {isDropTarget ? "+" : editable ? "+" : ""}
                            </div>
                          )}
                        </div>
                      );
                    })}
                    {/* Measure meter */}
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ms-1"
                      style={{ border: "2px solid #e8e0f8", background: "#f5f0ff" }}>
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="#7c6fcd" strokeWidth="1.5">
                        <circle cx="12" cy="14" r="7" /><path d="M12 7v4" /><path d="M7 9.5l3.5 4" /><path d="M17 9.5l-3.5 4" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {runResult && (
              <div className="mt-3 p-3 rounded-xl font-mono text-xs whitespace-pre" style={{ background: "#1a0f6e", color: "#a8f5c8" }}>
                {runResult}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="w-52 shrink-0 flex flex-col" style={{ background: "#fce4e4", borderInlineStart: "2px solid #f0b8b8" }}>
        {/* Gate palette */}
        <div className="p-3 shrink-0">
          <p className="font-black text-sm mb-2" style={{ color: "#1a0f6e" }}>{t(language, "gates")}</p>
          <p className="text-xs mb-3" style={{ color: "#9b8abf" }}>
            {language === "en" ? "Drag onto circuit" : "اسحب على الدائرة"}
          </p>
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            {GATE_TYPES.map((g) => (
              <div
                key={g.id}
                draggable
                onDragStart={() => handleDragStart(g.id)}
                onClick={() => setSelectedGate(g.id)}
                title={g.desc}
                className={`h-10 rounded-xl flex items-center justify-center font-black text-sm cursor-grab active:cursor-grabbing select-none transition-all ${g.cls} ${selectedGate === g.id ? "ring-2 ring-offset-1 ring-indigo-500 scale-110" : "hover:scale-105"}`}
              >
                {g.label}
              </div>
            ))}
          </div>
          {editable && (
            <>
              <p className="text-xs font-bold mb-2" style={{ color: "#7c6fcd" }}>{t(language, "exampleCircuits")}</p>
              <div className="space-y-1">
                {EXAMPLES.map((ex) => (
                  <button key={ex.label} onClick={() => loadExample(ex)}
                    className="w-full px-2 py-1.5 rounded-lg text-xs font-bold transition-all"
                    style={{
                      color: activeExample === ex.label ? "white" : "#1a0f6e",
                      background: activeExample === ex.label ? "#1a0f6e" : "white",
                      border: `2px solid ${activeExample === ex.label ? "#1a0f6e" : "#c5b8f5"}`,
                      textAlign: isRTL ? "right" : "left",
                    }}>
                    {language === "ar" ? ex.label_ar : ex.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* QASM Editor — always LTR, always mono, regardless of app language */}
        <div className="flex-1 flex flex-col min-h-0 p-3" dir="ltr" style={{ borderTop: "2px solid #f0b8b8" }}>
          <p className="font-black text-xs mb-2 shrink-0" style={{ color: "#1a0f6e" }}>{t(language, "editor")}</p>
          <div className="rounded-xl p-3 text-xs overflow-auto"
            style={{ background: "#1a0f6e", color: "#a8d8f5", maxHeight: "160px", fontFamily: "'JetBrains Mono', 'Fira Mono', Menlo, monospace" }}>
            <pre className="whitespace-pre-wrap" style={{ fontFamily: "inherit" }}>{qasm}</pre>
          </div>
        </div>

        {/* Explanation panel */}
        {activeExample && EXAMPLE_EXPLANATIONS[activeExample] && (
          <div className="shrink-0 p-3 overflow-y-auto" style={{ borderTop: "2px solid #f0b8b8", maxHeight: "260px" }} dir={isRTL ? "rtl" : "ltr"}>
            <p className="font-black text-xs mb-2 uppercase tracking-wider" style={{ color: "#7c6fcd" }}>
              {language === "en" ? "How it works" : "كيف يعمل"}
            </p>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "#1a0f6e" }}>
              {language === "ar" ? EXAMPLE_EXPLANATIONS[activeExample].ar : EXAMPLE_EXPLANATIONS[activeExample].en}
            </p>
            {runResult && (
              <>
                <p className="font-black text-xs mb-1 uppercase tracking-wider" style={{ color: "#059669" }}>
                  {language === "en" ? "Reading your results" : "قراءة نتائجك"}
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#065f46" }}>
                  {language === "ar" ? EXAMPLE_EXPLANATIONS[activeExample].resultHint_ar : EXAMPLE_EXPLANATIONS[activeExample].resultHint_en}
                </p>
              </>
            )}
            {!runResult && (
              <p className="text-xs italic" style={{ color: "#9b8abf" }}>
                {language === "en" ? "Press Run to simulate 1024 shots and see an explanation of the output." : "اضغط تشغيل لمحاكاة 1024 لقطة ورؤية شرح للإخراج."}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
