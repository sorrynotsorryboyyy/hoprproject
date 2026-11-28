import type { Dictionary } from "@/dictionaries/fr";

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
    </div>
  );
}

export function HowItWorks({ dict }: { dict: Dictionary }) {
  return (
    <section id="how" className="scroll-mt-20 border-t border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title={dict.how.title} subtitle={dict.how.subtitle} />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {dict.how.steps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-border bg-surface p-6">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-accent-soft font-mono text-sm font-semibold text-accent">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Themes({ dict }: { dict: Dictionary }) {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <SectionTitle title={dict.themes.title} subtitle={dict.themes.subtitle} />
        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {dict.themes.list.map((t) => (
            <li key={t} className="rounded-full border border-border bg-surface px-4 py-2 text-sm">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Features({ dict }: { dict: Dictionary }) {
  return (
    <section className="border-t border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title={dict.features.title} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dict.features.list.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border bg-surface p-6">
              <div className="h-1.5 w-8 rounded-full bg-accent" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing({ dict }: { dict: Dictionary }) {
  const p = dict.pricing;
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-border/60 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle title={p.title} subtitle={p.subtitle} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {p.plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 ${
                plan.highlight ? "border-accent bg-accent-soft/40" : "border-border bg-surface"
              }`}
            >
              <h3 className="font-semibold">{plan.name}</h3>
              <p className="text-sm text-muted">{plan.desc}</p>
              <p className="mt-4 text-3xl font-semibold">
                {plan.price}
                <span className="text-sm font-normal text-muted">{plan.period}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <span className="mt-6 rounded-full border border-border py-2 text-center text-xs text-muted">{p.soon}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-muted">{p.note}</p>
      </div>
    </section>
  );
}

export function Faq({ dict }: { dict: Dictionary }) {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border/60 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionTitle title={dict.faq.title} />
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
          {dict.faq.list.map((item) => (
            <details key={item.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {item.q}
                <span className="text-muted transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
