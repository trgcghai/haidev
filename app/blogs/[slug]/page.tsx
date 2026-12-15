import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import MDX from "@/components/mdx/MDX";
import { JSON_LD_ID } from "@/constants/json-ld";
import { getBlogPosts, getBlogsBySlug, getGroupedBlogs } from "@/lib/documents";
import { absoluteUrl, formatDate } from "@/lib/utils";
import { Doc } from "@/types/document";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPosting, WithContext } from "schema-dts";
import { getTableOfContents } from "fumadocs-core/content/toc";
import Toc from "@/components/common/toc";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DocActions from "@/components/common/doc-actions";
import { CONFIG, ROUTES } from "@/constants/config";
import { uiCopy } from "@/lib/ui";
import Link from "next/link";
import { BlogItem } from "@/components/blogs/blog-item";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";

export async function generateStaticParams() {
  const docs = await getBlogPosts();
  return docs.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const doc = await getBlogsBySlug(slug);

  if (!doc) {
    return notFound();
  }

  const { title, description, createdAt, updatedAt } = doc.metadata;

  const postUrl = "/" + ROUTES.BLOGS.slug + "/" + doc.slug;

  return {
    title,
    description,
    alternates: {
      canonical: absoluteUrl(postUrl),
    },
    openGraph: {
      locale: CONFIG.SITE.locale,
      url: absoluteUrl(postUrl),
      type: "article",
      publishedTime: new Date(createdAt).toISOString(),
      modifiedTime: new Date(updatedAt).toISOString(),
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
    keywords: doc.metadata.keywords
      ?.split(",")
      .map((keyword) => keyword.trim())
      .concat(CONFIG.USER.keywords),
    icons: CONFIG.SITE.icons,
    authors: CONFIG.SITE.authors,
    creator: CONFIG.SITE.creator,
    publisher: CONFIG.SITE.publisher,
  };
}

function getPageJsonLd(doc: Doc): WithContext<BlogPosting> {
  const postUrl = "/" + ROUTES.BLOGS.slug + "/" + doc.slug;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": absoluteUrl(postUrl),
    headline: doc.metadata.title,
    description: doc.metadata.description,
    image:
      (doc.metadata.image && absoluteUrl(doc.metadata.image)) ||
      absoluteUrl(
        `/images?title=${encodeURIComponent(doc.metadata.title)}&description=${encodeURIComponent(doc.metadata.description)}`,
      ),
    url: absoluteUrl(postUrl),
    dateCreated: new Date(doc.metadata.createdAt).toISOString(),
    datePublished: new Date(doc.metadata.createdAt).toISOString(),
    dateModified: new Date(doc.metadata.updatedAt).toISOString(),
    author: { "@id": JSON_LD_ID.person },
    publisher: { "@id": JSON_LD_ID.person },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(postUrl),
    },
    keywords: doc.metadata.keywords
      ?.split(",")
      .map((keyword) => keyword.trim())
      .concat(CONFIG.USER.keywords)
      .join(","),
    isPartOf: {
      "@type": "Blog",
      "@id": absoluteUrl("/blogs"),
      name: "Blogs - Công Hải",
      url: absoluteUrl("/blogs"),
    },
  };
}

const Page = async ({ params }: PageProps<"/blogs/[slug]">) => {
  const { slug } = await params;
  const doc = await getBlogsBySlug(slug);

  if (!doc) {
    notFound();
  }

  const toc = getTableOfContents(doc.content);

  const grouped = await getGroupedBlogs(doc);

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
            name: "Blog",
            href: "/blogs",
          },
          {
            name: doc.metadata.title,
            href: `/blogs/${slug}`,
          },
        ])}
      />

      <div className="mb-4 flex items-center justify-between gap-4">
        <Button
          className="h-7 gap-2 border-none px-0 tracking-wider text-muted-foreground hover:text-primary hover:no-underline text-sm"
          variant="link"
          size="sm"
          nativeButton={false}
          render={
            <Link href="/blogs">
              <ArrowLeftIcon />
              {uiCopy.pages.blogs.heading}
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
          {doc.metadata.title}
        </h1>

        <section>
          <p className="text-base text-muted-foreground flex items-center gap-2 flex-wrap">
            {doc.metadata.tags?.split(",").map((tag) => (
              <Badge
                key={tag}
                variant="outline"
                className="text-base! text-muted-foreground capitalize"
              >
                # {tag.trim()}
              </Badge>
            ))}
          </p>
        </section>

        <p className="text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
          {doc.metadata.description}
        </p>
        <p className="text-sm text-muted-foreground capitalize">
          {formatDate(doc.metadata.createdAt)}
        </p>
      </section>

      {doc.metadata.showToc && (
        <div className="mb-4">
          <Toc items={toc} title={uiCopy.common.toc} />
        </div>
      )}

      <MDX code={doc.content} />

      {grouped && grouped.length > 0 && (
        <section className="mt-12">
          <h3 className="text-2xl font-bold text-primary" id="related-blogs">
            <LetterSwapForward
              label={uiCopy.common.relatedBlogs}
              reverse={true}
              className="md:text-2xl font-bold md:w-fit text-[14px] w-full"
            />
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {grouped.map((blog, index) => (
              <BlogItem
                key={blog.slug}
                index={index}
                url={`/${ROUTES.BLOGS.slug}/${blog.slug}`}
                title={blog.metadata.title}
                pinned={blog.metadata.pinned}
                createdAt={blog.metadata.createdAt}
                coverUrl={
                  blog.metadata.image ||
                  `/images?title=${encodeURIComponent(blog.metadata.title)}&description=${encodeURIComponent(blog.metadata.description)}`
                }
              />
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default Page;
