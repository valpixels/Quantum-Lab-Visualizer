import { useState, useCallback } from "react";

type Basis = "Z" | "X";
type Bit = 0 | 1;

interface Qubit {
  aliceBit: Bit;
  aliceBasis: Basis;
  eveBasis?: Basis;
  eveBit?: Bit;
  bobBasis: Basis;
  bobBit?: Bit;
  basesMatch: boolean;
  errorByEve: boolean;
}

const randBit = (): Bit => (Math.random() < 0.5 ? 0 : 1);
const randBasis = (): Basis => (Math.random() < 0.5 ? "Z" : "X");

const measureInBasis = (bit: Bit, sentBasis: Basis, measBasis: Basis): Bit => {
  if (sentBasis === measBasis) return bit;
  return randBit();
};

const SYMBOL: Record<string, string> = {
  "Z0": "|0⟩",
  "Z1": "|1⟩",
  "X0": "|+⟩",
  "X1": "|−⟩",
};

const genQubits = (n: number, eavesdrop: boolean): Qubit[] => {
  return Array.from({ length: n }, () => {
    const aliceBit = randBit();
    const aliceBasis = randBasis();
    const bobBasis = randBasis();
    const basesMatch = aliceBasis === bobBasis;

    let eveBasis: Basis | undefined;
    let eveBit: Bit | undefined;
    let transmittedBit = aliceBit;
    let transmittedBasis = aliceBasis;

    if (eavesdrop) {
      eveBasis = randBasis();
      eveBit = measureInBasis(aliceBit, aliceBasis, eveBasis);
      transmittedBit = eveBit;
      transmittedBasis = eveBasis;
    }

    const bobBit = measureInBasis(transmittedBit, transmittedBasis, bobBasis);
    const errorByEve = eavesdrop && basesMatch && bobBit !== aliceBit;

    return { aliceBit, aliceBasis, eveBasis, eveBit, bobBasis, bobBit, basesMatch, errorByEve };
  });
};

type Step = "setup" | "sent" | "measured" | "sifted" | "checked";

const STEPS: Step[] = ["setup", "sent", "measured", "sifted", "checked"];

