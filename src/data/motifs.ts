export type Motif = {
  id: string;
  title: string;
  meta: string;
  kind: "synthetic" | "photo";
  src: string;
};

const generated: Array<{ file: string; seed: number; psi: number }> = [
  { file: "seed-0003.png", seed: 3, psi: 0.7 },
  { file: "seed-0011.png", seed: 11, psi: 0.7 },
  { file: "seed-0042.png", seed: 42, psi: 0.7 },
  { file: "seed-0042-psi-0.30.png", seed: 42, psi: 0.3 },
  { file: "seed-0042-psi-0.50.png", seed: 42, psi: 0.5 },
  { file: "seed-0042-psi-0.85.png", seed: 42, psi: 0.85 },
  { file: "seed-0042-psi-1.00.png", seed: 42, psi: 1 },
  { file: "seed-0077.png", seed: 77, psi: 0.7 },
  { file: "seed-0123.png", seed: 123, psi: 0.7 },
  { file: "seed-0777.png", seed: 777, psi: 0.7 },
];

const pad = (value: number) => String(value).padStart(4, "0");

export const motifs: Motif[] = [
  ...generated.map((item) => ({
    id: item.file,
    title: `Seed ${pad(item.seed)}`,
    meta: `psi ${item.psi.toFixed(2)}`,
    kind: "synthetic" as const,
    src: `/motif/gen/${item.file}`,
  })),
  ...Array.from({ length: 8 }, (_, i) => ({
    id: `real-0${i + 1}`,
    title: `Archive ${String(i + 1).padStart(2, "0")}`,
    meta: "Dataset photo",
    kind: "photo" as const,
    src: `/motif/real/real-0${i + 1}.jpg`,
  })),
];
