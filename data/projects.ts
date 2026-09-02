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
 *      featured: true,                // listenin başına alınsın mı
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
  /** Öne çıkan projeler listenin başına alınır. */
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
    slug: "astrova",
    name: "Astrova",
    tagline:
      "Doğum haritasını da ilişki uyumunu da ücretsiz hesaplıyor, yorumunu rapor olarak satıyor.",
    description:
      "Doğum tarihi, saati ve şehriyle gezegen konumlarını kendi astronomi koduyla hesaplıyor: on gezegenin burcu ve evi, yükselen, tepe noktası, açılar. İki kişinin haritasını karşılaştıran uyum hesabı da aynı şekilde ücretsiz; üyelik yok, kesilmiş bölüm yok. Yanına on iki burcun günlük yorumu, yükselen burç hesaplama ve burç rehberleri geliyor — hepsi açık. Satılan şey hesaplama değil yorum: doğum haritası raporu ve ilişki raporu diye iki ürün var, ödeme onayı sunucudan sunucuya gelince rapor yazılıp PDF olarak e-postaya düşüyor. Yazılan her cümle, teslimden önce hesaplanan haritaya karşı denetleniyor; geçemeyen rapor gönderilmiyor.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "violet",
    tech: ["Next.js", "TypeScript", "Supabase", "Shopier", "Resend"],
    cover: "/covers/astrova.svg",
    url: "https://astro-va.com",
    featured: true,
    highlights: [
      "Doğum haritası, uyum hesabı ve günlük burç yorumları ücretsiz, eksiksiz",
      "İki ürün: kişiye özel doğum haritası raporu ve ilişki raporu",
      "Ödemenin ardından kendiliğinden yazılıp e-postaya düşen PDF rapor",
      "Teslimden önce haritaya karşı denetlenen metin — tutmayan rapor gönderilmiyor",
      "Satın almadan önce okunabilen, kısaltılmamış örnek rapor",
    ],
  },
  {
    slug: "gta-vice-news",
    name: "GTAViceNews",
    tagline: "Haberi kendi bulup yazan, dört dilde yayına veren GTA haber sitesi.",
    description:
      "On yedi kaynak beş dakikada bir taranıyor, aynı olayı anlatan haberler tek başlık altında toplanıyor. Yazı, sitenin kendi çektiği kaynak metinlerden çıkıyor: her iddia ayrıca kaynağına karşı denetleniyor, dayanağı bulunmayan cümle yayına girmiyor. İngilizce yazılan haber Türkçe, Almanca ve İspanyolca'ya ayrı ayrı çevriliyor; yayına girince X'te paylaşılıyor ve arama motorlarına haber veriliyor. Olay gelişince yeni bir haber açılmıyor, aynı adresteki yazı güncelleniyor. Haberin yanında zamanla eskimeyen rehber sayfaları da aynı hattan yazılıyor. Günlük insan işi yok; panel yalnızca işin yürüdüğünü göstermek için var.",
    category: "web",
    status: "live",
    year: 2026,
    accent: "fuchsia",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "Supabase",
      "PostgreSQL",
      "Netlify",
    ],
    cover: "/covers/gtavicenews.svg",
    url: "https://gtavicenews.com",
    featured: true,
    highlights: [
      "On yedi kaynak beş dakikada bir taranıyor, aynı olay tek habere toplanıyor",
      "Kaynağa bağlanamayan tek bir cümle bile yayına girmiyor",
      "İngilizce yazılıp Türkçe, Almanca ve İspanyolca'ya ayrı ayrı çevriliyor",
      "Gelişen olayda yeni haber açılmıyor, aynı adresteki yazı güncelleniyor",
      "Haberin konusunu göstermeyen görsel kullanılmıyor — uydurma görsel yok",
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
