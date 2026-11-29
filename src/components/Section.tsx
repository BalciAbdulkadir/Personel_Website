import type { ReactNode } from "react";

export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="prompt mb-8 text-lg font-semibold text-fg md:text-xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
