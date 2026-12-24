import { ComponentShowcaseItem } from "@/components/component-docs/component-showcases";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import BackButton from "@/components/tools/back-button";
import { CONFIG, ROUTES } from "@/constants/config";
import { JSON_LD_ID } from "@/constants/json-ld";
import { getComponentDocs } from "@/lib/documents";
import { absoluteUrl } from "@/lib/utils";
import { Doc } from "@/types/document";
import { Metadata } from "next";
import { CollectionPage, WithContext } from "schema-dts";

const DESCRIPTION =
  "View and explore the showcase of React components available in the haidev registry.";

export const metadata: Metadata = {
  title: "Components Showcase - Công Hải",
  description: DESCRIPTION,
  openGraph: {
    url: absoluteUrl("/components/showcase"),
    type: "website",
    title: CONFIG.SITE.title,
    description: CONFIG.USER.description,
    countryName: CONFIG.USER.address,
    siteName: CONFIG.SITE.name,
    locale: CONFIG.SITE.locale,
    images: [new URL(CONFIG.USER.banner, CONFIG.SITE.url).toString()],
  },
  keywords: CONFIG.USER.keywords,
  alternates: { canonical: absoluteUrl("/components/showcase") },
  icons: CONFIG.SITE.icons,
  authors: CONFIG.SITE.authors,
  creator: CONFIG.SITE.creator,
  publisher: CONFIG.SITE.publisher,
};

function getCollectionPageJsonLd(docs: Doc[]): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/components/showcase"),
    url: absoluteUrl("/components/showcase"),
    name: "Components Showcase - Công Hải",
    description: DESCRIPTION,
    isPartOf: { "@id": JSON_LD_ID.website },
    about: { "@id": JSON_LD_ID.person },
    keywords: CONFIG.USER.keywords,
    mainEntity: {
      "@type": "ItemList",
      name: "Components List",
      alternateName: "List of Components",
      description: DESCRIPTION,
      numberOfItems: docs.length,
      itemListElement: docs.map((doc, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`${"/components"}/${doc.slug}`),
        description: doc.metadata.description,
        name: doc.metadata.title,
        publisher: { "@id": JSON_LD_ID.person },
        author: { "@id": JSON_LD_ID.person },
        image:
          (doc.metadata.image && absoluteUrl(doc.metadata.image)) ||
          absoluteUrl(
            `/images?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`,
          ),
      })),
    },
    image:
      CONFIG.USER.banner ||
      absoluteUrl(
        `/images?title=${encodeURIComponent("Components Showcase - Công Hải")}&description=${encodeURIComponent(DESCRIPTION)}`,
      ),
  };
}

const Page = async () => {
  const docs = await getComponentDocs();
  return (
    <>
      <JsonLdScript data={getCollectionPageJsonLd(docs)} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Components",
            href: "/components",
          },
          {
            name: "Showcase",
            href: "/components/showcase",
          },
        ])}
      />

      <BackButton label="Components" url={ROUTES.COMPONENTS.url} />
      <div className="relative py-4 -mx-1">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {docs.map((doc) => {
            let docCN = "";

            switch (doc.slug) {
              case "expandable-carousel":
              case "video-player":
              case "image-stack-hover":
                docCN += "sm:col-span-2";
                break;
            }

            return (
              <ComponentShowcaseItem
                key={doc.slug}
                slug={doc.slug}
                name={doc.metadata.title}
                description={doc.metadata.description}
                pinned={doc.metadata.pinned}
                url={`${ROUTES.COMPONENTS.url}/${doc.slug}`}
                className={docCN}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Page;
