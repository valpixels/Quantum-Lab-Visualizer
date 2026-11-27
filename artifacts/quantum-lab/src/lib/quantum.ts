import type { CircuitGate } from "@/lib/websocket";

export interface BlochTaskSpec {
  target?: { theta: number; phi: number };
  p0?: number;
  tolerance?: number;
}

export interface CircuitTaskSpec {
  numQubits: number;
  expect: Record<string, number>;
  requireGates: string[];
  tolerance?: number;
}

export interface ExampleCircuit {
  id: string;
  label: string;
  numQubits: number;
  numSteps: number;
  gates: CircuitGate[];
}

// Two-qubit Grover search with |11⟩ as the marked state.
export const EXAMPLE_CIRCUITS: ExampleCircuit[] = [
  {
    id: "grover",
    label: "Grover (finds 11)",
    numQubits: 2,
    numSteps: 11,
    gates: [
      { id: "grover-h0", type: "H", qubit: 0, step: 0 },
      { id: "grover-h1", type: "H", qubit: 1, step: 0 },
      { id: "oracle-h1-a", type: "H", qubit: 1, step: 1 },
      { id: "oracle-cnot", type: "CNOT", qubit: 0, target: 1, step: 2 },
      { id: "oracle-h1-b", type: "H", qubit: 1, step: 3 },
      { id: "diffusion-h0-a", type: "H", qubit: 0, step: 4 },
      { id: "diffusion-h1-a", type: "H", qubit: 1, step: 4 },
      { id: "diffusion-x0-a", type: "X", qubit: 0, step: 5 },
      { id: "diffusion-x1-a", type: "X", qubit: 1, step: 5 },
      { id: "diffusion-h1-a", type: "H", qubit: 1, step: 6 },
      { id: "diffusion-cnot", type: "CNOT", qubit: 0, target: 1, step: 7 },
      { id: "diffusion-h1-b", type: "H", qubit: 1, step: 8 },
      { id: "diffusion-x0-b", type: "X", qubit: 0, step: 9 },
      { id: "diffusion-x1-b", type: "X", qubit: 1, step: 9 },
      { id: "diffusion-h0-b", type: "H", qubit: 0, step: 10 },
      { id: "diffusion-h1-c", type: "H", qubit: 1, step: 10 },
    ],
  },
];

export interface CircuitTaskEvaluation {
  probabilities: Record<string, number>;
  requiredGatesComplete: boolean;
  distributionMatches: boolean;
  correct: boolean;
}

/** Simulate the small state-vector circuits used by lesson practice tasks. */
export function simulateCircuitProbabilities(
  gates: CircuitGate[],
  numQubits: number,
): Record<string, number> {
  if (!Number.isInteger(numQubits) || numQubits < 1 || numQubits > 5) {
    throw new Error("Practice circuits must use between one and five qubits.");
  }

  const stateSize = 2 ** numQubits;
  const real = new Float64Array(stateSize);
  const imaginary = new Float64Array(stateSize);
  real[0] = 1;
  const qubitMask = (qubit: number) => 1 << (numQubits - qubit - 1);

  for (const gate of [...gates].sort((a, b) => a.step - b.step || a.qubit - b.qubit)) {
    if (!Number.isInteger(gate.qubit) || gate.qubit < 0 || gate.qubit >= numQubits) {
      throw new Error("A gate is placed outside the circuit's qubit range.");
    }
    const mask = qubitMask(gate.qubit);

    if (gate.type === "H" || gate.type === "X" || gate.type === "Z" || gate.type === "S") {
      for (let index = 0; index < stateSize; index += 1) {
        if ((index & mask) !== 0) continue;
        const paired = index | mask;
        if (gate.type === "H") {
          const r0 = real[index];
          const i0 = imaginary[index];
          const r1 = real[paired];
          const i1 = imaginary[paired];
          real[index] = (r0 + r1) / Math.SQRT2;
          imaginary[index] = (i0 + i1) / Math.SQRT2;
          real[paired] = (r0 - r1) / Math.SQRT2;
          imaginary[paired] = (i0 - i1) / Math.SQRT2;
        } else if (gate.type === "X") {
          [real[index], real[paired]] = [real[paired], real[index]];
          [imaginary[index], imaginary[paired]] = [imaginary[paired], imaginary[index]];
        } else if (gate.type === "Z") {
          real[paired] *= -1;
          imaginary[paired] *= -1;
        } else {
          const priorReal = real[paired];
          real[paired] = -imaginary[paired];
          imaginary[paired] = priorReal;
        }
      }
      continue;
    }

    if (gate.type === "CNOT") {
      const target = gate.target;
      if (
        target === undefined
        || !Number.isInteger(target)
        || target < 0
        || target >= numQubits
        || target === gate.qubit
      ) {
        throw new Error("A CNOT gate needs a different, valid target qubit.");
      }
      const targetMask = qubitMask(target);
      for (let index = 0; index < stateSize; index += 1) {
        if ((index & mask) === 0 || (index & targetMask) !== 0) continue;
        const paired = index | targetMask;
        [real[index], real[paired]] = [real[paired], real[index]];
        [imaginary[index], imaginary[paired]] = [imaginary[paired], imaginary[index]];
      }
      continue;
    }

    throw new Error(`The ${gate.type} gate is not supported in lesson practice.`);
  }

  return Object.fromEntries(
    Array.from({ length: stateSize }, (_, index) => {
      const probability = real[index] ** 2 + imaginary[index] ** 2;
      return [index.toString(2).padStart(numQubits, "0"), probability < 1e-12 ? 0 : probability];
    }),
  );
}

export function evaluateCircuitTask(
  gates: CircuitGate[],
  spec: CircuitTaskSpec,
): CircuitTaskEvaluation {
  const probabilities = simulateCircuitProbabilities(gates, spec.numQubits);
  const counts = gates.reduce<Record<string, number>>((result, gate) => {
    result[gate.type] = (result[gate.type] ?? 0) + 1;
    return result;
  }, {});
  const requiredCounts = spec.requireGates.reduce<Record<string, number>>((result, type) => {
    result[type] = (result[type] ?? 0) + 1;
    return result;
  }, {});
  const requiredGatesComplete = Object.entries(requiredCounts).every(
    ([type, count]) => (counts[type] ?? 0) >= count,
  );
  const tolerance = spec.tolerance ?? 0.05;
  const expectedStates = new Set(Object.keys(spec.expect));
  const distributionMatches = Object.entries(spec.expect).every(
    ([state, expected]) => Math.abs((probabilities[state] ?? 0) - expected) <= tolerance,
  ) && Object.entries(probabilities).every(
    ([state, actual]) => expectedStates.has(state) || actual <= tolerance,
  );

  return {
    probabilities,
    requiredGatesComplete,
    distributionMatches,
    correct: requiredGatesComplete && distributionMatches,
  };
}
