import type { ExperimentId } from "@/lib/lesson-types";
import SternGerlachSim from "@/pages/sims/SternGerlachSim";
import DoubleSlitSim from "@/pages/sims/DoubleSlitSim";
import BellSim from "@/pages/sims/BellSim";
import BB84Sim from "@/pages/sims/BB84Sim";

const SIMS = { "stern-gerlach": SternGerlachSim, "double-slit": DoubleSlitSim, bell: BellSim, bb84: BB84Sim };

export default function LessonExperiment({ id, language }: { id: ExperimentId; language: string }) {
  const Sim = SIMS[id];
  return (
    <div className="mt-5 p-4 rounded-2xl bg-white" style={{ border: "2px solid #2f8a62" }}>
      <Sim key={id} language={language} embedded />
    </div>
  );
}
