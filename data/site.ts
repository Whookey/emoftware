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
  title: "emoftware — Web, mobil ve masaüstü yazılım atölyesi",
  /** Meta açıklama (SEO). 150–160 karakter idealdir. */
  description:
    "emoftware; web siteleri, mobil ve masaüstü uygulamaları geliştiren bağımsız bir yazılım atölyesi. Tasarımdan yayına kadar tüm süreci tek elden yürütüyoruz.",
  /** Canlı alan adı — sitemap, OG etiketleri ve kanonik URL için kullanılır. */
  url: "https://emoftware.com",
  locale: "tr_TR",
  /** Arama motorları için anahtar kelimeler. */
  keywords: [
    "emoftware",
    "yazılım atölyesi",
    "web sitesi geliştirme",
    "Next.js geliştirme",
    "masaüstü uygulama geliştirme",
    "mobil uygulama geliştirme",
  ],
} as const;

/** Hero bölümündeki ana metinler. */
export const hero = {
  eyebrow: "Bağımsız yazılım atölyesi",
  titleLines: ["Fikirleri çalışan", "ürünlere çeviriyoruz."],
  description:
    "emoftware; web, mobil ve masaüstü ürünler geliştiren bağımsız bir yazılım atölyesi. Tasarımından koduna, yayına alınmasından sonrasındaki bakımına kadar işin tamamı tek elden yürüyor.",
  primaryCta: { label: "Projeleri incele", href: "#projects" },
  secondaryCta: { label: "Neler yapıyoruz", href: "#services" },
} as const;

/** Yapışkan navigasyondaki bağlantılar. */
export const navLinks = [
  { label: "Projeler", href: "#projects" },
  { label: "Hizmetler", href: "#services" },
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
  availability: "Yeni işlere açığız",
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
