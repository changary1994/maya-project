// Full-screen forest scene: dark green with black-outlined trees.
// Trees are laid out deterministically so server and client render the same SVG.

type Tree = { x: number; base: number; h: number; kind: "pine" | "round" };

function pinePath(x: number, base: number, h: number) {
  const trunkW = h * 0.07;
  const trunkH = h * 0.14;
  let d = `M ${x - trunkW / 2} ${base} L ${x - trunkW / 2} ${base - trunkH} L ${x + trunkW / 2} ${base - trunkH} L ${x + trunkW / 2} ${base} Z `;
  for (let i = 0; i < 3; i++) {
    const top = base - h + i * h * 0.22;
    const bottom = top + h * 0.42;
    const hw = h * (0.16 + i * 0.07);
    d += `M ${x} ${top} L ${x + hw} ${bottom} L ${x - hw} ${bottom} Z `;
  }
  return d;
}

function RoundTree({ x, base, h }: { x: number; base: number; h: number }) {
  const r = h * 0.22;
  const trunkW = h * 0.08;
  return (
    <g>
      <path
        d={`M ${x - trunkW / 2} ${base} L ${x - trunkW / 2} ${base - h * 0.45} L ${x + trunkW / 2} ${base - h * 0.45} L ${x + trunkW / 2} ${base} Z`}
      />
      <circle cx={x - r * 0.75} cy={base - h * 0.55} r={r} />
      <circle cx={x + r * 0.75} cy={base - h * 0.55} r={r} />
      <circle cx={x} cy={base - h * 0.78} r={r * 1.05} />
    </g>
  );
}

function row(count: number, width: number, base: number, minH: number, maxH: number, offset: number): Tree[] {
  const trees: Tree[] = [];
  const step = width / count;
  for (let i = 0; i < count; i++) {
    const wobble = ((i * 37 + offset * 13) % 11) / 10; // 0..1, deterministic
    trees.push({
      x: i * step + step / 2 + (wobble - 0.5) * step * 0.5,
      base: base + (wobble - 0.5) * 20,
      h: minH + (maxH - minH) * (((i * 53 + offset * 7) % 9) / 8),
      kind: (i + offset) % 3 === 0 ? "round" : "pine",
    });
  }
  return trees;
}

const W = 1600;
const H = 900;
const layers = [
  { trees: row(16, W, 560, 140, 220, 1), fill: "#1c5a37", stroke: 2.5, opacity: 0.55 },
  { trees: row(11, W, 740, 230, 340, 2), fill: "#174b2e", stroke: 3, opacity: 0.8 },
  { trees: row(7, W, 940, 360, 520, 3), fill: "#113a23", stroke: 4, opacity: 1 },
];

export function TreeBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-[#1f5f3a]">
      <svg
        className="h-full w-full"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {layers.map((layer, li) => (
          <g
            key={li}
            fill={layer.fill}
            stroke="#000"
            strokeWidth={layer.stroke}
            strokeLinejoin="round"
            opacity={layer.opacity}
          >
            {layer.trees.map((t, i) =>
              t.kind === "pine" ? (
                <path key={i} d={pinePath(t.x, t.base, t.h)} />
              ) : (
                <RoundTree key={i} x={t.x} base={t.base} h={t.h} />
              ),
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
