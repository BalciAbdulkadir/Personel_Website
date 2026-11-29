import { useEffect, useState } from "react";
import { ArrowDown, Mail } from "lucide-react";
import { profile, type UI } from "@/content";

const CMD = "whoami";

export default function Hero({ t }: { t: UI }) {
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [typed, setTyped] = useState(reduce ? CMD.length : 0);

  useEffect(() => {
    if (typed >= CMD.length) return;
    const id = setTimeout(() => setTyped((n) => n + 1), 110);
    return () => clearTimeout(id);
  }, [typed]);

  const done = typed >= CMD.length;

  return (
    <section id="top" className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 md:pt-20">
      <div className="window overflow-hidden">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-rose/80" />
          <span className="h-3 w-3 rounded-full bg-amber/80" />
          <span className="h-3 w-3 rounded-full bg-term/80" />
          <span className="ml-3 truncate text-xs text-dim">{profile.handle}@portfolio: ~</span>
        </div>

        <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-sm text-dim">
              <span className="text-term">$</span> {CMD.slice(0, typed)}
              {!done && <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-term" />}
            </p>

            <div className={`transition-opacity duration-500 ${done ? "opacity-100" : "opacity-0"}`}>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-fg sm:text-5xl md:text-6xl">
                {profile.name}
              </h1>
              <p className="mt-3 text-base text-term sm:text-lg">{t.role}</p>
              <p className="mt-6 max-w-2xl text-sm leading-7 text-dim sm:text-base">{t.intro}</p>

              <dl className="mt-6 grid max-w-xl grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
                {t.facts.map(([k, v]) => (
                  <div key={k}>
                    <dt className="inline text-amber">{k}:</dt> <dd className="inline text-fg">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#projects" className="btn-primary">
                  <ArrowDown size={16} /> {t.ctaProjects}
                </a>
                <a href="#contact" className="btn-ghost">
                  <Mail size={16} /> {t.ctaContact}
                </a>
              </div>
            </div>
          </div>

          <div className="relative mx-auto h-44 w-44 md:h-56 md:w-56">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_60%,rgba(74,222,128,0.28),transparent_68%)]" aria-hidden />
            <img
              src={profile.photo}
              alt={profile.name}
              width={224}
              height={224}
              className="relative h-full w-full object-contain [mask-image:linear-gradient(to_bottom,black_80%,transparent)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
