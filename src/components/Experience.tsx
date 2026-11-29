import { jobs, type Lang, type UI } from "@/content";
import Section from "./Section";

const fmt = (ym: string, lang: Lang) => {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { month: "short", year: "numeric" });
};

// commit hash'i gibi görünen kısa, sabit bir kimlik
const hash = (s: string) => {
  let h = 0;
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(7, "0").slice(0, 7);
};

export default function Experience({ t, lang }: { t: UI; lang: Lang }) {
  return (
    <Section id="experience" title={t.expTitle}>
      <ol className="relative space-y-10 border-l border-line pl-6">
        {jobs.map((j, i) => (
          <li key={j.company} className="relative">
            <span
              className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 ${
                i === 0 ? "border-term bg-term" : "border-dim bg-bg"
              }`}
              aria-hidden
            />
            <p className="text-xs text-dim">
              <span className="text-amber">commit {hash(j.company)}</span>
              {i === 0 && <span className="ml-2 text-cyan">(HEAD -&gt; main)</span>}
            </p>
            <h3 className="mt-1 text-base font-semibold text-fg sm:text-lg">
              {j.role[lang]} <span className="text-term">@ {j.company}</span>
            </h3>
            <p className="text-xs text-dim">
              {fmt(j.from, lang)} – {j.to ? fmt(j.to, lang) : t.present}
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-dim">
              {j.bullets[lang].map((b) => (
                <li key={b} className="flex gap-2">
                  <span className="text-term">+</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
