/**
 * ============================================================================
 *  EMOFTWARE — NE YAPIYORUM & KULLANDIĞIM ARAÇLAR
 * ============================================================================
 *  Yeni bir başlık eklemek için `services` dizisine,
 *  yeni bir araç eklemek için `techStack` dizisine satır eklemen yeterli.
 * ============================================================================
 */

import {
  Blocks,
  Gauge,
  Monitor,
  Newspaper,
  Palette,
  Repeat,
  type LucideIcon,
} from "lucide-react";

import type { AccentKey } from "./projects";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: AccentKey;
  /** Kartın altında listelenen somut maddeler. */
  capabilities: string[];
}

export const services: Service[] = [
  {
    title: "Web siteleri ve uygulamaları",
    description:
      "Tanıtım sitesinden içine girip iş yapılan panellere kadar her türü. Telefonda da bilgisayarda da aynı rahatlıkta çalışması benim işim.",
    icon: Blocks,
    accent: "cyan",
    capabilities: ["Üyelik ve giriş", "Yönetim paneli", "Her ekrana uyan tasarım"],
  },
  {
    title: "Abonelikli ürünler",
    description:
      "Aylık ödemeyle çalışan ürünler kurmayı seviyorum. Kayıt, ödeme, fatura ve kullanıcının kendi paneli — hepsi bir arada.",
    icon: Repeat,
    accent: "violet",
    capabilities: ["Ödeme ve abonelik", "Kullanıcı paneli", "Kullanım takibi"],
  },
  {
    title: "İçerik ve haber siteleri",
    description:
      "Yazı yayınlanan, yorum yazılan, aramadan ziyaretçi gelen siteler. GTA Vice News'te bu işin her adımını baştan sona kurdum.",
    icon: Newspaper,
    accent: "fuchsia",
    capabilities: ["Yazı yayınlama akışı", "Üyelik ve yorumlar", "Çok dilli yapı"],
  },
  {
    title: "Masaüstü programları",
    description:
      "İnternet olmadan, doğrudan bilgisayarda çalışan programlar. Verisinin dışarı çıkmasını istemeyen işler için en rahat çözüm.",
    icon: Monitor,
    accent: "amber",
    capabilities: ["Çevrimdışı çalışma", "Excel ile veri alışverişi", "Windows kurulum dosyası"],
  },
  {
    title: "Arayüz tasarımı",
    description:
      "Kodlamadan önce ekranları da ben çiziyorum. Derdim süslemek değil; insanın aradığı şeyi iki saniyede bulması.",
    icon: Palette,
    accent: "violet",
    capabilities: ["Ekran tasarımı", "Tutarlı bir görünüm", "Tıklanabilir örnek"],
  },
  {
    title: "Hız ve Google'da görünürlük",
    description:
      "Sitenin hızlı açılması ve aramalarda çıkması sonradan yapıştırılan bir şey değil. İkisini de en baştan işin parçası sayıyorum.",
    icon: Gauge,
    accent: "emerald",
    capabilities: ["Hızlı açılan sayfalar", "Arama motoru düzeni", "Ölçüm ve takip"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Kullandığım araçlar                                                        */
/* -------------------------------------------------------------------------- */

export interface TechGroup {
  label: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  {
    label: "Görünen taraf",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Arka taraf",
    items: ["Node.js", "PostgreSQL", "Supabase", "SQLite"],
  },
  {
    label: "Mobil & masaüstü",
    items: ["React Native", "Electron"],
  },
  {
    label: "Yayın & servisler",
    items: ["Cloudflare", "Gemini AI", "Shopier"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Nasıl çalışıyorum                                                          */
/* -------------------------------------------------------------------------- */

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Konuşuyoruz",
    description:
      "Önce ne istediğini anlıyorum. Kısa bir adım ama en önemlisi; burada yanlış anlaşılan bir cümle sonra haftalara mal oluyor.",
  },
  {
    step: "02",
    title: "Çiziyorum",
    description:
      "Ekranları ve akışı çıkarıyorum. Kod yazmadan önce görüp konuşmak, sonradan söküp takmaktan çok daha kolay.",
  },
  {
    step: "03",
    title: "Yazıyorum",
    description:
      "Asıl iş burada başlıyor. Parça parça ilerliyorum ve her adımda çalışan bir şey gösteriyorum; sonucu görmek için işin bitmesini beklemiyorsun.",
  },
  {
    step: "04",
    title: "Yayına alıyorum",
    description:
      "Yayına alıyorum ve sonrasında da takipte kalıyorum. Bir yer aksarsa haberim oluyor, gerekirse düzeltiyorum.",
  },
];
