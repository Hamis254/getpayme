import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-5 pb-8 pt-14">
      {eyebrow && <p className="text-sm font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>}
      <h1 className="mt-3 text-4xl font-extrabold leading-tight text-ink md:text-5xl">{title}</h1>
      {children && <div className="mt-5 max-w-2xl text-lg text-muted">{children}</div>}
    </section>
  );
}
