export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--accent)" />
        <circle cx="10" cy="20" r="3.5" fill="var(--accent-fg)" />
        <circle cx="22" cy="20" r="3.5" fill="var(--accent-fg)" />
        <path d="M10 15.5 C 12 8, 20 8, 22 15.5" stroke="var(--accent-fg)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
      <span className="text-xl">Hopr</span>
    </span>
  );
}
