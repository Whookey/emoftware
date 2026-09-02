/**
 * ============================================================================
 *  EMOFTWARE — HİZMETLER & KULLANILAN ARAÇLAR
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
      "Tanıtım sitesinden içinde iş yapılan panellere kadar her türü. Telefonda da bilgisayarda da aynı rahatlıkta çalışması işin standardı.",
    icon: Blocks,
    accent: "cyan",
    capabilities: ["Üyelik ve giriş", "Yönetim paneli", "Her ekrana uyan tasarım"],
  },
  {
    title: "Abonelikli ürünler",
    description:
      "Aylık ödemeyle çalışan ürünler: kayıt, ödeme, fatura ve kullanıcının kendi paneli tek yapı içinde kurulur.",
    icon: Repeat,
    accent: "violet",
    capabilities: ["Ödeme ve abonelik", "Kullanıcı paneli", "Kullanım takibi"],
  },
  {
    title: "İçerik ve haber siteleri",
    description:
      "Yazının yayına girdiği, birden çok dilde çıktığı ve aramadan ziyaretçi geldiği siteler. GTAViceNews'te içeriği kendi üreten bir hattın tamamını sıfırdan kurduk.",
    icon: Newspaper,
    accent: "fuchsia",
    capabilities: ["Yazı yayınlama akışı", "Çok dilli yapı", "Otomatik içerik hattı"],
  },
  {
    title: "Masaüstü programları",
    description:
      "İnternet olmadan, doğrudan bilgisayarda çalışan programlar. Verisinin dışarı çıkmasını istemeyen işler için en uygun çözüm.",
    icon: Monitor,
    accent: "amber",
    capabilities: ["Çevrimdışı çalışma", "Excel ile veri alışverişi", "Windows kurulum dosyası"],
  },
  {
    title: "Arayüz tasarımı",
    description:
      "Ekranlar koda dökülmeden önce tasarlanır. Amaç süslemek değil; kullanıcının aradığı şeyi iki saniyede bulması.",
    icon: Palette,
    accent: "violet",
    capabilities: ["Ekran tasarımı", "Tutarlı bir görünüm", "Tıklanabilir örnek"],
  },
  {
    title: "Hız ve Google'da görünürlük",
    description:
      "Sitenin hızlı açılması ve aramalarda çıkması sonradan eklenen bir iş değil. İkisi de en baştan planın parçası.",
    icon: Gauge,
    accent: "emerald",
    capabilities: ["Hızlı açılan sayfalar", "Arama motoru düzeni", "Ölçüm ve takip"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Kullanılan araçlar                                                        */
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
    items: ["Cloudflare", "Claude Code", "Shopier"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Nasıl çalışıyoruz                                                          */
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
      "Önce ne istediğinizi netleştiriyoruz. Kısa bir adım ama en önemlisi; burada yanlış anlaşılan bir cümle sonra haftalara mal oluyor.",
  },
  {
    step: "02",
    title: "Tasarlıyoruz",
    description:
      "Ekranları ve akışı çıkarıyoruz. Kod yazılmadan önce görüp konuşmak, sonradan söküp takmaktan çok daha kolay.",
  },
  {
    step: "03",
    title: "Geliştiriyoruz",
    description:
      "Asıl iş burada başlıyor. Parça parça ilerliyor, her adımda çalışan bir sürüm gösteriyoruz; sonucu görmek için işin bitmesini beklemiyorsunuz.",
  },
  {
    step: "04",
    title: "Yayına alıyoruz",
    description:
      "Yayına alıyor, sonrasında da takipte kalıyoruz. Bir yer aksarsa haberimiz oluyor, gerekirse aynı gün düzeltiyoruz.",
  },
];
