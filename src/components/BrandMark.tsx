export function BrandMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="1" y="1" width="18" height="18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M1 19L19 1" stroke="currentColor" strokeWidth="1.25" />
      <path d="M7 19L19 7" stroke="currentColor" strokeWidth="1" opacity="0.65" />
      <path d="M13 19L19 13" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <rect x="1" y="1" width="6" height="6" fill="currentColor" />
    </svg>
  );
}
