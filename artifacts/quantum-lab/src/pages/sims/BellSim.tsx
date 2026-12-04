import { useState, useRef, useEffect } from "react";

const W = 500;
const H = 260;
const PAD = { top: 24, right: 24, bottom: 44, left: 48 };
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;

const toCanvasX = (deg: number) => PAD.left + (deg / 90) * PLOT_W;
const toCanvasY = (e: number) => PAD.top + ((1 - e) / 2) * PLOT_H;

const quantumE = (deg: number) => -Math.cos((deg * Math.PI) / 180);
const classicalE = (deg: number) => -1 + deg / 90;

function drawChart(ctx: CanvasRenderingContext2D, angleDeg: number, results: { deg: number; e: number }[]) {
  ctx.clearRect(0, 0, W, H);

  ctx.fillStyle = "#f5f0ff";
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "#ddd4f8";
  ctx.lineWidth = 1;
  for (let e = -1; e <= 1; e += 0.5) {
    const y = toCanvasY(e);
    ctx.beginPath();
    ctx.moveTo(PAD.left, y);
    ctx.lineTo(PAD.left + PLOT_W, y);
    ctx.stroke();
    ctx.fillStyle = "#9b8abf";
    ctx.font = "10px monospace";
    ctx.textAlign = "right";
    ctx.fillText(e.toFixed(1), PAD.left - 5, y + 4);
  }
  for (let d = 0; d <= 90; d += 30) {
    const x = toCanvasX(d);
    ctx.beginPath();
    ctx.moveTo(x, PAD.top);
    ctx.lineTo(x, PAD.top + PLOT_H);
    ctx.stroke();
    ctx.fillStyle = "#9b8abf";
    ctx.font = "10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`${d}°`, x, H - 6);
  }

  ctx.strokeStyle = "#ccc";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(PAD.left, PAD.top);
  ctx.lineTo(PAD.left, PAD.top + PLOT_H);
  ctx.lineTo(PAD.left + PLOT_W, PAD.top + PLOT_H);
  ctx.stroke();

  ctx.strokeStyle = "#f87171";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.beginPath();
  for (let d = 0; d <= 90; d += 2) {
    const x = toCanvasX(d);
    const y = toCanvasY(classicalE(d));
    d === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.strokeStyle = "#6d28d9";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let d = 0; d <= 90; d += 1) {
    const x = toCanvasX(d);
    const y = toCanvasY(quantumE(d));
    d === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  }
  ctx.stroke();

  for (const r of results) {
    ctx.save();
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = "#a78bfa";
    ctx.beginPath();
    ctx.arc(toCanvasX(r.deg), toCanvasY(r.e), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const ax = toCanvasX(angleDeg);
  ctx.strokeStyle = "#1a0f6e";
  ctx.lineWidth = 1.5;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(ax, PAD.top);
  ctx.lineTo(ax, PAD.top + PLOT_H);
  ctx.stroke();
  ctx.setLineDash([]);

  const qy = toCanvasY(quantumE(angleDeg));
  ctx.fillStyle = "#6d28d9";
  ctx.beginPath();
  ctx.arc(ax, qy, 6, 0, Math.PI * 2);
  ctx.fill();

  const cy = toCanvasY(classicalE(angleDeg));
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(ax, cy, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#6d28d9";
  ctx.font = "bold 10px sans-serif";
  ctx.textAlign = "start";
  ctx.fillText("Quantum", PAD.left + 4, PAD.top + 14);
  ctx.fillStyle = "#ef4444";
  ctx.fillText("A hidden-answer model", PAD.left + 4, PAD.top + 28);
}

function simulateMeasurements(angleDeg: number, n: number): { deg: number; e: number }[] {
  const results: { deg: number; e: number }[] = [];
  for (let i = 0; i < n; i++) {
    const jitter = (Math.random() - 0.5) * 20;
    const a = Math.max(0, Math.min(90, angleDeg + jitter));
    const p_same = Math.sin((a * Math.PI) / 180 / 2) ** 2;
    let same = 0;
    let total = 20;
    for (let k = 0; k < total; k++) same += Math.random() < p_same ? 1 : 0;
    const e = (2 * same) / total - 1;
    results.push({ deg: a, e });
  }
  return results;
}

/** Average product of the two ±1 results for singlet pairs with detectors `deg` apart. */
function measureE(deg: number, n = 1000) {
  const pSame = Math.sin((deg * Math.PI) / 360) ** 2;
  let same = 0;
  for (let i = 0; i < n; i++) if (Math.random() < pSame) same++;
  return (2 * same) / n - 1;
}

/** CHSH: Alice uses 0° or 90°, Bob 45° or 135°. Fixed answers can never push |S| above 2. */
const runCHSH = () => Math.abs(measureE(45) - measureE(135) + measureE(45) + measureE(45));

export default function BellSim({ language = "en", embedded = false }: { language?: string; embedded?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [angle, setAngle] = useState(45);
  const [results, setResults] = useState<{ deg: number; e: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    drawChart(ctx, angle, results);
  }, [angle, results]);

  const [s, setS] = useState<number | null>(null);
  const qE = quantumE(angle);
  const cE = classicalE(angle);
  const violation = Math.abs(qE) > Math.abs(cE) + 0.01;
  const en = language === "en";

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-black text-lg mb-1" style={{ color: "#1a0f6e" }}>
          {en ? "Bell's Inequality Visualizer" : "مُصوِّر متراجحة بيل"}
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "#7c6fcd" }}>
          {en
            ? "Drag the angle slider. Compare the quantum correlation (purple) with one simple hidden-answer model (red dashed). Then run the CHSH test, whose limit holds for every such model."
            : "اسحب شريط الزاوية. قارن ارتباط الكم (البنفسجي) بنموذج بسيط للإجابات الخفية (الأحمر المنقط). ثم شغّل اختبار CHSH الذي يسري حدّه على كل نموذج من هذا النوع."}
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #c5b8f5" }}>
        <canvas ref={canvasRef} width={W} height={H} style={{ display: "block", width: "100%", height: "auto" }} />
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className="text-xs font-bold shrink-0" style={{ color: "#7c6fcd" }}>
            {en ? "Detector angle θ:" : "زاوية الكاشف θ:"}
          </span>
          <input
            type="range" min={0} max={90} step={1} value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            className="flex-1 accent-purple-500"
          />
          <span className="text-sm font-black w-10 shrink-0" style={{ color: "#1a0f6e" }}>{angle}°</span>
        </div>

        <button
          onClick={() => setResults((r) => [...r, ...simulateMeasurements(angle, 8)])}
          className="px-4 py-2 rounded-xl text-sm font-black shrink-0"
          style={{ background: "#c5b8f5", color: "#1a0f6e" }}
        >
          {en ? "Run experiments" : "تشغيل التجارب"}
        </button>

        {results.length > 0 && (
          <button
            onClick={() => setResults([])}
            className="px-3 py-2 rounded-xl text-sm font-bold shrink-0"
            style={{ background: "#fce4e4", color: "#1a0f6e" }}
          >
            {en ? "Clear" : "مسح"}
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl text-center" style={{ background: "#e0e7ff", border: "2px solid #c5b8f5" }}>
          <div className="text-xs font-bold mb-1" style={{ color: "#7c6fcd" }}>
            {en ? "Quantum E(θ)" : "E(θ) الكمي"}
          </div>
          <div className="text-xl font-black" style={{ color: "#6d28d9" }}>{qE.toFixed(3)}</div>
        </div>
        <div className="p-3 rounded-xl text-center" style={{ background: "#fee2e2", border: "2px solid #fca5a5" }}>
          <div className="text-xs font-bold mb-1" style={{ color: "#b91c1c" }}>
            {en ? "Hidden-answer model" : "نموذج الإجابات الخفية"}
          </div>
          <div className="text-xl font-black" style={{ color: "#ef4444" }}>{cE.toFixed(3)}</div>
        </div>
        <div className="p-3 rounded-xl text-center" style={{
          background: violation ? "#d1fae5" : "#f5f5f5",
          border: `2px solid ${violation ? "#6ee7b7" : "#e5e5e5"}`
        }}>
          <div className="text-xs font-bold mb-1" style={{ color: violation ? "#065f46" : "#9b8abf" }}>
            {en ? "Stronger than the model?" : "أقوى من النموذج؟"}
          </div>
          <div className="text-xl font-black" style={{ color: violation ? "#059669" : "#6b7280" }}>
            {violation ? (en ? "YES ✓" : "نعم ✓") : (en ? "No" : "لا")}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={() => setS(runCHSH())} className="px-4 py-2 rounded-xl text-sm font-black" style={{ background: "#a8f5c8", color: "#1a0f6e" }}>
          {en ? "▶ Run the CHSH test (4 × 1000 pairs)" : "▶ شغّل اختبار CHSH (4 × 1000 زوج)"}
        </button>
        {s !== null && (
          <span className="text-sm font-black" style={{ color: "#1a0f6e" }}>
            S = {s.toFixed(2)} · {en ? "limit for fixed answers: 2 · quantum prediction: 2.83" : "حد الإجابات المحددة مسبقاً: 2 · تنبؤ الكم: 2.83"}
          </span>
        )}
      </div>

      {!embedded && (
      <div className="p-3 rounded-xl text-xs leading-relaxed" style={{ background: "#fce4e4", color: "#3a2a6e" }}>
        {en
          ? `At θ = 45°, the quantum correlation is −cos(45°) ≈ −0.707, while this simple hidden-answer model gives −0.5. One model is not a proof: the CHSH limit of 2 is what rules out all local hidden answers.`
          : `عند θ = 45°، الارتباط الكمي هو −cos(45°) ≈ −0.707، بينما يعطي نموذج الإجابات الخفية البسيط هذا −0.5. نموذج واحد ليس برهاناً: حد CHSH البالغ 2 هو الذي يستبعد كل الإجابات الخفية المحلية.`}
      </div>
      )}
    </div>
  );
}
