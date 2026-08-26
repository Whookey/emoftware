/**
 * ============================================================================
 *  EMOFTWARE — PROJELER
 * ============================================================================
 *
 *  Yeni bir proje eklemek için aşağıdaki `projects` dizisine bir nesne eklemen
 *  yeterli. Bileşenlere dokunmana gerek yok: grid, filtreler, sayaçlar ve SEO
 *  bu dosyadan besleniyor.
 *
 *  ── Şablon ─────────────────────────────────────────────────────────────────
 *
 *    {
 *      slug: "yeni-proje",
 *      name: "Yeni Proje",
 *      tagline: "Tek cümlede ne işe yaradığı.",
 *      description: "İki cümlelik açıklama.",
 *      category: "web",               // "web" | "mobile" | "desktop"
 *      status: "live",                // "live" | "beta"
 *      year: 2026,
 *      accent: "cyan",                // "cyan" | "violet" | "fuchsia" | "emerald" | "amber"
 *      tech: ["Next.js", "TypeScript"],
 *      cover: "/covers/yeni-proje.svg",
 *      url: "https://ornek.com",      // adres yoksa bu satırı hiç yazma
 *      featured: true,                // ana sayfada büyük kart
 *      highlights: ["Özellik 1", "Özellik 2"],
 *    },
 *
 *  Kapak görselini `public/covers/` içine at; 16:10 oranı (örn. 1200×750) ideal.
 * ============================================================================
 */

export type ProjectCategoryId = "web" | "mobile" | "desktop";

export type ProjectStatus = "live" | "beta";

export type AccentKey = "cyan" | "violet" | "fuchsia" | "emerald" | "amber";

export interface Project {
  /** URL ve React key için benzersiz kimlik (kebab-case). */
  slug: string;
  /** Görünen proje adı. */
  name: string;
  /** Kartta başlığın altında çıkan tek cümlelik tanım. */
  tagline: string;
  /** Kart gövdesindeki açıklama (1–3 cümle). */
  description: string;
  category: ProjectCategoryId;
  status: ProjectStatus;
  /** Yayına alındığı yıl. */
  year: number;
  /** Kartın neon vurgu rengi. */
  accent: AccentKey;
  /** Kullanılan teknolojiler — kartta rozet olarak listelenir. */
  tech: string[];
  /** Kapak görseli: yerel yol veya tam URL. */
  cover: string;
  /** Canlı adres. Henüz yoksa alanı hiç yazma. */
  url?: string;
  /** Kaynak kod adresi (opsiyonel). */
  repo?: string;
  /** Öne çıkan projeler grid'de daha büyük render edilir. */
  featured?: boolean;
  /** Kart açıklamasının altındaki kısa maddeler. */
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
  { id: "web", label: "Web", description: "Tarayıcıda çalışan siteler ve uygulamalar." },
  { id: "mobile", label: "Mobil", description: "iOS ve Android uygulamaları." },
  { id: "desktop", label: "Masaüstü", description: "Bilgisayara kurulan programlar." },
];

/* -------------------------------------------------------------------------- */
/*  Durum etiketleri                                                           */
/* -------------------------------------------------------------------------- */

export const projectStatusLabels: Record<ProjectStatus, string> = {
  live: "Yayında",
  beta: "Beta",
};

/* -------------------------------------------------------------------------- */
/*  PROJELER                                                                   */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    slug: "karlilik-analizi",
    name: "Kârlılık Analizi",
    tagline: "Trendyol ve Hepsiburada satıcıları için varyant bazlı kârlılık ve iade analizi.",
    description:
      "Pazaryeri paneli ciroyu gösterir, kârı göstermez: komisyon, kargo ve iadeler düşüldüğünde bazı ürünler her satışta para kaybettirir. Bu uygulama mağazanın API'sine bağlanıp siparişleri ve iadeleri kendisi çeker, hepsini stok kodu · renk · beden kırılımında hesaplar ve hangisinin kazandırdığını, hangisinin kaybettirdiğini tek tek yazar. Ardından iadelerin sebebini gruplayıp ne yapılması gerektiğini sıralar; raporu PDF ve Excel olarak dışarı verir.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "amber",
    tech: ["Python", "FastAPI", "pandas", "Trendyol API", "Hepsiburada API", "Docker", "Cloudflare"],
    cover: "/covers/karlilik-analizi.svg",
    url: "https://emoftware.com/karlilik-analizi/",
    featured: true,
    highlights: [
      "Anahtar almadan deneyin: kaç varyantınızın zarar ettiği ücretsiz görünür",
      "Mağaza API ile bağlanır; dosya indirip yüklemek yok",
      "Stok kodu · renk · beden kırılımında net kâr ve iade oranı",
      "Zarar ettiren varyantlar, iade sebepleri ve yapılacaklar listesi",
      "Kendi logonuzla PDF, beş sayfalı Excel çıktısı",
    ],
  },
  {
    slug: "astrova",
    name: "Astrova",
    tagline: "Doğum haritasını çıkarıp yapay zekâyla yorumlayan astroloji sitesi.",
    description:
      "Doğum tarihi, saati ve yeriyle gerçek gökyüzü verisinden natal harita çıkarıyor, sonra bunu yapay zekâya okunur bir yoruma çevirtiyor. Günlük burç yorumları ve ilişki uyumu ücretsiz; isteyen haritasının tam yorumunu satın alıyor, ödeme onaylanınca rapor kendiliğinden yazılıp PDF olarak e-postaya düşüyor. Tarayıcıda çalışıyor, kurulum istemiyor.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "violet",
    tech: ["Next.js", "TypeScript", "Supabase", "Gemini AI", "Shopier", "Resend"],
    cover: "/covers/astrova.svg",
    url: "https://astro-va.com",
    featured: true,
    highlights: [
      "Gerçek gökyüzü verisiyle natal harita ve ilişki uyumu",
      "12 burç için her gün yenilenen yorumlar",
      "Ödemenin ardından e-postayla gelen PDF rapor",
    ],
  },
  {
    slug: "gta-vice-news",
    name: "GTA Vice News",
    tagline: "GTA oyuncuları için haber ve topluluk sitesi.",
    description:
      "Oyun tarafındaki haberleri tek yerden takip etmek isteyenler için kurulan bir site. Haberleri kendi kendine araştırıp dört dilde yazan bir içerik hattı üzerinde çalışıyor; üyelik ve yorum sistemi açık. Hızlı açılması ve aramalarda çıkması en baştan işin parçasıydı.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "fuchsia",
    tech: ["Next.js", "next-intl", "TypeScript", "Tailwind CSS", "PostgreSQL", "Gemini AI", "Auth"],
    cover: "/covers/gtavicenews.svg",
    url: "https://gtavicenews.com",
    featured: true,
    highlights: [
      "Haberler otomatik araştırılıp dört dilde birden yazılıyor",
      "Üyelik, giriş ve yorum sistemi",
      "Hızlı açılan, aramada görünen sayfalar",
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

/** Hero'daki sayaç — yalnızca yayındaki proje adedi. */
export function getProjectStats() {
  return {
    total: projects.length,
    live: projects.filter((project) => project.status === "live").length,
  };
}
