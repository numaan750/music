import Main from "@/components/Main";
import { getHomeContent, getHomeMetadata } from "@/lib/home-content";
import { APP_STORE_URL } from "@/lib/links";

export default function HomePageContent({ locale = "us" }) {
  const content = getHomeContent(locale);
  const metadata = getHomeMetadata(locale);
  const pageUrl = new URL(content.url, metadata.metadataBase).href;
  const pageId = `${pageUrl}#webpage`;
  const appId = `${pageUrl}#app`;
  const faqId = `${pageUrl}#faq`;
  const imageUrl = new URL("/Music-generation-Logo.png", metadata.metadataBase)
    .href;
  const region = new Intl.Locale(content.language).region;
  const audience = region
    ? {
        "@type": "Audience",
        geographicArea: {
          "@type": "Country",
          name: new Intl.DisplayNames([content.language], {
            type: "region",
          }).of(region),
          identifier: region,
        },
      }
    : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: content.metadata.title,
        description: content.metadata.description,
        inLanguage: content.language,
        audience,
        mainEntity: { "@id": appId },
        hasPart: { "@id": faqId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: "SongLume",
        description: content.appDescription,
        url: pageUrl,
        mainEntityOfPage: { "@id": pageId },
        installUrl: APP_STORE_URL,
        image: {
          "@type": "ImageObject",
          url: imageUrl,
          caption: content.metadata.imageAlt,
        },
        inLanguage: content.language,
        audience,
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        url: pageUrl,
        inLanguage: content.language,
        audience,
        about: { "@id": appId },
        isPartOf: { "@id": pageId },
        mainEntity: content.faq.items.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Main locale={locale} />
    </>
  );
}
