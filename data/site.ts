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
  title: "emoftware — Kendi ürünlerini yazan bir yazılımcı",
  /** Meta açıklama (SEO). 150–160 karakter idealdir. */
  description:
    "Bağımsız çalışan bir yazılımcıyım. Web sitelerini, mobil ve masaüstü uygulamalarını fikir aşamasından yayına kadar tek başıma geliştiriyorum.",
  /** Canlı alan adı — sitemap, OG etiketleri ve kanonik URL için kullanılır. */
  url: "https://emoftware.com",
  locale: "tr_TR",
  /** Arama motorları için anahtar kelimeler. */
  keywords: [
    "emoftware",
    "bağımsız yazılımcı",
    "web sitesi yaptırma",
    "Next.js geliştirici",
    "masaüstü uygulama geliştirme",
    "mobil uygulama geliştirme",
  ],
} as const;

/** Hero bölümündeki ana metinler. */
export const hero = {
  eyebrow: "Tek kişilik yazılım atölyesi",
  titleLines: ["Aklımdaki şeyleri", "kodla yapıyorum."],
  description:
    "emoftware benim atölyem. Bir fikri alıp gerçekten kullanılan bir ürüne çevirmek en sevdiğim iş; tasarımı da, kodu da, yayına alınması da bana ait. Aşağıda şu ana kadar çıkardıklarım var.",
  primaryCta: { label: "Projelerime bak", href: "#projects" },
  secondaryCta: { label: "Neler yapıyorum", href: "#services" },
} as const;

/** Yapışkan navigasyondaki bağlantılar. */
export const navLinks = [
  { label: "Projeler", href: "#projects" },
  { label: "Ne yapıyorum", href: "#services" },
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
  location: "Türkiye'den, uzaktan çalışıyorum",
  availability: "Yeni işlere açığım",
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
