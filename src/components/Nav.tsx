import { useState } from "react";
import { Menu, X } from "lucide-react";
import { profile, type Lang, type UI } from "@/content";

export default function Nav({ t, lang, onToggleLang }: { t: UI; lang: Lang; onToggleLang: () => void }) {
  const LangSwitch = (
    <button onClick={onToggleLang} className="chip hover:border-term" aria-label={t.switchLang} title={t.switchLang}>
      <span className={lang === "tr" ? "text-term" : ""}>tr</span>
      <span className="mx-1">/</span>
      <span className={lang === "en" ? "text-term" : ""}>en</span>
    </button>
  );
  const [open, setOpen] = useState(false);
  const links = Object.entries(t.nav) as [string, string][];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="text-sm text-term">
          ~/{profile.handle}
          <span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-term" aria-hidden />
        </a>
        <div className="hidden items-center gap-5 text-sm md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="text-dim transition-colors hover:text-term">
              ./{label}
            </a>
          ))}
          {LangSwitch}
        </div>
        <div className="flex items-center gap-2 md:hidden">
          {LangSwitch}
          <button onClick={() => setOpen((o) => !o)} aria-label="menu" aria-expanded={open} className="p-2 text-fg">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-line px-4 py-3 md:hidden">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 text-sm text-dim hover:text-term">
              ./{label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
