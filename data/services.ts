/**
 * ============================================================================
 *  EMOFTWARE — YETKİNLİKLER & TEKNOLOJİ YIĞINI
 * ============================================================================
 *  Yeni bir uzmanlık alanı eklemek için `services` dizisine,
 *  yeni bir teknoloji eklemek için `techStack` dizisine satır eklemen yeterli.
 * ============================================================================
 */

import {
  Blocks,
  Cloud,
  Gauge,
  Layers,
  type LucideIcon,
  Palette,
  Sparkles,
} from "lucide-react";

import type { AccentKey } from "./projects";

export interface Service {
  title: string;
  description: string;
  icon: LucideIcon;
  accent: AccentKey;
  /** Kartın altında listelenen somut çıktılar. */
  capabilities: string[];
}

export const services: Service[] = [
  {
    title: "SaaS Ürün Geliştirme",
    description:
      "Fikirden yayına, abonelik altyapısı ve çok kiracılı mimarisiyle birlikte eksiksiz bulut ürünleri kuruyoruz.",
    icon: Layers,
    accent: "violet",
    capabilities: ["Çok kiracılı mimari", "Abonelik & ödeme", "Kullanıcı panelleri"],
  },
  {
    title: "Web Uygulamaları",
    description:
      "Sunucu tarafı render, uç nokta dağıtımı ve modern erişilebilirlik standartlarıyla hızlı web arayüzleri.",
    icon: Blocks,
    accent: "cyan",
    capabilities: ["Next.js App Router", "Çok dilli yapı", "Erişilebilir arayüz"],
  },
  {
    title: "İçerik Platformları",
    description:
      "Editöryel iş akışı, üyelik ve topluluk özellikleriyle büyümeye hazır yayıncılık sistemleri.",
    icon: Sparkles,
    accent: "fuchsia",
    capabilities: ["Editör iş akışı", "Üyelik & yorum", "İçerik yönetimi"],
  },
  {
    title: "Arayüz & Ürün Tasarımı",
    description:
      "Tasarım sistemi kurar, ürünün her ekranını tutarlı ve premium bir dille hayata geçiririz.",
    icon: Palette,
    accent: "violet",
    capabilities: ["Tasarım sistemi", "Etkileşim tasarımı", "Prototipleme"],
  },
  {
    title: "Bulut & Altyapı",
    description:
      "Uç noktada çalışan, otomatik ölçeklenen ve maliyeti öngörülebilir dağıtım hatları kurarız.",
    icon: Cloud,
    accent: "cyan",
    capabilities: ["Edge dağıtım", "CI/CD hatları", "İzleme & loglama"],
  },
  {
    title: "Performans & SEO",
    description:
      "Core Web Vitals, teknik SEO ve dönüşüm odaklı optimizasyonla ürünün görünür ve hızlı olmasını sağlarız.",
    icon: Gauge,
    accent: "emerald",
    capabilities: ["Core Web Vitals", "Teknik SEO", "Dönüşüm optimizasyonu"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Teknoloji yığını                                                           */
/* -------------------------------------------------------------------------- */

export interface TechGroup {
  label: string;
  items: string[];
}

export const techStack: TechGroup[] = [
  {
    label: "Arayüz",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    label: "Sunucu",
    items: ["Node.js", "PostgreSQL", "Supabase", "Prisma", "REST & tRPC"],
  },
  {
    label: "Altyapı",
    items: ["Cloudflare", "Workers", "Docker", "GitHub Actions", "Edge CDN"],
  },
  {
    label: "Ürün",
    items: ["Figma", "Stripe", "Analytics", "SEO", "AI API"],
  },
];

/* -------------------------------------------------------------------------- */
/*  Çalışma biçimi                                                             */
/* -------------------------------------------------------------------------- */

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Keşif",
    description: "Problemi, kullanıcıyı ve kapsamı netleştiriyoruz. Kısa ama sert bir aşama.",
  },
  {
    step: "02",
    title: "Tasarım",
    description: "Akışları ve arayüzü kuruyor, ürünün dilini bir tasarım sistemine oturtuyoruz.",
  },
  {
    step: "03",
    title: "Geliştirme",
    description: "Ölçeklenebilir mimariyle inşa ediyor, her adımı canlıya yakın ortamda test ediyoruz.",
  },
  {
    step: "04",
    title: "Yayın & Büyüme",
    description: "Uç noktaya dağıtıyor, ölçüyor ve veriye göre iyileştirmeye devam ediyoruz.",
  },
];
