import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile, type UI } from "@/content";
import Section from "./Section";

export default function Contact({ t }: { t: UI }) {
  const rows = [
    { icon: Mail, label: t.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: "linkedin", value: "in/abdülkadir-balcı", href: profile.linkedin },
    { icon: Github, label: "github", value: "BalciAbdulkadir", href: profile.github },
    { icon: Phone, label: t.phone, value: profile.phone, href: profile.phoneHref },
  ];

  return (
    <Section id="contact" title={t.contactTitle}>
      <p className="mb-6 max-w-2xl text-sm leading-7 text-dim sm:text-base">{t.contactText}</p>
      <div className="window max-w-2xl divide-y divide-line">
        {rows.map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group flex items-center gap-4 p-4 text-sm transition-colors hover:bg-term/5"
          >
            <Icon size={16} className="shrink-0 text-term" />
            <span className="w-20 shrink-0 text-dim">{label}</span>
            <span className="truncate text-fg group-hover:text-term">{value}</span>
          </a>
        ))}
      </div>
      <a href={`mailto:${profile.email}`} className="btn-primary mt-6">
        <Mail size={16} /> {t.ctaContact}
      </a>
    </Section>
  );
}
