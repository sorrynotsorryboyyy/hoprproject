import type { Dictionary } from "@/dictionaries/fr";

export function Hero({ dict }: { dict: Dictionary }) {
  const h = dict.hero;
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-24">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          {h.badge}
        </span>
        <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          {h.title} <span className="text-accent">{h.titleAccent}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{h.subtitle}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#waitlist" className="rounded-full bg-accent px-6 py-3 font-medium text-accent-fg transition hover:opacity-90">
            {h.primary}
          </a>
          <a href="#how" className="rounded-full border border-border px-6 py-3 font-medium transition hover:bg-surface-2">
            {h.secondary}
          </a>
        </div>
      </div>

      {/* Mock-up of the discovery message the bot will post */}
      <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.4)]" aria-hidden="true">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-accent text-sm font-bold text-accent-fg">H</div>
          <div>
            <div className="text-sm font-semibold">
              Hopr <span className="ml-1 rounded bg-accent-soft px-1.5 py-0.5 text-[10px] font-medium text-accent">BOT</span>
            </div>
            <div className="text-xs text-muted">{h.preview.channel}</div>
          </div>
        </div>
        <div className="mt-4 border-l-4 border-accent pl-4">
          <div className="font-semibold">{h.preview.header}</div>
          <ul className="mt-3 space-y-3">
            {h.preview.servers.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-3 rounded-xl bg-surface-2 p-3">
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium">{s.name}</div>
                  <div className="truncate text-xs text-muted">{s.desc}</div>
                  <div className="mt-1 text-[11px] text-muted">{s.members}</div>
                </div>
                <span className="shrink-0 rounded-md bg-accent px-3 py-1.5 text-xs font-medium text-accent-fg">{h.preview.join}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 text-[11px] text-muted">{h.preview.footer}</div>
        </div>
      </div>
    </section>
  );
}
