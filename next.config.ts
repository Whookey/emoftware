import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cloudflare (Workers Static Assets / Pages) icin tamamen statik cikti uretir.
  output: "export",

  // Statik export'ta Next'in sunucu tarafli goruntu optimizasyonu calismaz.
  // Cloudflare zaten kendi CDN katmaninda gorselleri onbellekler.
  images: { unoptimized: true },

  // /hakkinda -> /hakkinda/index.html : Cloudflare'de temiz URL davranisi saglar.
  trailingSlash: true,

  reactStrictMode: true,

  typedRoutes: true,

  // Ev dizinindeki package-lock.json yuzunden Turbopack kokunu yanlis secmesini engeller.
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
