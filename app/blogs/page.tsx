import { Metadata } from "next";
import { CONFIG, ROUTES } from "@/constants/config";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import { JSON_LD_ID } from "@/constants/json-ld";
import { BlogItem } from "@/components/blogs/blog-item";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { getBlogPosts } from "@/lib/documents";
import { Blog, WithContext } from "schema-dts";
import { absoluteUrl } from "@/lib/utils";
import { Doc } from "@/types/document";
import { uiCopy } from "@/lib/ui";

const DESCRIPTION =
  "Explore my blogs, where I share my thoughts, experiences, and insights on various topics.";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Blogs - Công Hải",
    description: DESCRIPTION,
    openGraph: {
      url: absoluteUrl("/blogs"),
      type: "website",
      title: CONFIG.SITE.title,
      description: CONFIG.USER.description,
      countryName: CONFIG.USER.address,
      siteName: CONFIG.SITE.name,
      locale: CONFIG.SITE.locale,
      images: [new URL(CONFIG.USER.banner, CONFIG.SITE.url).toString()],
    },
    keywords: CONFIG.USER.keywords,
    alternates: { canonical: "/blogs" },
    icons: CONFIG.SITE.icons,
    authors: CONFIG.SITE.authors,
    creator: CONFIG.SITE.creator,
    publisher: CONFIG.SITE.publisher,
  };
}

function getBlogJsonLd(posts: Doc[]): WithContext<Blog> {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": absoluteUrl("/blogs"),
    name: "Blogs - Công Hải",
    description: DESCRIPTION,
    url: absoluteUrl("/blogs"),
    isPartOf: { "@id": JSON_LD_ID.website },
    about: { "@id": JSON_LD_ID.person },
    keywords: CONFIG.USER.keywords,
    mainEntity: {
      "@type": "ItemList",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": absoluteUrl(`/blogs/${post.slug}`),
      headline: post.metadata.title,
      url: absoluteUrl(`/blogs/${post.slug}`),
      datePublished: new Date(post.metadata.createdAt).toISOString(),
      dateCreated: new Date(post.metadata.createdAt).toISOString(),
      dateModified: new Date(post.metadata.updatedAt).toISOString(),
      description: post.metadata.description,
      publisher: { "@id": JSON_LD_ID.person },
      author: { "@id": JSON_LD_ID.person },
      keywords: post.metadata.keywords
        ?.split(",")
        .map((keyword) => keyword.trim()),
      image:
        (post.metadata.image && absoluteUrl(post.metadata.image)) ||
        absoluteUrl(
          `/images?title=${encodeURIComponent(post.metadata.title)}&description=${encodeURIComponent(post.metadata.description)}`,
        ),
    })),
    image:
      CONFIG.USER.banner ||
      absoluteUrl(
        `/images?title=${encodeURIComponent("Blogs - Công Hải")}&description=${encodeURIComponent(DESCRIPTION)}`,
      ),
  };
}

const BlogListPage = async () => {
  const blogs = await getBlogPosts();

  const pinned = blogs.filter((b) => b.metadata.pinned);
  const notPinned = blogs.filter((b) => !b.metadata.pinned);

  return (
    <>
      <JsonLdScript data={getBlogJsonLd(blogs)} />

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
        ])}
      />

      <div className="">
        <h2 id="blogs">
          <LetterSwapForward
            label={`# ${uiCopy.pages.blogs.heading}`}
            reverse={true}
            className="text-lg md:text-2xl font-semibold w-fit text-primary"
          />
        </h2>
        <p className="my-4 text-sm sm:text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
          {uiCopy.pages.blogs.description}
        </p>

        <div className="relative py-4 -mx-1">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pinned.map((blog, index) => (
              <BlogItem
                key={blog.slug}
                index={index}
                url={`/${ROUTES.BLOGS.slug}/${blog.slug}`}
                title={blog.metadata.title}
                createdAt={blog.metadata.createdAt}
                pinned={blog.metadata.pinned}
                coverUrl={
                  blog.metadata.image ||
                  `/images?title=${encodeURIComponent(blog.metadata.title)}&description=${encodeURIComponent(blog.metadata.description)}`
                }
              />
            ))}
            {notPinned.map((blog, index) => (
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
        </div>
      </div>
    </>
  );
};

export default BlogListPage;
