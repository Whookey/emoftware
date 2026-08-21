/**
 * ============================================================================
 *  EMOFTWARE — MARKA & SİTE AYARLARI
 * ============================================================================
 *  Site genelindeki metinler, linkler ve iletişim bilgileri burada.
 *  Tek dosyadan değiştir, her yerde güncellensin.
 * ============================================================================
 */

export const site = {
  name: "emoftware",
  /** Tarayıcı sekmesi ve arama sonuçlarındaki başlık. */
  title: "emoftware — Dijital Fikirlerin Koda Dönüştüğü Yer",
  /** Meta açıklama (SEO). 150–160 karakter idealdir. */
  description:
    "emoftware; SaaS ürünleri, içerik platformları ve web uygulamaları geliştiren bağımsız bir yazılım stüdyosu. Fikirden yayına, uçtan uca modern ürünler.",
  /** Canlı alan adı — sitemap, OG etiketleri ve kanonik URL için kullanılır. */
  url: "https://emoftware.com",
  locale: "tr_TR",
  /** Arama motorları için anahtar kelimeler. */
  keywords: [
    "emoftware",
    "yazılım stüdyosu",
    "SaaS geliştirme",
    "Next.js ajansı",
    "web uygulaması geliştirme",
    "ürün geliştirme",
  ],
} as const;

/** Hero bölümündeki ana metinler. */
export const hero = {
  eyebrow: "Bağımsız yazılım stüdyosu",
  titleLines: ["Dijital fikirlerin", "koda dönüştüğü yer."],
  description:
    "emoftware, kendi ürünlerini geliştiren bir yazılım stüdyosudur. SaaS platformlarından içerik ekosistemlerine kadar, fikri alıp ölçeklenebilir bir ürüne dönüştürürüz — tasarımdan altyapıya, tek elden.",
  primaryCta: { label: "Projeleri İncele", href: "#projects" },
  secondaryCta: { label: "Neler Yapıyoruz", href: "#services" },
} as const;

/** Yapışkan navigasyondaki bağlantılar. */
export const navLinks = [
  { label: "Ekosistem", href: "#projects" },
  { label: "Yetkinlikler", href: "#services" },
  { label: "Teknoloji", href: "#stack" },
  { label: "İletişim", href: "#contact" },
] as const;

/**
 * İletişim bilgileri.
 *
 * NOT: `iletisim@emoftware.com` adresi, Cloudflare > Email Routing üzerinden
 * ücretsiz olarak kendi Gmail'ine yönlendirilebilir (README'de adımlar var).
 * Dilersen bu satırı doğrudan kendi e-postanla da değiştirebilirsin.
 */
export const contact = {
  email: "iletisim@emoftware.com",
  location: "Türkiye — uzaktan çalışıyoruz",
  availability: "Yeni iş birliklerine açık",
} as const;

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "x" | "linkedin";
}

/**
 * Sosyal medya bağlantıları.
 *
 * Şu an boş — footer'daki ikon satırı ve arama motorlarına giden `sameAs`
 * alanı bu yüzden hiç render edilmiyor. Hesap açtığında ilgili satırın
 * başındaki `//` işaretini kaldırıp kullanıcı adını yazman yeterli.
 */
export const socials: SocialLink[] = [
  // { label: "GitHub", href: "https://github.com/KULLANICI_ADIN", icon: "github" },
  // { label: "X", href: "https://x.com/KULLANICI_ADIN", icon: "x" },
  // { label: "LinkedIn", href: "https://linkedin.com/company/SIRKET_ADIN", icon: "linkedin" },
];