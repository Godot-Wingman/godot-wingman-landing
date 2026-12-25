/**
 * Facts about the program and the questions of the page as schema.org data (JSON-LD), which
 * search engines and AI assistants read. Only what the page itself shows; no ratings.
 */
import { DESCRIPTION, REPOSITORY_URL, SITE_URL, STORE_URL, VERSION } from "@/lib/content";
import { QUESTIONS, toPlainText } from "@/lib/faq";

const DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Godot Wingman",
      description: DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Godot Wingman",
      alternateName: "Godot Wingman MCP server",
      url: `${SITE_URL}/`,
      description: DESCRIPTION,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      softwareRequirements: "Godot 4.5 or newer",
      softwareVersion: VERSION,
      license: "https://www.gnu.org/licenses/agpl-3.0.html",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      downloadUrl: `${REPOSITORY_URL}/releases`,
      releaseNotes: `${REPOSITORY_URL}/releases/tag/v${VERSION}`,
      screenshot: `${SITE_URL}/images/editor.webp`,
      sameAs: [REPOSITORY_URL, STORE_URL],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#questions`,
      mainEntity: QUESTIONS.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: toPlainText(answer) },
      })),
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: our own constants, with "<" escaped.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replaceAll("<", "\\u003c") }}
    />
  );
}
