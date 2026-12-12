// Sitedeki bütün metinler burada. Bir şeyi değiştirmek için sadece bu dosyaya dokun.
export type Lang = "tr" | "en";

export const profile = {
  name: "Abdülkadir Balcı",
  handle: "abdulkadir",
  email: "balciabdulkadir61@gmail.com",
  phone: "+90 541 815 66 61",
  phoneHref: "tel:+905418156661",
  github: "https://github.com/BalciAbdulkadir",
  linkedin: "https://www.linkedin.com/in/abdulkadir-balci/",
  photo: "/profil.webp",
};

export type Project = {
  slug: string;
  name: string;
  tagline: Record<Lang, string>;
  body: Record<Lang, string>;
  stack: string[];
  kind: "web" | "mobile";
  github?: string;
  demo?: string;
  playStore?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "footylore",
    name: "FootyLore",
    kind: "mobile",
    featured: true,
    tagline: { tr: "Günlük futbol bilgi oyunları · Google Play'de", en: "Daily football trivia games · on Google Play" },
    body: {
      tr: "Her gece yenilenen beş futbol bilgi oyunu tek uygulamada: Kesişim, Bonservis, Izgara, Bingo ve Top 10. Herkes aynı gün aynı bulmacayı çözüyor, her oyun günde bir kez oynanıyor. Cevaplar ve puanlar hile yapılamasın diye sunucuda kontrol ediliyor, sonuçlar günlük, haftalık ve tüm zamanlar liderlik tablolarına düşüyor. Sorular her gün Cloud Run'da çalışan bir .NET işiyle otomatik üretiliyor. Celal Usta ile iki kişilik ekip olarak geliştirip yayına aldık.",
      en: "Five football trivia games in one app, refreshed every night: Kesişim, Bonservis, Izgara, Bingo and Top 10. Everyone gets the same puzzles each day, and each game can be played once a day. Answers and scores are validated server-side so nobody can cheat, and results feed daily, weekly and all-time leaderboards. A .NET job on Cloud Run generates the questions automatically every day. Built and shipped as a two-person team with Celal Usta.",
    },
    stack: ["Flutter", "Riverpod", "Supabase", "PostgreSQL", "C# / .NET 10", "Cloud Run Jobs", "Python", "Docker", "Firebase", "GitHub Actions"],
    playStore: "https://play.google.com/store/apps/details?id=com.footylore.app",
  },
  {
    slug: "neo-card",
    name: "Neo Card",
    kind: "mobile",
    tagline: { tr: "NFC dijital kartvizit", en: "NFC digital business card" },
    body: {
      tr: "Flutter mobil uygulaması NFC kartlara profil bağlantısı yazıyor; kartı okutan kişi Supabase'den beslenen web arayüzünde kartviziti görüyor. Mobil yazma tarafını da web okuma tarafını da ben geliştirdim.",
      en: "A Flutter app writes a profile link to NFC cards; whoever taps the card sees the business card on a web view backed by Supabase. I built both the mobile writer and the web reader.",
    },
    stack: ["Flutter", "Dart", "Supabase", "NFC / NDEF", "GoRouter", "Vercel"],
    github: "https://github.com/BalciAbdulkadir/Neo_Card",
  },
  {
    slug: "kashf-osint",
    name: "Kashf OSINT",
    kind: "mobile",
    tagline: { tr: "Mobil OSINT araç seti", en: "Mobile OSINT toolkit" },
    body: {
      tr: "Dağınık açık kaynak istihbarat araçlarını tek bir mobil arayüzde topluyor. Hedef ağları analiz edip sonuçları görsel ve okunabilir şekilde sunuyor.",
      en: "Brings scattered open-source intelligence tools into one mobile interface. Analyses target networks and presents the results visually and readably.",
    },
    stack: ["Flutter", "Dart"],
    github: "https://github.com/BalciAbdulkadir/kashf_osint",
  },
  {
    slug: "teklif-sepeti",
    name: "Teklif Sepeti",
    kind: "web",
    tagline: { tr: "Fiyat teklifi oluşturucu", en: "Price quote generator" },
    body: {
      tr: "Serbest çalışanlar ve küçük işletmeler için: teklif kalemlerini gir, toplamlar otomatik hesaplansın, müşteriye gidecek düzgün bir PDF çıksın. Word ve Excel ile boğuşmaya son.",
      en: "For freelancers and small businesses: enter line items, totals are calculated automatically, and a clean PDF is ready to send. No more fighting with Word and Excel.",
    },
    stack: ["C#", "ASP.NET Razor Pages", "EF Core", "SQLite", "QuestPDF"],
    github: "https://github.com/BalciAbdulkadir/Teklif_Sepeti",
  },
  {
    slug: "alo-kofte",
    name: "Alo Köfte",
    kind: "web",
    tagline: { tr: "Online sipariş sitesi", en: "Online ordering site" },
    body: {
      tr: "Ticari kaygı olmadan geliştirdiğim bir sipariş sitesi. Müşteri menüden seçimini yapıyor, sipariş WhatsApp üzerinden doğrudan işletmeye düşüyor.",
      en: "A non-commercial ordering site I built for practice. Customers pick from the menu and the order lands directly in the business's WhatsApp.",
    },
    stack: ["ASP.NET Core", "React", "WhatsApp API"],
    github: "https://github.com/BalciAbdulkadir/Alo_Kofte",
    demo: "https://alokofte.shop",
  },
  {
    slug: "secure-payment",
    name: "Güvenli Ödeme Sistemi",
    kind: "web",
    tagline: { tr: "Ödeme akışı olan e-ticaret altyapısı", en: "E-commerce backend with a payment flow" },
    body: {
      tr: "Kullanıcı yönetimi, sipariş yönetimi ve ödeme adımlarını içeren MVC uygulaması. Backend C# ile, veri katmanı SQL Server üzerinde.",
      en: "An MVC app covering user management, order management and payment steps. Backend in C#, data layer on SQL Server.",
    },
    stack: ["C#", "ASP.NET Core 8 MVC", "SQL Server", "Bootstrap"],
    github: "https://github.com/BalciAbdulkadir/Security_Payment_System",
  },
];

