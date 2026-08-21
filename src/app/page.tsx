import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { TechStack } from "@/components/TechStack";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { projects } from "@/data/projects";
import { contact, site, socials } from "@/data/site";

/**
 * Arama motorları için yapılandırılmış veri (JSON-LD).
 * Projeler veri dosyasından türetilir — yeni proje ekleyince otomatik güncellenir.
 */
function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        description: site.description,
        email: contact.email,
        ...(socials.length > 0
          ? { sameAs: socials.map((social) => social.href) }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "tr-TR",
      },
      {
        "@type": "ItemList",
        name: `${site.name} projeleri`,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.name,
            description: project.description,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            ...(project.url ? { url: project.url } : {}),
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify çıktısı güvenlidir; içerik tamamen kendi veri dosyamızdan gelir.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <RevealObserver />
      <Navbar />

      <main id="main">
        <Hero />
        <Projects />
        <Services />
        <Process />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
