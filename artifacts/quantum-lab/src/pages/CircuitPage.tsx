import { useState, useMemo } from "react";
import { useApp } from "@/context/AppContext";
import { CircuitGate } from "@/lib/websocket";
import { t } from "@/lib/i18n";
import QuantumCircuit, { GatePalette } from "@/components/QuantumCircuit";
import CodeEditor from "@/components/CodeEditor";
import { EXAMPLE_EXPLANATIONS } from "@/lib/example-explanations";
import { runProgram, gatesToCode, qubitsNeeded } from "@/lib/pycircuit";
import {
  EXAMPLE_CIRCUITS,
  RunResult,
  cloneGates,
  generateQASM,
  runCircuit,
} from "@/lib/quantum";

function Histogram({ result, language }: { result: RunResult; language: "en" | "ar" }) {
  const entries = Object.entries(result.counts).sort((a, b) => a[0].localeCompare(b[0]));
  const max = Math.max(...entries.map(([, v]) => v), 1);
  return (
    <div className="mt-3 p-4 rounded-2xl bg-white" style={{ border: "2px solid #c5b8f5" }} dir="ltr">
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
        <p className="font-black text-sm" style={{ color: "#1a0f6e" }}>
          {language === "ar" ? `النتائج (${result.shots} مرة قياس)` : `Results (${result.shots} measurements)`}
        </p>
        <p className="text-xs font-mono" style={{ color: "#7c6fcd" }}>
          {language === "ar" ? "البتات بالترتيب:" : "Bits in order:"}{" "}
          {result.qubits.map((q) => `q${q}`).join(" ")}
        </p>
      </div>
      <div className="space-y-1.5">
        {entries.map(([bits, count]) => (
          <div key={bits} className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold w-16 shrink-0" style={{ color: "#1a0f6e" }}>{bits}</span>
            <div className="flex-1 h-5 rounded-md overflow-hidden" style={{ background: "#f5f0ff" }}>
              <div
                className="h-full rounded-md"
                style={{ width: `${(count / max) * 100}%`, background: "#a89ae8", boxShadow: "inset -3px 0 0 0 #6b3abf" }}
              />
            </div>
            <span className="font-mono text-xs w-24 text-right shrink-0" style={{ color: "#1a0f6e" }}>
              {count} ({((count / result.shots) * 100).toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
      <p className="text-xs mt-3" style={{ color: "#7c6fcd" }}>
        {result.hasMeasure
          ? language === "ar"
            ? "تُظهر النتائج الكيوبتات التي وضعتَ عليها بوابة قياس (M)."
            : "Only qubits with a measure (M) gate are shown."
          : language === "ar"
            ? "لم تضع بوابات قياس، فقيست كل الكيوبتات المستخدمة في النهاية."
            : "No measure gates, so every qubit you used is measured at the end."}{" "}
        {language === "ar"
          ? "هذه محاكاة مثالية بلا ضجيج، فالأعداد تتغير قليلاً في كل مرة."
          : "This is a noise-free simulation, so counts wobble a little from run to run."}
      </p>
      {result.skippedIncomplete > 0 && (
        <p className="text-xs mt-1 font-bold" style={{ color: "#a0361d" }}>
          {language === "ar"
            ? `تم تجاهل ${result.skippedIncomplete} بوابة غير مكتملة (CNOT أو SWAP بلا كيوبت ثانٍ).`
            : `${result.skippedIncomplete} unfinished gate(s) ignored (a CNOT or SWAP with no second qubit).`}
        </p>
      )}
    </div>
  );
}

const CHEAT_SHEET = `qc = Circuit(3)        # a circuit with 3 qubits (max 5)
qc.h(0)  qc.x(0)  qc.y(0)  qc.z(0)  qc.s(0)  qc.t(0)   # one-qubit gates
qc.cx(0, 1)         # CNOT: control 0, target 1
qc.swap(0, 1)       # swap two qubits
qc.measure(0)       # measure one qubit    qc.measure_all()

for i in range(3):  # repeat: i = 0, 1, 2
    qc.h(i)         # (indent the repeated lines)

x = 2 + 3           # variables
if x > 4:           # choices (also elif / else)
    qc.x(0)
def spread(a, b):   # your own building block
    qc.h(a)
    qc.cx(a, b)
print("hello", x)   # shows text in the Output box`;

const STARTER_CODE = `# Make two qubits entangled
qc = Circuit(2)
qc.h(0)
qc.cx(0, 1)
`;

export default function CircuitPage() {
  const { role, teacherState, updateTeacherState, synced, language } = useApp();
  const isTeacher = role === "teacher";
  const isRTL = language === "ar";
  const [localGates, setLocalGates] = useState<CircuitGate[]>([]);
  const [selectedGate, setSelectedGate] = useState<string>("H");
  const [result, setResult] = useState<RunResult | null>(null);
  const [tab, setTab] = useState<"grid" | "code">("grid");
  const [activeExample, setActiveExample] = useState<string | null>(null);
  const [code, setCode] = useState(STARTER_CODE);
  const [codeError, setCodeError] = useState<{ line: number; en: string; ar: string } | null>(null);
  const [codeOutput, setCodeOutput] = useState<string[]>([]);
  const [codeNote, setCodeNote] = useState<string | null>(null);

  const gates: CircuitGate[] = isTeacher || synced ? teacherState.circuitGates : localGates;
  const editable = isTeacher || !synced;

  const setGates = (next: CircuitGate[]) => {
    if (isTeacher) updateTeacherState({ circuitGates: next });
    else setLocalGates(next);
    setResult(null);
  };

  const qasm = useMemo(() => generateQASM(gates), [gates]);

  const followingTeacher = !isTeacher && synced;
  const shownCode = followingTeacher ? gatesToCode(gates, qubitsNeeded(gates, 2)) : code;

  const runMyCode = () => {
    const r = runProgram(code);
    setCodeOutput(r.output);
    if (!r.ok) {
      setCodeError(r.error ?? null);
      setCodeNote(null);
      return;
    }
    setCodeError(null);
    setGates(r.gates);
    setResult(runCircuit(r.gates));
    setCodeNote(t(language, "codeAppliedGrid"));
  };

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      {/* Circuit canvas */}
      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 px-4 py-2 shrink-0 bg-white" style={{ borderBottom: "2px solid #fce4e4" }}>
          <h2 className="font-black text-base" style={{ color: "#1a0f6e" }}>{t(language, "circuitLab")}</h2>
          <p className="text-xs" style={{ color: "#7c6fcd" }}>
            {language === "en"
              ? "Pick a gate, then click a cell (or drag the gate on). Time runs left to right."
              : "اختر بوابة ثم انقر خلية (أو اسحب البوابة). يسير الزمن من اليسار إلى اليمين."}
          </p>
          <div className="ms-auto flex items-center gap-2">
            {editable && (
              <>
                <button
                  onClick={() => setResult(runCircuit(gates))}
                  className="px-3 py-1 rounded-lg text-xs font-black"
                  style={{ background: "#1a0f6e", color: "white" }}
                >
                  {t(language, "runCircuit")}
                </button>
                <button
                  onClick={() => { setGates([]); setActiveExample(null); }}
                  className="px-3 py-1 rounded-lg text-xs font-bold"
                  style={{ background: "#fce4e4", color: "#1a0f6e" }}
                >
                  {t(language, "clearCircuit")}
                </button>
              </>
            )}
            {!isTeacher && synced && (
              <>
                <button
                  onClick={() => setResult(runCircuit(gates))}
                  className="px-3 py-1 rounded-lg text-xs font-black"
                  style={{ background: "#1a0f6e", color: "white" }}
                >
                  {t(language, "runCircuit")}
                </button>
                <span className="text-xs font-medium" style={{ color: "#3a7abf" }}>● {t(language, "synced")}</span>
              </>
            )}
          </div>
        </div>

        <div className="flex gap-1.5 px-4 pt-3 shrink-0" role="tablist" style={{ background: "#fce4e4" }}>
          {(["grid", "code"] as const).map((k) => (
            <button
              key={k}
              role="tab"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className="px-4 py-1.5 rounded-t-xl text-xs font-black"
              style={{ background: tab === k ? "white" : "#f5d0d0", color: "#1a0f6e", border: "2px solid #f0b8b8", borderBottom: "none" }}
            >
              {t(language, k === "grid" ? "gridTab" : "codeTab")}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-auto p-4 pt-0" style={{ background: "#fce4e4" }}>
          {tab === "grid" ? (
            <div className="rounded-2xl rounded-ss-none p-4 bg-white" style={{ border: "2px solid #f0b8b8" }}>
              <QuantumCircuit gates={gates} onChange={editable ? setGates : undefined} selectedGate={selectedGate} />
            </div>
          ) : (
            <div className="rounded-2xl rounded-ss-none p-4 bg-white" style={{ border: "2px solid #f0b8b8" }}>
              <p className="text-xs mb-2" style={{ color: "#7c6fcd" }}>
                {followingTeacher ? t(language, "codeSynced") : t(language, "codeHelp")}
              </p>
              <CodeEditor
                value={shownCode}
                onChange={followingTeacher ? undefined : (v) => { setCode(v); setCodeNote(null); }}
                readOnly={followingTeacher}
                errorLine={codeError?.line ?? null}
                minRows={10}
                ariaLabel={t(language, "codeTab")}
              />
              {!followingTeacher && (
                <div className="flex flex-wrap gap-2 mt-3">
                  <button onClick={runMyCode} className="px-4 py-2 rounded-xl text-sm font-black" style={{ background: "#1a0f6e", color: "white" }}>
                    ▶ {t(language, "runCode")}
                  </button>
                  <button
                    onClick={() => { setCode(gatesToCode(gates, qubitsNeeded(gates, 2))); setCodeError(null); setCodeNote(null); }}
                    className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
                    {t(language, "gridToCode")}
                  </button>
                  <button onClick={() => { setCode(STARTER_CODE); setCodeError(null); setCodeNote(null); }}
                    className="px-4 py-2 rounded-xl text-sm font-bold" style={{ background: "#fce4e4", color: "#1a0f6e" }}>
                    {t(language, "starterCode")}
                  </button>
                </div>
              )}
              {codeError && (
                <p role="alert" className="mt-3 p-2.5 rounded-xl text-sm font-bold" style={{ background: "#fff0f4", border: "2px solid #c2305f", color: "#1a0f6e" }}>
                  {t(language, "codeLine")} {codeError.line}: {language === "ar" ? codeError.ar : codeError.en}
                </p>
              )}
              {codeNote && !codeError && (
                <p role="status" className="mt-3 text-xs font-bold" style={{ color: "#1f7a4a" }}>{codeNote}</p>
              )}
              {codeOutput.length > 0 && (
                <div className="mt-3" dir="ltr">
                  <p className="text-xs font-black mb-1" style={{ color: "#1a0f6e" }}>{t(language, "codeOutput")}</p>
                  <pre className="p-2.5 rounded-xl text-xs overflow-auto" style={{ background: "#f5f0ff", color: "#1a0f6e", maxHeight: 140 }}>{codeOutput.join("\n")}</pre>
                </div>
              )}
              <details className="mt-3 text-xs" style={{ color: "#3a2a6e" }} dir="ltr">
                <summary className="font-black cursor-pointer" style={{ color: "#6b3abf" }}>{t(language, "codeCheat")}</summary>
                <pre className="mt-2 p-2.5 rounded-xl overflow-auto" style={{ background: "#f5f0ff", fontFamily: "inherit" }}>{CHEAT_SHEET}</pre>
              </details>
            </div>
          )}
          {result && <Histogram result={result} language={language} />}
        </div>
      </div>

      {/* Side panel */}
      <div
        className="lg:w-60 shrink-0 flex flex-col overflow-y-auto"
        style={{ background: "#fce4e4", borderInlineStart: "2px solid #f0b8b8" }}
      >
        <div className="p-3 shrink-0">
          <p className="font-black text-sm mb-2" style={{ color: "#1a0f6e" }}>{t(language, "gates")}</p>
          <GatePalette selected={selectedGate} onSelect={setSelectedGate} />
          {editable && (
            <>
              <p className="text-xs font-bold mt-4 mb-2" style={{ color: "#6b3abf" }}>{t(language, "exampleCircuits")}</p>
              <div className="space-y-1">
                {EXAMPLE_CIRCUITS.map((ex) => (
                  <button
                    key={ex.id}
                    onClick={() => { setGates(cloneGates(ex.gates)); setActiveExample(ex.id); }}
                    className="w-full px-2 py-1.5 rounded-lg text-xs font-bold transition-all"
                    style={{
                      color: activeExample === ex.id ? "white" : "#1a0f6e",
                      background: activeExample === ex.id ? "#1a0f6e" : "white",
                      border: `2px solid ${activeExample === ex.id ? "#1a0f6e" : "#c5b8f5"}`,
                      textAlign: isRTL ? "right" : "left",
                    }}
                  >
                    {language === "ar" ? ex.label_ar : ex.label}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* QASM: always LTR and monospace, whatever the app language */}
        <div className="flex flex-col p-3" dir="ltr" style={{ borderTop: "2px solid #f0b8b8" }}>
          <p className="font-black text-xs mb-2 shrink-0" style={{ color: "#1a0f6e" }}>{t(language, "editor")}</p>
          <div
            className="rounded-xl p-3 text-xs overflow-auto"
            style={{ background: "#1a0f6e", color: "#a8d8f5", minHeight: 120, maxHeight: 260, fontFamily: "'JetBrains Mono', 'Fira Mono', Menlo, monospace" }}
          >
            <pre className="whitespace-pre-wrap" style={{ fontFamily: "inherit" }}>{qasm}</pre>
          </div>
        </div>

        {/* How an example works */}
        {activeExample && EXAMPLE_EXPLANATIONS[activeExample] && (
          <div className="p-3" dir={isRTL ? "rtl" : "ltr"} style={{ borderTop: "2px solid #f0b8b8" }}>
            <p className="font-black text-xs mb-1.5 uppercase tracking-wider" style={{ color: "#6b3abf" }}>
              {language === "ar" ? "كيف تعمل" : "How it works"}
            </p>
            <p className="text-xs leading-relaxed mb-2" style={{ color: "#1a0f6e" }}>
              {language === "ar" ? EXAMPLE_EXPLANATIONS[activeExample].ar : EXAMPLE_EXPLANATIONS[activeExample].en}
            </p>
            <p className="text-xs leading-relaxed" style={{ color: result ? "#065f46" : "#9b8abf", fontStyle: result ? "normal" : "italic" }}>
              {result
                ? language === "ar" ? EXAMPLE_EXPLANATIONS[activeExample].hint_ar : EXAMPLE_EXPLANATIONS[activeExample].hint_en
                : language === "ar" ? "اضغط تشغيل لترى النتائج وما يجب أن تتوقعه." : "Press Run to see the results and what to expect."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
