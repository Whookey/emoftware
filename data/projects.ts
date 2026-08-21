/**
 * ============================================================================
 *  EMOFTWARE — PROJE KAYIT DEFTERİ
 * ============================================================================
 *
 *  Siteye yeni bir proje eklemek için TEK yapman gereken:
 *  aşağıdaki `projects` dizisine yeni bir nesne eklemek.
 *  Hiçbir bileşene (component) veya UI koduna dokunmana gerek yok —
 *  grid, filtreler, sayaçlar, sitemap ve SEO otomatik olarak güncellenir.
 *
 *  ── Hızlı şablon (kopyala-yapıştır) ────────────────────────────────────────
 *
 *    {
 *      slug: "yeni-proje",
 *      name: "Yeni Proje",
 *      tagline: "Tek cümlelik çarpıcı tanım.",
 *      description: "İki cümlelik daha detaylı açıklama.",
 *      category: "web",               // "web" | "mobile" | "desktop"
 *      status: "live",                // "live" | "beta" | "development" | "concept"
 *      year: 2026,
 *      accent: "cyan",                // "cyan" | "violet" | "fuchsia" | "emerald" | "amber"
 *      tech: ["Next.js", "TypeScript"],
 *      cover: "/covers/yeni-proje.svg",
 *      url: "https://ornek.com",      // yoksa alanı tamamen sil -> "Yakında" rozeti
 *      featured: true,                // ana sayfada öne çıkar
 *      highlights: ["Özellik 1", "Özellik 2"],
 *    },
 *
 *  ── Kapak görseli ──────────────────────────────────────────────────────────
 *  `cover` alanı hem yerel bir dosya (`/covers/x.svg`, `/covers/x.png`)
 *  hem de tam bir URL kabul eder. Görseli `public/covers/` içine at, yeter.
 *  İdeal en-boy oranı 16:10 (örn. 1200×750).
 * ============================================================================
 */

export type ProjectCategoryId = "web" | "mobile" | "desktop";

export type ProjectStatus = "live" | "beta" | "development" | "concept";

export type AccentKey = "cyan" | "violet" | "fuchsia" | "emerald" | "amber";

export interface Project {
  /** URL ve React key için benzersiz kimlik (kebab-case). */
  slug: string;
  /** Görünen proje adı. */
  name: string;
  /** Kartta başlığın altında çıkan tek cümlelik tanım. */
  tagline: string;
  /** Kart gövdesindeki açıklama (1–2 cümle). */
  description: string;
  category: ProjectCategoryId;
  status: ProjectStatus;
  /** Yayına alındığı / başlandığı yıl. */
  year: number;
  /** Kartın neon vurgu rengi. */
  accent: AccentKey;
  /** Kullanılan teknolojiler — kartta rozet olarak listelenir. */
  tech: string[];
  /** Kapak görseli: yerel yol veya tam URL. */
  cover: string;
  /** Canlı adres. Yoksa kart "Yakında" durumunda render edilir. */
  url?: string;
  /** Kaynak kod adresi (opsiyonel). */
  repo?: string;
  /** Öne çıkan projeler grid'de daha büyük render edilir. */
  featured?: boolean;
  /** Kart açıklamasının altındaki kısa özellik maddeleri. */
  highlights?: string[];
}

/* -------------------------------------------------------------------------- */
/*  Kategoriler — filtre çubuğunu besler                                       */
/* -------------------------------------------------------------------------- */

export interface ProjectCategory {
  id: ProjectCategoryId;
  label: string;
  description: string;
}

export const projectCategories: ProjectCategory[] = [
  {
    id: "web",
    label: "Web",
    description: "Web uygulamaları, portaller ve kurumsal siteler.",
  },
  {
    id: "mobile",
    label: "Mobil",
    description: "iOS ve Android için mobil uygulamalar.",
  },
  {
    id: "desktop",
    label: "Masaüstü",
    description: "Windows, macOS ve Linux için masaüstü uygulamaları.",
  },
];

/* -------------------------------------------------------------------------- */
/*  Durum etiketleri                                                           */
/* -------------------------------------------------------------------------- */

export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: "Yayında",
  beta: "Beta",
  development: "Geliştiriliyor",
  concept: "Konsept",
};

