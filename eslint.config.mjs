import coreWebVitals from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

/** @type {import("eslint").Linter.Config[]} */
const config = [
  // "Projects/**": bu klasorde site disindaki urun depolari duruyor (kendi
  // kurallari ve kendi derleyicileri var), site denetimlerine girmemeliler.
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      ".wrangler/**",
      "Projects/**",
      "next-env.d.ts",
    ],
  },
  ...coreWebVitals,
  ...typescript,
];

export default config;
