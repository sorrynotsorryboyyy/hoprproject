"use client";

import { useEffect, useState } from "react";

const MIN = Number(process.env.NEXT_PUBLIC_COUNTER_MIN ?? 20);

/** Shows "{n} servers already signed up" once the waitlist is big enough to be convincing. */
export function SignupCounter({ template, className = "" }: { template: string; className?: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/waitlist/count")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled && d && typeof d.count === "number") setCount(d.count);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  if (count === null || count < MIN) return null;

  const [before, after] = template.split("{n}");
  return (
    <p className={`flex items-center gap-2 text-sm font-semibold text-muted ${className}`}>
      <span aria-hidden="true">🐸</span>
      <span>
        {before}
        <span className="font-display text-base font-bold text-brand">{count.toLocaleString()}</span>
        {after}
      </span>
    </p>
  );
}
