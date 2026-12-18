export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <section
      className={`rounded-2xl border-2 border-black bg-black/45 p-6 shadow-xl backdrop-blur-sm md:p-8 ${className}`}
    >
      {children}
    </section>
  );
}