/* -------------------------------------------------------------------------- */
/*  PROJELER                                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    slug: "astrova",
    name: "Astrova",
    tagline: "Yapay zekâ destekli astroloji ve sosyal astroloji platformu.",
    description:
      "Doğum tarihi, saati ve yerinden gerçek efemeris verisiyle natal harita hesaplayıp yapay zekâ ile kişiye özel yorumlara dönüştürüyor. Günlük burç analizleri, sinastri uyumu, sosyal akış ve satın alınabilir PDF raporları web ve mobil uygulamada sunuluyor.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "violet",
    tech: ["Next.js", "TypeScript", "Supabase", "Gemini AI", "Shopier", "React Native"],
    cover: "/covers/astrova.svg",
    url: "https://astro-va.com",
    featured: true,
    highlights: [
      "Efemeris tabanlı natal harita ve sinastri analizi",
      "12 burç için her gün otomatik üretilen yorumlar",
      "Ödeme sonrası e-postayla teslim edilen PDF rapor",
    ],
  },
  {
    slug: "gta-vice-news",
    name: "GTA Vice News",
    tagline: "GTA evreni için çok dilli haber ve topluluk portalı.",
    description:
      "Oyun dünyasının en hızlı büyüyen başlıklarından biri için kurulmuş, çok dilli yayın akışına ve üyelik sistemine sahip bir içerik platformu. Editöryel iş akışı, SEO ve performans en baştan tasarlandı.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "fuchsia",
    tech: ["Next.js", "next-intl", "TypeScript", "Tailwind CSS", "PostgreSQL", "Auth"],
    cover: "/covers/gtavicenews.svg",
    url: "https://gtavicenews.com",
    featured: true,
    highlights: [
      "Çok dilli yönlendirme ve içerik yönetimi",
      "Üyelik, oturum ve yorum sistemi",
      "Arama motorları için optimize edilmiş yapı",
    ],
  },
  {
    slug: "nexlytics",
    name: "Nexlytics",
    tagline: "Çerezsiz, gizlilik odaklı web analitiği.",
    description:
      "KVKK ve GDPR ile uyumlu, çerez banner'ı gerektirmeyen hafif bir analitik servisi. Tek satırlık script ile kurulur, ziyaretçi verisini anonimleştirerek gerçek zamanlı panelde gösterir.",
    category: "web",
    status: "development",
    year: 2026,
    accent: "cyan",
    tech: ["Next.js", "TypeScript", "Cloudflare Workers", "ClickHouse", "Tailwind CSS"],
    cover: "/covers/nexlytics.svg",
    featured: false,
    highlights: [
      "Çerez ve kişisel veri toplamayan izleme",
      "1 KB'ın altında istemci script'i",
      "Uç noktada (edge) çalışan veri toplama",
    ],
  },
  {
    slug: "karlilik-analizi",
    name: "Karlılık Analizi",
    tagline: "İşletmeler için ürün ve sipariş bazlı karlılık analizi masaüstü uygulaması.",
    description:
      "Satış, maliyet ve gider verilerini tek yerde toplayıp ürün, kategori ve müşteri bazında net kâr marjını hesaplayan bir masaüstü uygulaması. Excel ve muhasebe dosyalarından veri içe aktarır, dönemsel karşılaştırma raporları ve dışa aktarılabilir analiz çıktıları üretir. İnternet bağlantısı gerektirmeden yerel veritabanı üzerinde çalışır.",
    category: "desktop",
    status: "development",
    year: 2026,
    accent: "amber",
    tech: ["Electron", "TypeScript", "React", "SQLite", "Tailwind CSS"],
    cover: "/covers/karlilik-analizi.svg",
    featured: false,
    highlights: [
      "Ürün ve sipariş bazlı net kâr marjı hesaplama",
      "Excel/CSV içe ve dışa aktarma",
      "Çevrimdışı çalışan yerel veritabanı",
    ],
  },
  {
    slug: "draftly",
    name: "Draftly",
    tagline: "Ekipler için yapay zekâ destekli içerik üretim stüdyosu.",
    description:
      "Marka tonunu öğrenen, içerik takvimi oluşturan ve tek panelden çok kanallı yayına hazır metinler üreten bir üretkenlik aracı. Taslaktan onaya kadar tüm süreci tek akışta yönetir.",
    category: "web",
    status: "beta",
    year: 2026,
    accent: "emerald",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "AI API"],
    cover: "/covers/draftly.svg",
    featured: false,
    highlights: [
      "Marka sesine göre eğitilen içerik motoru",
      "Takvim ve onay akışı yönetimi",
      "Çoklu kanal için tek tıkla uyarlama",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Türetilmiş yardımcılar — UI bunları kullanır, elle bakım gerektirmez       */
/* -------------------------------------------------------------------------- */

/** Filtre çubuğu için "Hepsi" + yalnızca dolu olan kategoriler. */
export function getProjectFilters() {
  const used = projectCategories.filter((category) =>
    projects.some((project) => project.category === category.id),
  );

  return [
    { id: "all" as const, label: "Hepsi", count: projects.length },
    ...used.map((category) => ({
      id: category.id,
      label: category.label,
      count: projects.filter((project) => project.category === category.id).length,
    })),
  ];
}

export function getProjectsByCategory(categoryId: ProjectCategoryId | "all") {
  if (categoryId === "all") return projects;
  return projects.filter((project) => project.category === categoryId);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

/** Projelerde geçen tüm teknolojiler, tekilleştirilmiş ve alfabetik. */
export function getAllTech() {
  return Array.from(new Set(projects.flatMap((project) => project.tech))).sort((a, b) =>
    a.localeCompare(b, "tr"),
  );
}

/** Hero ve footer'daki canlı sayaçlar. */
export function getProjectStats() {
  return {
    total: projects.length,
    live: projects.filter((project) => project.status === "live").length,
    inProgress: projects.filter(
      (project) => project.status === "beta" || project.status === "development",
    ).length,
    technologies: getAllTech().length,
  };
}
