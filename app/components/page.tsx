import { Metadata } from "next";
import { CONFIG, ROUTES } from "@/constants/config";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import { JSON_LD_ID } from "@/constants/json-ld";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { absoluteUrl } from "@/lib/utils";
import { CollectionPage, WithContext } from "schema-dts";
import { getComponentDocs } from "@/lib/documents";
import { Doc } from "@/types/document";
import { ComponentCard } from "@/components/component-docs/component-card";

const DESCRIPTION =
  "Preview React components, explore their source, and install them in your project.";

export const metadata: Metadata = {
  title: "Components - Công Hải",
  description: DESCRIPTION,
  openGraph: {
    url: absoluteUrl("/components"),
    type: "website",
    title: CONFIG.SITE.title,
    description: CONFIG.USER.description,
    countryName: CONFIG.USER.address,
    siteName: CONFIG.SITE.name,
    locale: CONFIG.SITE.locale,
    images: [new URL(CONFIG.USER.banner, CONFIG.SITE.url).toString()],
  },
  keywords: CONFIG.USER.keywords,
  alternates: { canonical: absoluteUrl("/components") },
  icons: CONFIG.SITE.icons,
  authors: CONFIG.SITE.authors,
  creator: CONFIG.SITE.creator,
  publisher: CONFIG.SITE.publisher,
};

function getCollectionPageJsonLd(docs: Doc[]): WithContext<CollectionPage> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": absoluteUrl("/components"),
    url: absoluteUrl("/components"),
    name: "Components - Công Hải",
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
        `/images?title=${encodeURIComponent("Components - Công Hải")}&description=${encodeURIComponent(DESCRIPTION)}`,
      ),
  };
}

const ComponentsListPage = async () => {
  const docs = await getComponentDocs().then((docs) =>
    docs.sort((a, b) => a.metadata.title.localeCompare(b.metadata.title)),
  );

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
        ])}
      />
      <div>
        <h2 id="components">
          <LetterSwapForward
            label="# Components"
            reverse
            className="text-lg md:text-2xl font-semibold w-fit text-primary"
          />
        </h2>
        <p className="my-4 text-sm sm:text-base text-muted-foreground w-full wrap-break-word text-wrap tracking-wide">
          {DESCRIPTION}
        </p>

        <div className="relative py-4 -mx-1">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {docs.map((doc, index) => (
              <ComponentCard
                key={doc.slug}
                index={index}
                name={doc.metadata.title}
                description={doc.metadata.description}
                pinned={doc.metadata.pinned}
                url={`${ROUTES.COMPONENTS.url}/${doc.slug}`}
                coverUrl={
                  doc.metadata.image ||
                  `/images?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`
                }
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default ComponentsListPage;
