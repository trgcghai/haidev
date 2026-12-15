import Link from "next/link";
import {
  JsonLdScript,
  jsonLdBreadcrumbList,
} from "@/components/providers/JsonLdScript";
import { CONFIG, ROUTES } from "@/constants/config";
import { JSON_LD_ID } from "@/constants/json-ld";
import { absoluteUrl } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { uiCopy } from "@/lib/ui";
import { getComponentBySlug, getComponentDocs } from "@/lib/documents";
import MDX from "@/components/mdx/MDX";
import ComponentGuide from "@/components/component-docs/component-guide";
import DocActions from "@/components/common/doc-actions";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import type { Doc } from "@/types/document";
import type { TechArticle, WithContext } from "schema-dts";
import ComponentDetailLineNav from "@/components/common/component-detail-line-nav";
import { getTableOfContents } from "fumadocs-core/content/toc";

export async function generateStaticParams() {
  return (await getComponentDocs()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">): Promise<Metadata> {
  const { slug } = await params;

  const doc = await getComponentBySlug(slug);

  if (!doc) notFound();

  const { title, description, createdAt, updatedAt } = doc.metadata;

  const postUrl = "/" + ROUTES.COMPONENTS.slug + "/" + doc.slug;

  return {
    title: title + " - Haidev",
    description,
    alternates: { canonical: absoluteUrl(postUrl) },
    authors: CONFIG.SITE.authors,
    keywords: CONFIG.USER.keywords,
    icons: CONFIG.SITE.icons,
    creator: CONFIG.SITE.creator,
    publisher: CONFIG.SITE.publisher,
    openGraph: {
      locale: CONFIG.SITE.locale,
      type: "article",
      title,
      description,
      url: absoluteUrl(postUrl),
      siteName: CONFIG.SITE.name,
      publishedTime: createdAt ? new Date(createdAt).toISOString() : undefined,
      modifiedTime: updatedAt ? new Date(updatedAt).toISOString() : undefined,
      images: {
        url:
          (doc.metadata.image && absoluteUrl(doc.metadata.image)) ||
          absoluteUrl(
            `/images?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`,
          ),
        width: 1200,
        height: 630,
        alt: doc.metadata.title,
      },
    },
  };
}
function getPageJsonLd(doc: Doc): WithContext<TechArticle> {
  const { metadata } = doc;

  const postUrl = "/" + ROUTES.COMPONENTS.slug + "/" + doc.slug;

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": absoluteUrl(""),
    url: absoluteUrl(postUrl),
    headline: metadata.title,
    description: metadata.description,
    dateCreated: doc.metadata.createdAt
      ? new Date(doc.metadata.createdAt).toISOString()
      : undefined,
    datePublished: doc.metadata.createdAt
      ? new Date(doc.metadata.createdAt).toISOString()
      : undefined,
    dateModified: doc.metadata.updatedAt
      ? new Date(doc.metadata.updatedAt).toISOString()
      : undefined,
    author: { "@id": JSON_LD_ID.person },
    publisher: { "@id": JSON_LD_ID.person },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(postUrl),
    },
    isPartOf: {
      "@type": "CollectionPage",
      "@id": absoluteUrl("/components"),
      name: "Components - Công Hải",
      url: absoluteUrl("/components"),
    },
    image:
      (doc.metadata.image && absoluteUrl(doc.metadata.image)) ||
      absoluteUrl(
        `/images?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`,
      ),
  };
}

const Page = async ({ params }: PageProps<"/components/[slug]">) => {
  const { slug } = await params;

  const doc = await getComponentBySlug(slug);

  if (!doc) {
    return notFound();
  }
  const toc = getTableOfContents(doc.content);

  const { metadata, content } = doc;

  return (
    <>
      <JsonLdScript data={getPageJsonLd(doc)} />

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
            name: doc.metadata.title,
            href: "/components/" + doc.slug,
          },
        ])}
      />

      <div className="mb-4 flex items-center justify-between gap-4">
        <Button
          variant="link"
          size="sm"
          nativeButton={false}
          className="h-7 gap-2 border-none px-0 text-sm tracking-wider text-muted-foreground hover:text-primary hover:no-underline"
          render={
            <Link href={ROUTES.COMPONENTS.url}>
              <ArrowLeftIcon />
              Components
            </Link>
          }
        />
        <DocActions doc={doc} dict={uiCopy.common.docActions} />
      </div>
      <section className="mb-4 space-y-4">
        <h1
          data-slot="doc-title"
          className="text-3xl font-semibold text-primary line-clamp-2 text-ellipsis"
        >
          {metadata.title}
        </h1>
        <p className="text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
          {metadata.description}
        </p>
      </section>

      <ComponentGuide slug={slug} title={metadata.title} />

      <MDX code={content} />

      <div className="fixed top-33 right-4 z-50 hidden 2xl:block">
        <ComponentDetailLineNav
          items={toc.map((item) => ({
            title: item.title?.toString() || "Untitled",
            href: item.url,
          }))}
        />
      </div>
    </>
  );
};
export default Page;
