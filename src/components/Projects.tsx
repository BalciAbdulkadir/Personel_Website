import { ExternalLink, Github, Smartphone, Globe, Play } from "lucide-react";
import { projects, type Lang, type UI } from "@/content";
import Section from "./Section";

export default function Projects({ t, lang }: { t: UI; lang: Lang }) {
  const sorted = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  return (
    <Section id="projects" title={t.projTitle}>
      <div className="grid gap-5 md:grid-cols-2">
        {sorted.map((p) => {
          const Icon = p.kind === "mobile" ? Smartphone : Globe;
          return (
            <article
              key={p.slug}
              className={`window flex flex-col p-5 transition-colors hover:border-term/60 ${
                p.featured ? "border-term/50 md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs text-dim">drwxr-xr-x {p.slug}/</p>
                  <h3 className="mt-1 flex items-center gap-2 text-lg font-semibold text-fg">
                    {p.name}
                    {p.featured && (
                      <span className="rounded border border-term px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-term">
                        ● {t.shipped}
                      </span>
                    )}
                  </h3>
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
              <div className="mt-5 flex flex-wrap gap-4 text-sm">
                {p.playStore && (
                  <a href={p.playStore} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-term hover:text-fg">
                    <Play size={15} /> {t.playStore}
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-fg hover:text-term">
                    <Github size={15} /> {t.source}
                  </a>
                )}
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
