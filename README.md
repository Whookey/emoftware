# emoftware.com

emoftware markasının çatı web sitesi — geliştirilen tüm SaaS, web ve içerik projelerinin
sergilendiği, koyu tema + neon vurgulu tek sayfalık vitrin.

**Teknoloji:** Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · Lucide
**Dağıtım:** Cloudflare (statik export → Workers Static Assets veya Pages)

---

## Hızlı başlangıç

```bash
npm install       # bağımlılıklar
npm run dev       # http://localhost:3000
```

| Komut               | Ne yapar                                                       |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | Geliştirme sunucusu                                              |
| `npm run build`     | Statik siteyi `out/` klasörüne üretir                            |
| `npm run preview`   | Build alır ve Cloudflare runtime'ıyla yerelde sunar (`:8787`)    |
| `npm run deploy`    | Build alır ve Cloudflare'e yayınlar                              |
| `npm run lint`      | ESLint                                                           |
| `npm run typecheck` | TypeScript kontrolü                                              |

---

## ✚ Yeni proje ekleme

Sitenin tamamı veri odaklıdır. **Hiçbir bileşene dokunmadan** proje eklersin:
grid, filtreler, sayaçlar, footer listesi, JSON-LD ve OG görseli otomatik güncellenir.

### 1. Kapak görselini koy

Görseli `public/covers/` içine at. İdeal oran **16:10** (örn. 1200×750). SVG, PNG, JPG olur.

### 2. `data/projects.ts` dosyasına bir satır ekle

```ts
{
  slug: "yeni-proje",                    // benzersiz kimlik
  name: "Yeni Proje",
  tagline: "Tek cümlelik çarpıcı tanım.",
  description: "İki cümlelik daha detaylı açıklama.",
  category: "saas",                      // "saas" | "web" | "content" | "service"
  status: "live",                        // "live" | "beta" | "development" | "concept"
  year: 2026,
  accent: "cyan",                        // "cyan" | "violet" | "fuchsia" | "emerald"
  tech: ["Next.js", "TypeScript"],
  cover: "/covers/yeni-proje.svg",
  url: "https://ornek.com",              // yoksa alanı SİL → "Yakında" rozeti çıkar
  featured: true,                        // grid'de geniş, yatay kart olarak çıkar
  highlights: ["Özellik 1", "Özellik 2"],
},
```

Hepsi bu. Kaydet, `npm run deploy` çalıştır.

**Notlar**

- **Filtreler otomatik:** Bir kategoriye ait proje yoksa o filtre butonu hiç görünmez.
  İlk `"web"` projeni eklediğin an "Web" filtresi kendiliğinden belirir.
- **`featured: true`** olan projeler geniş ekranda 2 sütun kaplar ve yatay yerleşime geçer.
  İkiden fazla öne çıkan proje işaretlemeni önermem — hiyerarşi kaybolur.