export const skills: { key: string; label: Record<Lang, string>; items: string[] }[] = [
  {
    key: "it",
    label: { tr: "IT & Destek", en: "IT & Support" },
    items: [
      "Windows client setup",
      "Network troubleshooting",
      "Hardware & printers",
      "End-user support",
      "Software deployment",
      "IT security policies",
    ],
  },
  {
    key: "backend",
    label: { tr: "Backend", en: "Backend" },
    items: ["C#", "ASP.NET Core", "MVC / Razor Pages", "ASP.NET Core Identity", "EF Core"],
  },
  {
    key: "frontend",
    label: { tr: "Frontend & Mobil", en: "Frontend & Mobile" },
    items: ["Flutter", "Dart", "React", "WordPress", "HTML / CSS / Bootstrap"],
  },
  {
    key: "data",
    label: { tr: "Veri", en: "Data" },
    items: ["SQL Server", "SQLite", "Supabase", "Firebase"],
  },
  {
    key: "tools",
    label: { tr: "Araçlar", en: "Tools" },
    items: ["Git & GitHub", "Visual Studio", "VS Code", "Postman"],
  },
];

type Job = {
  company: string;
  role: Record<Lang, string>;
  from: string;
  to?: string;
  bullets: Record<Lang, string[]>;
};

export const jobs: Job[] = [
  {
    company: "Medipol Mega Üniversite Hastanesi",
    role: { tr: "IT Saha Destek Uzman Yardımcısı", en: "Assistant IT Field Support Specialist" },
    from: "2026-05",
    bullets: {
      tr: [
        "1000+ kullanıcılı bir hastanede bilgisayar, yazıcı ve ağ bağlantısı sorunlarını yerinde çözüyorum.",
        "Yazılım kurulumlarını ve güncellemelerini yönetiyorum.",
        "Kurumun IT güvenlik politikalarını uç noktalarda uyguluyorum.",
      ],
      en: [
        "On-site troubleshooting of computers, printers and network connectivity at a 1000+ user hospital.",
        "Manage software installation and updates.",
        "Enforce the organisation's IT security policies on endpoints.",
      ],
    },
  },
  {
    company: "Freelance",
    role: { tr: "Full Stack Geliştirici", en: "Full Stack Developer" },
    from: "2025-09",
    to: "2026-05",
    bullets: {
      tr: [
        "Gıda ve perakende sektöründeki işletmeler için ASP.NET Core ve React ile web uygulamaları geliştirdim.",
        "KOBİ'lere WordPress tabanlı kurumsal siteler kurdum; tema özelleştirmesi ve güvenlik sıkılaştırması yaptım.",
      ],
      en: [
        "Built web applications with ASP.NET Core and React for food and retail businesses.",
        "Set up WordPress company sites for SMBs, including theme customisation and security hardening.",
      ],
    },
  },
  {
    company: "Akçaabat Belediyesi",
    role: { tr: "Bilgi İşlem Stajyeri", en: "IT Intern" },
    from: "2025-07",
    to: "2025-09",
    bullets: {
      tr: [
        "Windows istemci kurulumu, ağ yapılandırması ve son kullanıcı desteği.",
        "Otomasyon sistemlerinin bakımına destek oldum.",
        "Bilgi işlem sorumlusu izindeyken birimi tek başıma yürüttüm.",
      ],
      en: [
        "Windows client setup, network configuration and end-user support.",
        "Supported maintenance of the municipality's automation systems.",
        "Ran the IT unit on my own while the IT officer was on leave.",
      ],
    },
  },
];

