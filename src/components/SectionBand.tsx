export function SectionBand({
  children,
  surface = "paper",
  bordered = true,
  className = "",
  id,
}: {
  children: React.ReactNode;
  surface?: "paper" | "alabaster" | "panel";
  bordered?: boolean;
  className?: string;
  id?: string;
}) {
  const surfaceClass =
    surface === "alabaster"
      ? "bg-alabaster"
      : surface === "panel"
        ? "bg-panel"
        : "bg-paper";

  const borderClass = bordered ? "border-t border-border-subtle" : "";

  return (
    <section id={id} className={`${surfaceClass} ${borderClass} ${className}`}>
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14 sm:py-20">
        {children}
      </div>
    </section>
  );
}
