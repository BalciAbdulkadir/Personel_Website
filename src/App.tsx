import { useEffect, useState } from "react";
import { Lang, ui } from "./content";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

const readLang = (): Lang => {
  const q = new URLSearchParams(window.location.search).get("lang");
  if (q === "en" || q === "tr") return q;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "tr") return saved;
  } catch {
    /* storage kapalıysa varsayılan TR */
  }
  return "tr";
};

const meta: Record<Lang, { title: string; description: string }> = {
  tr: {
    title: "Abdülkadir Balcı | IT Technician & Software Developer",
    description:
      "İstanbul'da IT saha destek uzmanı ve yazılım geliştirici. C#/.NET, Flutter, ağ ve son kullanıcı desteği.",
  },
  en: {
    title: "Abdülkadir Balcı | IT Technician & Software Developer",
    description:
      "IT field support specialist and software developer in Istanbul. C#/.NET, Flutter, networking and end-user support.",
  },
};

export default function App() {
  const [lang, setLang] = useState<Lang>(readLang);
  const t = ui[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = meta[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta[lang].description);
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* yoksay */
    }
  }, [lang]);

  const toggle = () => setLang((l) => (l === "tr" ? "en" : "tr"));

  return (
    <div className="scanlines min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-term focus:px-3 focus:py-1 focus:text-bg">
        {lang === "tr" ? "İçeriğe geç" : "Skip to content"}
      </a>
      <Nav t={t} lang={lang} onToggleLang={toggle} />
      <main id="main">
        <Hero t={t} />
        <About t={t} />
        <Experience t={t} lang={lang} />
        <Projects t={t} lang={lang} />
        <Skills t={t} lang={lang} />
        <Contact t={t} />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-xs text-dim sm:flex-row sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} Abdülkadir Balcı</span>
          <span>{t.footer}</span>
        </div>
      </footer>
    </div>
  );
}