export const ui = {
  tr: {
    nav: { about: "hakkimda", experience: "deneyim", projects: "projeler", skills: "yetenekler", contact: "iletisim" },
    role: "IT Technician & Software Developer",
    intro:
      "Gündüz hastane koridorlarında bozulan bilgisayarı, düşen ağı, inat eden yazıcıyı çözüyorum. Geri kalan zamanda C#/.NET ve Flutter ile gerçek kullanıcısı olan uygulamalar yazıyorum. Sorunu hem donanım hem yazılım tarafından görebilen birini arıyorsanız doğru yerdesiniz.",
    ctaProjects: "projeleri gör",
    ctaContact: "iletişime geç",
    facts: [
      ["konum", "İstanbul, TR"],
      ["çalışma", "ofis / remote"],
      ["durum", "fırsatlara açık"],
    ],
    aboutTitle: "hakkimda.md",
    about: [
      "İki ayağım var. Birincisi IT: belediyede stajla başladım, şimdi Medipol Mega'da 1000'den fazla kullanıcının günlük teknik derdini çözen ekipteyim. Kullanıcının karşısında durup sorunu sakin ve hızlı çözmek benim işim.",
      "İkincisi yazılım: KTÜ Bilgisayar Programcılığı'ndan mezun oldum, freelance olarak işletmelere web uygulaması ve kurumsal site teslim ettim. Backend'de C# ve ASP.NET Core, mobilde Flutter kullanıyorum.",
      "Bu ikisi birbirini besliyor. Sahada gördüğüm sorunlar yazdığım araçların fikri oluyor, yazılım bilgim de sahada sorunu kökünden anlamamı sağlıyor.",
    ],
    education: "eğitim",
    school: "Karadeniz Teknik Üniversitesi",
    degree: "Bilgisayar Programcılığı (Önlisans)",
    languages: "diller",
    langList: "Türkçe (ana dil), İngilizce",
    expTitle: "git log --career",
    present: "şimdi",
    projTitle: "ls ~/projeler",
    source: "kaynak",
    live: "canlı",
    playStore: "Google Play",
    shipped: "yayında",
    skillsTitle: "cat yetenekler.txt",
    contactTitle: "iletisim --now",
    contactText: "IT pozisyonu, yazılım işi ya da bir proje fikri. Hangisi olursa olsun yazın.",
    email: "e-posta",
    phone: "telefon",
    footer: "React + Vite + Tailwind ile yapıldı.",
    switchLang: "English",
  },
  en: {
    nav: { about: "about", experience: "experience", projects: "projects", skills: "skills", contact: "contact" },
    role: "IT Technician & Software Developer",
    intro:
      "By day I fix broken computers, dropped networks and stubborn printers across a busy hospital. The rest of the time I build apps with real users in C#/.NET and Flutter. If you need someone who can see a problem from both the hardware and the software side, you are in the right place.",
    ctaProjects: "see projects",
    ctaContact: "get in touch",
    facts: [
      ["location", "Istanbul, TR"],
      ["work", "on-site / remote"],
      ["status", "open to opportunities"],
    ],
    aboutTitle: "about.md",
    about: [
      "I stand on two legs. The first is IT: I started as an intern at a municipality and now work in the team that handles daily tech issues for 1000+ users at Medipol Mega University Hospital. Standing in front of a frustrated user and fixing things calmly and fast is my job.",
      "The second is software: I graduated in Computer Programming from Karadeniz Technical University and delivered web apps and company sites to businesses as a freelancer. I use C# and ASP.NET Core on the backend and Flutter on mobile.",
      "The two feed each other. Problems I see in the field become ideas for tools I write, and knowing how software works helps me get to the root of problems in the field.",
    ],
    education: "education",
    school: "Karadeniz Technical University",
    degree: "Computer Programming (Associate degree)",
    languages: "languages",
    langList: "Turkish (native), English",
    expTitle: "git log --career",
    present: "present",
    projTitle: "ls ~/projects",
    source: "source",
    live: "live",
    playStore: "Google Play",
    shipped: "shipped",
    skillsTitle: "cat skills.txt",
    contactTitle: "contact --now",
    contactText: "An IT role, a software job or a project idea. Whatever it is, drop me a line.",
    email: "email",
    phone: "phone",
    footer: "Built with React + Vite + Tailwind.",
    switchLang: "Türkçe",
  },
} as const;

export type UI = (typeof ui)[Lang];
