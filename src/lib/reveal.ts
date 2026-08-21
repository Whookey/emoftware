/**
 * Sayfadaki "görünce belir" bloklarını yöneten tek ortak izleyici.
 *
 * Her blok için ayrı bir observer kurmak yerine tüm sayfa tek bir
 * IntersectionObserver ile izleniyor: bir blok göründüğü anda
 * `data-reveal="shown"` oluyor, animasyonun geri kalanını CSS yapıyor
 * (bkz. globals.css). Blok bir kez belirdikten sonra izlemeden çıkarılıyor.
 */

let observer: IntersectionObserver | null = null;

function show(element: Element) {
  element.setAttribute("data-reveal", "shown");
}

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        show(entry.target);
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.01 },
  );

  return observer;
}

/**
 * Verilen kapsamdaki bekleyen blokları izlemeye alır.
 * Kapsam verilmezse tüm sayfayı tarar; filtre sonrası eklenen kartlar için
 * yalnızca ilgili konteyner verilir.
 */
export function observeReveals(root: ParentNode | null = null) {
  if (typeof document === "undefined") return;

  const scope = root ?? document;
  const pending = scope.querySelectorAll('[data-reveal="hidden"]');
  if (pending.length === 0) return;

  const io = getObserver();

  /* IntersectionObserver yoksa (çok eski tarayıcı) içerik gizli kalmasın. */
  if (!io) {
    pending.forEach(show);
    return;
  }

  pending.forEach((element) => io.observe(element));
}
