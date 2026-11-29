import { ExternalLink, Github, Smartphone, Globe } from "lucide-react";
import { projects, type Lang, type UI } from "@/content";
import Section from "./Section";

export default function Projects({ t, lang }: { t: UI; lang: Lang }) {
  return (
    <Section id="projects" title={t.projTitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => {
          const Icon = p.kind === "mobile" ? Smartphone : Globe;
          return (
            <article key={p.slug} className="window flex flex-col p-5 transition-colors hover:border-term/60">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-dim">drwxr-xr-x {p.slug}/</p>
                  <h3 className="mt-1 text-lg font-semibold text-fg">{p.name}</h3>
                  <p className="text-sm text-term">{p.tagline[lang]}</p>
                </div>
                <Icon size={18} className="mt-1 shrink-0 text-dim" aria-hidden />
              </div>
              <p className="mt-4 flex-1 text-sm leading-6 text-dim">{p.body[lang]}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <li key={s} className="chip">
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-4 text-sm">
                <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-fg hover:text-term">
                  <Github size={15} /> {t.source}
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-fg hover:text-term">
                    <ExternalLink size={15} /> {t.live}
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