export default function BB84Sim({ language = "en" }: { language?: string }) {
  const [eavesdrop, setEavesdrop] = useState(false);
  const [step, setStep] = useState<Step>("setup");
  const [qubits, setQubits] = useState<Qubit[]>([]);
  const [n, setN] = useState(16);
  const en = language === "en";

  const start = useCallback(() => {
    setQubits(genQubits(n, eavesdrop));
    setStep("sent");
  }, [n, eavesdrop]);

  const advance = () => {
    const idx = STEPS.indexOf(step);
    if (idx < STEPS.length - 1) setStep(STEPS[idx + 1]);
  };

  const reset = () => {
    setStep("setup");
    setQubits([]);
  };

  const siftedQubits = qubits.filter((q) => q.basesMatch);
  const aliceKey = siftedQubits.map((q) => q.aliceBit).join("");
  const bobKey = siftedQubits.map((q) => q.bobBit!).join("");
  const errors = siftedQubits.filter((q) => q.errorByEve).length;
  const errorRate = siftedQubits.length > 0 ? ((errors / siftedQubits.length) * 100).toFixed(0) : "0";

  const showSent = step !== "setup";
  const showBobBasis = step === "measured" || step === "sifted" || step === "checked";
  const showSifting = step === "sifted" || step === "checked";
  const showCheck = step === "checked";

  const stepLabels: Record<Step, string> = {
    setup: en ? "Ready" : "جاهز",
    sent: en ? "Alice sent qubits" : "أليس أرسلت الكيوبتات",
    measured: en ? "Bob measured" : "بوب قاس",
    sifted: en ? "Bases compared (sifting)" : "مقارنة الأسس (التصفية)",
    checked: en ? "Eavesdrop check" : "فحص التنصت",
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-black text-lg mb-1" style={{ color: "#1a0f6e" }}>
          {en ? "BB84 Quantum Key Exchange" : "تبادل المفاتيح الكمية BB84"}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "#7c6fcd" }}>
          {en
            ? "Step through the BB84 protocol. Alice sends qubits; Bob measures; they compare bases and keep matching ones. Toggle Eve to see how eavesdropping introduces detectable errors."
            : "تابع بروتوكول BB84 خطوة بخطوة. أليس ترسل كيوبتات؛ بوب يقيس؛ يقارنون الأسس ويحتفظون بالمتطابقة. شغّل إيف لترى كيف يُدخل التنصت أخطاء قابلة للاكتشاف."}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => { setEavesdrop((e) => !e); reset(); }}
          className="px-4 py-2 rounded-xl text-sm font-black transition-all"
          style={{ background: eavesdrop ? "#fde68a" : "#e0e7ff", color: "#1a0f6e", border: `2px solid ${eavesdrop ? "#f59e0b" : "#c5b8f5"}` }}
        >
          {eavesdrop ? (en ? "Eve ON (eavesdropping)" : "إيف: تتنصت") : (en ? "Eve OFF" : "إيف: معطّلة")}
        </button>

        <select value={n} onChange={(e) => { setN(Number(e.target.value)); reset(); }} className="px-2 py-2 rounded-xl text-sm font-bold" style={{ background: "#e0e7ff", color: "#1a0f6e" }}>
          {[16, 100, 1000].map((v) => <option key={v} value={v}>{v} {en ? "qubits" : "كيوبت"}</option>)}
        </select>

        {step === "setup" ? (
          <button onClick={start} className="px-4 py-2 rounded-xl text-sm font-black" style={{ background: "#a8f5c8", color: "#1a0f6e" }}>
            {en ? "▶ Start Protocol" : "▶ بدء البروتوكول"}
          </button>
        ) : step !== "checked" ? (
          <button onClick={advance} className="px-4 py-2 rounded-xl text-sm font-black" style={{ background: "#c5b8f5", color: "#1a0f6e" }}>
            {en ? "Next step →" : "→ الخطوة التالية"}
          </button>
        ) : (
          <button onClick={reset} className="px-4 py-2 rounded-xl text-sm font-black" style={{ background: "#fce4e4", color: "#1a0f6e" }}>
            {en ? "↺ Run again" : "↺ تشغيل مجدداً"}
          </button>
        )}

        <div className="px-3 py-1.5 rounded-full text-xs font-black ms-auto" style={{ background: "#f5f0ff", color: "#1a0f6e" }}>
          {stepLabels[step]}
        </div>
      </div>

      {step !== "setup" && qubits.length > 0 && (
        <div className="overflow-x-auto rounded-2xl" style={{ border: "2px solid #c5b8f5" }}>
          <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#1a0f6e", color: "white" }}>
                <th className="px-2 py-2 text-center">#</th>
                <th className="px-2 py-2 text-center">{en ? "Alice bit" : "بت أليس"}</th>
                <th className="px-2 py-2 text-center">{en ? "Alice basis" : "أساس أليس"}</th>
                <th className="px-2 py-2 text-center">{en ? "State sent" : "الحالة المرسلة"}</th>
                {eavesdrop && showBobBasis && <th className="px-2 py-2 text-center" style={{ background: "#92400e" }}>{en ? "Eve basis" : "أساس إيف"}</th>}
                {eavesdrop && showBobBasis && <th className="px-2 py-2 text-center" style={{ background: "#92400e" }}>{en ? "Eve reads" : "إيف تقرأ"}</th>}
                {showBobBasis && <th className="px-2 py-2 text-center">{en ? "Bob basis" : "أساس بوب"}</th>}
                {showBobBasis && <th className="px-2 py-2 text-center">{en ? "Bob reads" : "بوب يقرأ"}</th>}
                {showSifting && <th className="px-2 py-2 text-center">{en ? "Keep?" : "احتفظ؟"}</th>}
                {showCheck && <th className="px-2 py-2 text-center">{en ? "Error?" : "خطأ؟"}</th>}
              </tr>
            </thead>
            <tbody>
              {qubits.slice(0, 16).map((q, i) => {
                const dim = showSifting && !q.basesMatch;
                const errorRow = showCheck && q.basesMatch && q.errorByEve;
                let rowBg = i % 2 === 0 ? "white" : "#faf5ff";
                if (errorRow) rowBg = "#fee2e2";
                return (
                  <tr key={i} style={{ background: rowBg, opacity: dim ? 0.35 : 1 }}>
                    <td className="px-2 py-1.5 text-center font-bold" style={{ color: "#7c6fcd" }}>{i + 1}</td>
                    <td className="px-2 py-1.5 text-center font-black" style={{ color: "#1a0f6e" }}>{q.aliceBit}</td>
                    <td className="px-2 py-1.5 text-center font-black text-base">{q.aliceBasis}</td>
                    <td className="px-2 py-1.5 text-center text-base">{SYMBOL[`${q.aliceBasis}${q.aliceBit}`]}</td>
                    {eavesdrop && showBobBasis && (
                      <td className="px-2 py-1.5 text-center font-black text-base" style={{ background: "#fef3c7" }}>{q.eveBasis}</td>
                    )}
                    {eavesdrop && showBobBasis && (
                      <td className="px-2 py-1.5 text-center font-black" style={{ background: "#fef3c7", color: "#92400e" }}>{q.eveBit}</td>
                    )}
                    {showBobBasis && (
                      <td className="px-2 py-1.5 text-center font-black text-base"
                        style={{ color: q.aliceBasis === q.bobBasis ? "#059669" : "#9ca3af" }}>
                        {q.bobBasis}
                      </td>
                    )}
                    {showBobBasis && (
                      <td className="px-2 py-1.5 text-center font-black" style={{ color: "#1a0f6e" }}>{q.bobBit}</td>
                    )}
                    {showSifting && (
                      <td className="px-2 py-1.5 text-center font-black">
                        {q.basesMatch ? <span style={{ color: "#059669" }}>✓</span> : <span style={{ color: "#d1d5db" }}>✗</span>}
                      </td>
                    )}
                    {showCheck && (
                      <td className="px-2 py-1.5 text-center font-black">
                        {q.basesMatch
                          ? (q.errorByEve ? <span style={{ color: "#dc2626" }}>⚠ ERR</span> : <span style={{ color: "#059669" }}>OK</span>)
                          : <span style={{ color: "#d1d5db" }}>—</span>}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {qubits.length > 16 && (
        <p className="text-xs" style={{ color: "#7c6fcd" }}>{en ? "The table shows the first 16 rounds; the totals use all of them." : "يعرض الجدول أول 16 جولة؛ وتشمل المجاميع كل الجولات."}</p>
      )}

      {showCheck && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3 rounded-xl" style={{ background: "#e0e7ff", border: "2px solid #c5b8f5" }}>
            <p className="text-xs font-bold mb-1" style={{ color: "#7c6fcd" }}>
              {en ? "Alice's sifted key" : "مفتاح أليس المصفّى"}
            </p>
            <p className="font-black text-sm font-mono tracking-widest break-all" style={{ color: "#1a0f6e" }}>
              {aliceKey.slice(0, 40) || "—"}{aliceKey.length > 40 && "…"}
            </p>
          </div>
          <div className="p-3 rounded-xl" style={{ background: "#e0e7ff", border: "2px solid #c5b8f5" }}>
            <p className="text-xs font-bold mb-1" style={{ color: "#7c6fcd" }}>
              {en ? "Bob's sifted key" : "مفتاح بوب المصفّى"}
            </p>
            <p className="font-black text-sm font-mono tracking-widest break-all" style={{ color: errors > 0 ? "#dc2626" : "#059669" }}>
              {bobKey.slice(0, 40) || "—"}{bobKey.length > 40 && "…"}
            </p>
          </div>
          <div className="p-3 rounded-xl" style={{
            background: errors > 0 ? "#fee2e2" : "#d1fae5",
            border: `2px solid ${errors > 0 ? "#fca5a5" : "#6ee7b7"}`
          }}>
            <p className="text-xs font-bold mb-1" style={{ color: errors > 0 ? "#991b1b" : "#065f46" }}>
              {en ? "Error rate in sifted bits" : "معدل الخطأ في البتات المصفّاة"}
            </p>
            <p className="font-black text-xl" style={{ color: errors > 0 ? "#dc2626" : "#059669" }}>
              {errorRate}%
              {eavesdrop && errors === 0 && <span className="text-xs ms-2">{en ? "Eve slipped through this small sample" : "أفلتت إيف في هذه العينة الصغيرة"}</span>}
              {errors > 0 && <span className="text-xs ms-2">{en ? "→ Eve detected!" : "→ تم اكتشاف إيف!"}</span>}
            </p>
          </div>
        </div>
      )}

      {step === "setup" && (
        <div className="p-4 rounded-2xl text-center" style={{ background: "#f5f0ff", border: "2px dashed #c5b8f5" }}>
          <p className="text-sm font-bold" style={{ color: "#7c6fcd" }}>
            {en
              ? "Press Start to begin the key exchange. Toggle Eve to see how eavesdropping is detected."
              : "اضغط 'بدء' لبدء تبادل المفاتيح. شغّل إيف لترى كيف يتم اكتشاف التنصت."}
          </p>
        </div>
      )}
    </div>
  );
}
