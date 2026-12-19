// Full-screen forest background: a misty, layered conifer forest in dark greens.
// The artwork lives in public/forest.svg.

export function TreeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#123222] bg-cover bg-bottom bg-no-repeat"
      style={{ backgroundImage: "url('/forest.svg')" }}
    />
  );
}
