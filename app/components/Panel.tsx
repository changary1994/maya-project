// A text box that blows in on the wind. `order` staggers boxes on the same page.
export function Panel({
  children,
  className = "",
  order = 0,
}: {
  children: React.ReactNode;
  className?: string;
  order?: number;
}) {
  return (
    <section
      style={{ "--wind-delay": `${order * 180}ms` } as React.CSSProperties}
      className={`wind-panel rounded-2xl border-2 border-black bg-black/45 p-6 shadow-xl backdrop-blur-sm md:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
