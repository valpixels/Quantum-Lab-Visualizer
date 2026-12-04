import { useState } from "react";

type Axis = "Z" | "X";
const N = 1000;

/** Atoms pass a chain of magnets; after each one only the "+" beam continues. */
function run(chain: Axis[]) {
  let atoms: { axis: Axis; up: boolean }[] | null = null;
  return chain.map((axis) => {
    const input: ({ axis: Axis; up: boolean } | null)[] = atoms ?? Array(N).fill(null);
    const out = input.map((a) => ({ axis, up: a && a.axis === axis ? a.up : Math.random() < 0.5 }));
    atoms = out.filter((a) => a.up);
    return { axis, total: out.length, up: atoms.length };
  });
}

const CHAINS: Axis[][] = [["Z"], ["Z", "Z"], ["Z", "X"], ["Z", "X", "Z"]];

export default function SternGerlachSim({ language = "en" }: { language?: string }) {
  const en = language === "en";
  const [chain, setChain] = useState<Axis[]>(CHAINS[0]);
  const [result, setResult] = useState<ReturnType<typeof run> | null>(null);

  return (
    <div className="flex flex-col gap-3 text-sm" style={{ color: "#1a0f6e" }}>
      <h3 className="font-black text-lg">{en ? "Stern–Gerlach magnet chain" : "سلسلة مغانط شتيرن وغيرلاخ"}</h3>
      <p className="text-xs">{en ? `Choose a chain and fire ${N} atoms. Only the "+" beam of each magnet enters the next one.` : `اختر سلسلة وأطلق ${N} ذرة. تدخل المغناطيسَ التالي حزمةُ "+" وحدها.`}</p>
      <div className="flex flex-wrap gap-2" dir="ltr">
        {CHAINS.map((c) => (
          <button key={c.join("")} onClick={() => { setChain(c); setResult(null); }} className="px-3 py-1.5 rounded-xl text-xs font-bold"
            style={{ background: chain === c ? "#1a0f6e" : "#e0e7ff", color: chain === c ? "white" : "#1a0f6e" }}>
            {c.join(" → ")}
          </button>
        ))}
        <button onClick={() => setResult(run(chain))} className="px-4 py-1.5 rounded-xl text-xs font-black" style={{ background: "#a8f5c8" }}>
          {en ? "▶ Fire atoms" : "▶ أطلق الذرات"}
        </button>
      </div>
      {result?.map((r, i) => (
        <div key={i} className="p-3 rounded-xl" style={{ background: "#f5f0ff" }}>
          <p className="font-bold text-xs mb-1">{en ? `Magnet ${i + 1} (${r.axis}): ${r.total} atoms in` : `المغناطيس ${i + 1} (${r.axis}): دخلت ${r.total} ذرة`}</p>
          {[{ s: "+", n: r.up }, { s: "−", n: r.total - r.up }].map((b) => (
            <div key={b.s} className="flex items-center gap-2" dir="ltr">
              <span className="w-8 font-black">{r.axis}{b.s}</span>
              <div className="flex-1 h-3 rounded" style={{ background: "white" }}>
                <div className="h-3 rounded" style={{ width: `${(b.n / r.total) * 100}%`, background: "#6d28d9" }} />
              </div>
              <span className="w-10 text-right text-xs">{b.n}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
