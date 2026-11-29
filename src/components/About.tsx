import { GraduationCap, Languages } from "lucide-react";
import type { UI } from "@/content";
import Section from "./Section";

export default function About({ t }: { t: UI }) {
  return (
    <Section id="about" title={`cat ${t.aboutTitle}`}>
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-sm leading-7 text-dim sm:text-base">
          {t.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="window space-y-5 p-5 text-sm">
          <div>
            <p className="flex items-center gap-2 text-amber">
              <GraduationCap size={16} /> {t.education}
            </p>
            <p className="mt-2 text-fg">{t.school}</p>
            <p className="text-dim">{t.degree}</p>
            <p className="text-dim">2023 – 2025</p>
          </div>
          <div>
            <p className="flex items-center gap-2 text-amber">
              <Languages size={16} /> {t.languages}
            </p>
            <p className="mt-2 text-fg">{t.langList}</p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