- **Sayaçlar** (Hero'daki 4 / 2 / 2 / 12) tamamen bu dosyadan hesaplanır.

---

## Marka ve içerik düzenleme

| Ne değişecek                       | Dosya                                     |
| ---------------------------------- | ----------------------------------------- |
| Projeler                           | `data/projects.ts`                        |
| Başlık, açıklama, menü, sosyal, e-posta | `data/site.ts`                       |
| Yetkinlik kartları, teknoloji yığını, süreç adımları | `data/services.ts`      |
| Renk paleti, tipografi, animasyonlar | `src/app/globals.css` (`@theme` bloğu)  |
| Neon vurgu renkleri                | `src/lib/accents.ts`                      |

### Sosyal medya hesapları

`data/site.ts` içindeki `socials` dizisi şu an **boş** — footer'daki ikon satırı ve
arama motorlarına giden `sameAs` alanı bu yüzden hiç render edilmiyor.

Hesap açtığında ilgili satırın başındaki `//` işaretini kaldırıp kullanıcı adını yaz:

```ts
export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/kullanici-adin", icon: "github" },
];
```

Desteklenen `icon` değerleri: `"github"`, `"x"`, `"linkedin"`.
Yeni bir platform eklemek istersen ikonu `src/components/ui/BrandIcons.tsx`
içindeki `socialIcons` haritasına ekle.

---

## Cloudflare'e yayınlama

Site tamamen statiktir (sunucu kodu yok) → sıfır cold start, ücretsiz katmanda çalışır.

### Yöntem A — Wrangler CLI (önerilen, tek komut)

```bash
npx wrangler login     # tarayıcı açılır, Cloudflare hesabını yetkilendir (tek seferlik)
npm run deploy         # build + yayın
```

Yapılandırma `wrangler.jsonc` dosyasında hazır. İlk yayından sonra site
`emoftware.<hesabın>.workers.dev` adresinde açılır.

### Yöntem B — Git ile otomatik dağıtım (her `push` yayına gider)

Depo hazır: `.node-version` (24), `.gitattributes` ve `wrangler.jsonc` commit'li.
Kodu GitHub'a yükledikten sonra Cloudflare panelinden bağla — **API token'a veya
GitHub Actions secret'ına gerek yok**, bağlantı OAuth ile kuruluyor.

**Workers Builds (önerilen — mevcut `wrangler.jsonc`'u kullanır)**

Cloudflare → **Workers & Pages → Create → Workers → Import a repository**
→ depoyu seç:

| Ayar          | Değer           |
| ------------- | --------------- |
| Build command | `npm run build` |
| Deploy command| `npx wrangler deploy` |

**Alternatif: Cloudflare Pages**

Cloudflare → **Workers & Pages → Create → Pages → Connect to Git**:

| Ayar          | Değer           |
| ------------- | --------------- |
| Build command | `npm run build` |
| Build output  | `out`           |

Her iki yolda da `main` dalına yapılan her push otomatik olarak yayına gider;
pull request'ler için de önizleme adresi üretilir.

### Alan adını bağlama (emoftware.com)

1. Cloudflare panelinde alan adını hesabına ekle (nameserver'ları Cloudflare'e yönlendir).
2. **Workers & Pages → emoftware → Settings → Domains & Routes → Add custom domain**
   → `emoftware.com` ve `www.emoftware.com`.
3. SSL sertifikası otomatik gelir.

**www → apex yönlendirmesi**

Bunu `_redirects` dosyasıyla yapamazsın: Workers Static Assets yalnızca **göreli**
yollara izin verir (`/eski /yeni 301`), host içeren tam URL'leri reddeder
(`Only relative URLs are allowed`, kod 100324). Yönlendirmeyi zone seviyesinde kur:

**Cloudflare → emoftware.com → Rules → Redirect Rules → Create rule**

| Alan            | Değer                                     |
| --------------- | ----------------------------------------- |
| When incoming…  | `Hostname` `equals` `www.emoftware.com`   |
| Target URL      | Dynamic → `concat("https://emoftware.com", http.request.uri.path)` |
| Status code     | `301`                                     |
| Preserve query  | açık                                      |

### iletisim@emoftware.com adresini çalışır hale getirme

Sitedeki iletişim adresi `iletisim@emoftware.com`. Cloudflare'in **ücretsiz** e-posta
yönlendirmesiyle bunu kendi kutuna düşürebilirsin:

**Cloudflare → emoftware.com → Email → Email Routing → Create address**
→ `iletisim@emoftware.com` → hedef olarak kendi Gmail adresin.

Bunu yapmak istemezsen `data/site.ts` içindeki `contact.email` satırını doğrudan
kendi e-postanla değiştir.

---

## Proje yapısı

```
├── data/                     ← İÇERİĞİN TAMAMI BURADA
│   ├── projects.ts           ← proje kayıt defteri
│   ├── services.ts           ← yetkinlikler, teknoloji yığını, süreç
│   └── site.ts               ← marka, menü, iletişim, sosyal
│
├── public/
│   ├── covers/               ← proje kapak görselleri
│   └── _headers              ← Cloudflare güvenlik başlıkları + önbellek
│
├── src/
│   ├── app/
│   │   ├── layout.tsx        ← fontlar, SEO metadata
│   │   ├── page.tsx          ← bölümlerin sıralandığı yer + JSON-LD
│   │   ├── globals.css       ← tasarım sistemi (@theme, @utility)
│   │   ├── opengraph-image.tsx ← sosyal önizleme görseli (build'de üretilir)
│   │   ├── icon.svg · sitemap.ts · robots.ts · not-found.tsx
│   │
│   ├── components/
│   │   ├── Navbar · Hero · Projects · ProjectCard
│   │   ├── Services · Process · TechStack · Contact · Footer
│   │   └── ui/               ← Reveal, SectionHeading, NeonBackdrop, BrandIcons
│   │
│   └── lib/                  ← accents.ts (neon palet), utils.ts
│
├── next.config.ts            ← statik export ayarları
└── wrangler.jsonc            ← Cloudflare dağıtım ayarları
```

---

## Tasarım notları

- **Koyu tema sabittir** — açık tema yok, `color-scheme: dark`.
- Renk jetonları `globals.css` içindeki `@theme` bloğunda (Tailwind v4 CSS-first yapılandırma).
- Neon vurgular satır içi stil ile verilir; Tailwind sınıf isimleri `src/lib/accents.ts`
  içinde **tam metin** yazılıdır — `text-${renk}-400` gibi dinamik birleştirmeler
  Tailwind derlemesinde kaybolur, o yüzden öyle yazma.
- Tüm animasyonlar `prefers-reduced-motion` tercihine saygı duyar.
- Gradyan arka planlı butonlarda `isolate` sınıfı zorunludur; yoksa negatif `z-index`'li
  katmanlar üst kartın stacking context'i yüzünden görünmez olur.
