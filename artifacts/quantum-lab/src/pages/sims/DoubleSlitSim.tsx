import { useRef, useEffect, useState, useCallback } from "react";

const CANVAS_W = 580;
const CANVAS_H = 300;
const BARRIER_X = 160;
const SCREEN_X = 520;
const CENTER_Y = CANVAS_H / 2;
const SLIT_HALF_GAP = 28;
const SLIT_HEIGHT = 22;

const randn = () => {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const sampleScreen = (detector: boolean): number => {
  if (detector) {
    const slitCenter = Math.random() < 0.5 ? -SLIT_HALF_GAP : SLIT_HALF_GAP;
    return CENTER_Y + slitCenter + randn() * 18;
  }
  for (let i = 0; i < 1000; i++) {
    const yn = (Math.random() - 0.5) * 2;
    const prob = Math.cos(3.5 * yn * Math.PI) ** 2;
    if (Math.random() < prob) return CENTER_Y + yn * (CANVAS_H * 0.47);
  }
  return CENTER_Y;
};

interface Dot {
  x: number;
  y: number;
  alpha: number;
}

interface Particle {
  progress: number;
  targetY: number;
  speed: number;
}

export default function DoubleSlitSim({ language = "en", embedded = false }: { language?: string; embedded?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const detectorRef = useRef(false);
  const runningRef = useRef(false);
  const spawnTimerRef = useRef(0);

  const [detector, setDetector] = useState(false);
  const [running, setRunning] = useState(false);
  const [count, setCount] = useState(0);
  const [speed, setSpeed] = useState(2);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.fillStyle = "#f5f0ff";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    const isDetector = detectorRef.current;

    ctx.fillStyle = "#1a0f6e";
    ctx.fillRect(BARRIER_X, 0, 10, CENTER_Y - SLIT_HALF_GAP - SLIT_HEIGHT / 2);
    ctx.fillRect(BARRIER_X, CENTER_Y - SLIT_HALF_GAP + SLIT_HEIGHT / 2, 10,
      SLIT_HALF_GAP * 2 - SLIT_HEIGHT);
    ctx.fillRect(BARRIER_X, CENTER_Y + SLIT_HALF_GAP + SLIT_HEIGHT / 2, 10,
      CANVAS_H - (CENTER_Y + SLIT_HALF_GAP + SLIT_HEIGHT / 2));

    ctx.fillStyle = "#3a2a6e";
    ctx.fillRect(SCREEN_X, 0, 8, CANVAS_H);

    ctx.fillStyle = "#c5b8f5";
    ctx.beginPath();
    ctx.arc(30, CENTER_Y, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#7c6fcd";
    ctx.font = "bold 10px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("e⁻", 30, CENTER_Y + 3.5);

    if (isDetector) {
      ctx.save();
      ctx.fillStyle = "#f59e0b";
      ctx.font = "bold 9px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("detector", BARRIER_X + 5, 14);
      ctx.restore();
    }

    for (const p of particlesRef.current) {
      const px = 40 + p.progress * (SCREEN_X - 40);
      const py = CENTER_Y + (p.progress > 0.45
        ? (p.targetY - CENTER_Y) * ((p.progress - 0.45) / 0.55)
        : 0);
      const alpha = Math.min(1, p.progress * 3) * (1 - p.progress * 0.5);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = isDetector ? "#f59e0b" : "#6d28d9";
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const d of dotsRef.current) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, d.alpha);
      ctx.fillStyle = isDetector ? "#f59e0b" : "#6d28d9";
      ctx.beginPath();
      ctx.arc(d.x, d.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = "#7c6fcd";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Source", 4, 20);
    ctx.fillText("Barrier", BARRIER_X - 2, CANVAS_H - 6);
    ctx.fillStyle = "#3a2a6e";
    ctx.fillText("Screen", SCREEN_X + 10, 16);
  }, []);

  useEffect(() => {
    detectorRef.current = detector;
  }, [detector]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    let lastT = 0;

    const loop = (t: number) => {
      const dt = t - lastT;
      lastT = t;

      if (runningRef.current) {
        spawnTimerRef.current += dt;
        const interval = 420 / speed;
        while (spawnTimerRef.current > interval) {
          spawnTimerRef.current -= interval;
          const targetY = sampleScreen(detectorRef.current);
          particlesRef.current.push({ progress: 0, targetY, speed: 0.006 + Math.random() * 0.004 });
        }
      }

      const dead: number[] = [];
      particlesRef.current.forEach((p, i) => {
        p.progress += p.speed * speed;
        if (p.progress >= 1) {
          dead.push(i);
          dotsRef.current.push({ x: SCREEN_X + 4, y: p.targetY, alpha: 0.1 });
          setCount((c) => c + 1);
        }
      });
      dead.reverse().forEach((i) => particlesRef.current.splice(i, 1));

      dotsRef.current.forEach((d) => {
        if (d.alpha < 0.85) d.alpha += 0.04;
      });

      draw();
      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw, speed]);

  const handleClear = () => {
    dotsRef.current = [];
    particlesRef.current = [];
    setCount(0);
  };

  const handleToggleDetector = () => {
    setDetector((d) => !d);
    handleClear();
  };

  const en = language === "en";

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-black text-lg mb-1" style={{ color: "#1a0f6e" }}>
          {en ? "Double-Slit Experiment" : "تجربة الشق المزدوج"}
        </h3>
        {!embedded && (
        <p className="text-xs leading-relaxed" style={{ color: "#7c6fcd" }}>
          {en
            ? "Fire electrons one at a time. Without a detector, single dots slowly build an interference pattern, as if each electron's amplitude passes through both slits. Turn on the detector and the stripes disappear."
            : "أطلق إلكترونات واحدة تلو الأخرى. بدون كاشف، تشكل نمط تشويش — كأن سعة كل إلكترون تمر عبر الشقين. شغّل الكاشف وسيختفي النمط."}
        </p>
        )}
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #c5b8f5" }}>
        <canvas ref={canvasRef} width={CANVAS_W} height={CANVAS_H} style={{ display: "block", width: "100%", height: "auto" }} />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setRunning((r) => !r)}
          className="px-4 py-2 rounded-xl text-sm font-black transition-all"
          style={{ background: running ? "#f5a8c0" : "#a8f5c8", color: "#1a0f6e" }}
        >
          {running ? (en ? "⏸ Pause" : "⏸ إيقاف") : (en ? "▶ Fire electrons" : "▶ إطلاق إلكترونات")}
        </button>

        <button
          onClick={handleToggleDetector}
          className="px-4 py-2 rounded-xl text-sm font-black transition-all"
          style={{ background: detector ? "#fde68a" : "#e0e7ff", color: "#1a0f6e", border: `2px solid ${detector ? "#f59e0b" : "#c5b8f5"}` }}
        >
          {detector ? (en ? "Detector ON" : "الكاشف: مفعّل") : (en ? "Detector OFF" : "الكاشف: معطّل")}
        </button>

        <button
          onClick={handleClear}
          className="px-4 py-2 rounded-xl text-sm font-bold"
          style={{ background: "#fce4e4", color: "#1a0f6e" }}
        >
          {en ? "Clear" : "مسح"}
        </button>

        <div className="flex items-center gap-2 ms-auto">
          <span className="text-xs font-bold" style={{ color: "#7c6fcd" }}>{en ? "Speed" : "السرعة"}</span>
          <input type="range" min={1} max={5} step={1} value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-20 accent-purple-400" />
        </div>

        <div className="px-3 py-1.5 rounded-xl text-xs font-black" style={{ background: "#f5f0ff", color: "#1a0f6e" }}>
          {count} {en ? "electrons" : "إلكترون"}
        </div>
      </div>

      {!embedded && (
      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl" style={{ background: "#e0e7ff", border: "2px solid #c5b8f5" }}>
          <p className="font-black mb-1" style={{ color: "#1a0f6e" }}>{en ? "No detector (interference)" : "بدون كاشف (تداخل)"}</p>
          <p style={{ color: "#3a2a6e" }}>{en ? "Electron acts as a wave — multiple fringes form." : "الإلكترون يتصرف كموجة — تتشكل خطوط تداخل متعددة."}</p>
        </div>
        <div className="p-3 rounded-xl" style={{ background: "#fef3c7", border: "2px solid #fde68a" }}>
          <p className="font-black mb-1" style={{ color: "#1a0f6e" }}>{en ? "Detector ON (particle)" : "الكاشف مفعّل (جسيم)"}</p>
          <p style={{ color: "#3a2a6e" }}>{en ? "Which-slit information destroys the interference: two humps." : "معرفة الشق ينهار الدالة الموجية — قمتان فقط."}</p>
        </div>
      </div>
      )}
    </div>
  );
}
