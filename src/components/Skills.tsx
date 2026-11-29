import { skills, type Lang, type UI } from "@/content";
import Section from "./Section";

export default function Skills({ t, lang }: { t: UI; lang: Lang }) {
  return (
    <Section id="skills" title={t.skillsTitle}>
      <div className="window divide-y divide-line">
        {skills.map((g) => (
          <div key={g.key} className="grid gap-2 p-4 sm:grid-cols-[180px_1fr] sm:gap-6 sm:p-5">
            <p className="text-sm text-amber">[{g.label[lang]}]</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-fg">
              {g.items.map((s) => (
                <li key={s}>
                  <span className="text-term">›</span> {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
