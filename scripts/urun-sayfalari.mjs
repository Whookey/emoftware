/**
 * Ürün tanıtım sayfalarını kaynak projelerinden `public/` içine kopyalar.
 *
 * Tanıtım sayfası ürünün kendi deposunda yazılıyor (fiyat, metin ve ekran
 * görüntüleri orada güncelleniyor); site build alırken en son hâli `public/`
 * altına taşınıyor. Kaynak proje bu makinede yoksa adım sessizce atlanır —
 * `public/` altındaki kopya depoda duruyor, build kırılmaz.
 *
 * Sayfanın yanında bir `varliklar` klasörü varsa (ekran görüntüleri) o da
 * olduğu gibi kopyalanır; sayfa görselleri göreli yolla çağırıyor.
 */

import { copyFile, mkdir, readFile, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";

// Şu an kopyalanacak tanıtım sayfası yok: Kârlılık Analizi hem vitrinden hem
// depodan kaldırıldı ve `Projects/SaaS` diye bir kaynak kalmadı. Girdi burada
// kalmaya devam etseydi build her seferinde olmayan bir dosyayı arayıp
// "kaynak sayfa yok" basardı — silinmiş bir ürünü hâlâ bekleyen bir adım.
//
// Yeni bir ürünün kendi tanıtım sayfası olduğunda buraya bir satır eklemek
// yeterli; kopyalama mantığı aşağıda olduğu gibi duruyor. Depo kökü için:
//
//   import { fileURLToPath } from "node:url";
//   const kok = join(dirname(fileURLToPath(import.meta.url)), "..");
//   { ad: "Ürün", kaynak: join(kok, "Projects", "Urun", "site", "index.html"),
//     hedef: join(kok, "public", "urun", "index.html") }
const sayfalar = [];

/** Değişmiş dosyaları kopyalar, kopyalanan sayısını döner. */
async function klasoruKopyala(kaynak, hedef) {
  let dosyalar;
  try {
    dosyalar = await readdir(kaynak);
  } catch {
    return null; // klasör yok: sayfa görselsiz de çalışıyorsa sorun değil
  }

  await mkdir(hedef, { recursive: true });
  let sayac = 0;
  for (const ad of dosyalar) {
    const kaynakYol = join(kaynak, ad);
    if (!(await stat(kaynakYol)).isFile()) continue;

    const hedefYol = join(hedef, ad);
    const [yeni, eski] = await Promise.all([
      readFile(kaynakYol),
      readFile(hedefYol).catch(() => null),
    ]);
    if (eski && eski.equals(yeni)) continue;

    await copyFile(kaynakYol, hedefYol);
    sayac += 1;
  }
  return sayac;
}

for (const { ad, kaynak, hedef, varliklar } of sayfalar) {
  let yeni;
  try {
    yeni = await readFile(kaynak, "utf8");
  } catch {
    console.log(`· ${ad}: kaynak sayfa yok, public/ altındaki kopya kullanılacak`);
    continue;
  }

  const eski = await readFile(hedef, "utf8").catch(() => null);
  if (eski === yeni) {
    console.log(`· ${ad}: sayfa güncel`);
  } else {
    await mkdir(dirname(hedef), { recursive: true });
    await copyFile(kaynak, hedef);
    console.log(`· ${ad}: sayfa ${eski === null ? "eklendi" : "güncellendi"}`);
  }

  if (!varliklar) continue;
  const kopyalanan = await klasoruKopyala(varliklar.kaynak, varliklar.hedef);
  if (kopyalanan === null) {
    console.log(`· ${ad}: görsel klasörü yok, atlandı`);
  } else if (kopyalanan > 0) {
    console.log(`· ${ad}: ${kopyalanan} görsel kopyalandı`);
  } else {
    console.log(`· ${ad}: görseller güncel`);
  }
}
