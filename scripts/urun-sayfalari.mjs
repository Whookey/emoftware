/**
 * Ürün tanıtım sayfalarını kaynak projelerinden `public/` içine kopyalar.
 *
 * Tanıtım sayfası ürünün kendi deposunda yazılıyor (fiyat, indirme adresi ve
 * ekran görüntüleri orada güncelleniyor); site build alırken en son hâli
 * `public/` altına taşınıyor. Kaynak proje bu makinede yoksa adım sessizce
 * atlanır — `public/` altındaki kopya depoda duruyor, build kırılmaz.
 */

import { copyFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const kok = join(dirname(fileURLToPath(import.meta.url)), "..");

const sayfalar = [
  {
    ad: "Karlılık Analizi",
    kaynak: join(kok, "Projects", "SaaS", "site", "index.html"),
    hedef: join(kok, "public", "karlilik-analizi", "index.html"),
  },
];

for (const { ad, kaynak, hedef } of sayfalar) {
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
    continue;
  }

  await mkdir(dirname(hedef), { recursive: true });
  await copyFile(kaynak, hedef);
  console.log(`· ${ad}: sayfa ${eski === null ? "eklendi" : "güncellendi"}`);
}
