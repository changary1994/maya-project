// A few faint wisps of air that drift across the screen when a page loads.
const streaks = [
  { top: "18%", width: "26vw", delay: 0, duration: 2200 },
  { top: "41%", width: "34vw", delay: 250, duration: 2600 },
  { top: "67%", width: "22vw", delay: 120, duration: 2400 },
  { top: "84%", width: "30vw", delay: 400, duration: 2800 },
];

export function WindGust() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {streaks.map((s, i) => (
        <span
          key={i}
          className="wind-streak"
          style={{
            top: s.top,
            width: s.width,
            animationDelay: `${s.delay}ms`,
            animationDuration: `${s.duration}ms`,
          }}
        />
      ))}
    </div>
  );
}
