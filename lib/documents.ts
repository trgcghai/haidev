import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";
import { Doc, DocMetadata } from "@/types/document";
import { lang } from "next/root-params";

function parseFrontmatter(fileContent: string) {
  const file = matter(fileContent);

  return {
    metadata: {
      ...file.data,
      showToc: file.data.showToc ?? true, // Default to true if not specified
      pinned: file.data.pinned ?? false, // Default to false if not specified
      hidden: file.data.hidden ?? false, // Default to false if not specified
      featured: file.data.featured ?? false, // Default to false if not specified
    } as DocMetadata,
    content: file.content,
  };
}

function getMDXFiles(dir: string) {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string) {
  const rawContent = fs.readFileSync(filePath, "utf-8");
  return parseFrontmatter(rawContent);
}

/**
 * Reads MDX docs from `dir`, grouping them by their immediate subfolder.
 * The subfolder name is the doc's category (e.g. `content/components/*.mdx`
 * yields docs with `category: "components"`), so category is derived from the
 * file location rather than declared in frontmatter. Files placed directly in
 * `dir` (e.g. shared `props.ts`) are ignored — only category folders are read.
 */
function getMDXData(dir: string) {
  const categoryDirs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory());

  return categoryDirs.flatMap((categoryDir) => {
    const category = categoryDir.name;
    const categoryPath = path.join(dir, category);

    return getMDXFiles(categoryPath).map<Doc>((file) => {
      const { metadata, content } = readMDXFile(path.join(categoryPath, file));

      const slug = path.basename(file, path.extname(file));

      return {
        metadata: { ...metadata, category },
        slug,
        content,
      };
    });
  });
}

export const getAllDocs = cache(async () => {
  const rootlang = await lang();
  return getMDXData(path.join(process.cwd(), "contents/" + rootlang))
    .filter((doc) => !doc.metadata.hidden)
    .sort((a, b) => {
      if (a.metadata.pinned && !b.metadata.pinned) return -1;
      if (!a.metadata.pinned && b.metadata.pinned) return 1;

      return (
        new Date(b.metadata.createdAt).getTime() -
        new Date(a.metadata.createdAt).getTime()
      );
    });
});

export const getAllDocsWithLang = cache(async (rootlang: string) => {
  return getMDXData(path.join(process.cwd(), "contents/" + rootlang))
    .filter((doc) => !doc.metadata.hidden)
    .sort((a, b) => {
      if (a.metadata.pinned && !b.metadata.pinned) return -1;
      if (!a.metadata.pinned && b.metadata.pinned) return 1;

      return (
        new Date(b.metadata.createdAt).getTime() -
        new Date(a.metadata.createdAt).getTime()
      );
    });
});

export async function getProjectBySlug(slug: string) {
  return getDocsByCategory(PROJECTS_CATEGORY).then((docs) =>
    docs.find((doc) => doc.slug === slug),
  );
}

export async function getBlogsBySlug(slug: string) {
  return getDocsByCategory(BLOGS_CATEGORY).then((docs) =>
    docs.find((doc) => doc.slug === slug),
  );
}

export async function getComponentBySlug(slug: string) {
  return getDocsByCategory(COMPONENTS_CATEGORY).then((docs) =>
    docs.find((doc) => doc.slug === slug),
  );
}

export async function getDocsByCategory(category: string, lang?: string) {
  if (lang) {
    return getAllDocsWithLang(lang).then((docs) =>
      docs.filter((doc) => doc.metadata.category === category),
    );
  }

  return getAllDocs().then((docs) =>
    docs.filter((doc) => doc.metadata.category === category),
  );
}

/** Categories derived from the contents' content subfolder. */
export const BLOGS_CATEGORY = "blogs";
export const PROJECTS_CATEGORY = "projects";
export const COMPONENTS_CATEGORY = "components";

/** Blog posts — docs under the `blog/` content folder. */
export async function getBlogPosts(lang?: string) {
  return getDocsByCategory(BLOGS_CATEGORY, lang);
}

/** Component docs — docs under the `components/` content folder. */
export async function getComponentDocs(lang?: string) {
  return getDocsByCategory(COMPONENTS_CATEGORY, lang);
}

/** Project docs — docs under the `projects/` content folder. */
export async function getProjectPosts(lang?: string) {
  return getDocsByCategory(PROJECTS_CATEGORY, lang);
}

/** Get featured projects. */
export async function getFeaturedProjects() {
  return getProjectPosts().then((docs) =>
    docs.filter((doc) => doc.metadata.featured),
  );
}

/** Get grouped blogs. */
export async function getGroupedBlogs(doc: Doc) {
  if (!doc.metadata.group) {
    return [];
  }

  return getBlogPosts().then((docs) =>
    docs
      .filter(
        (d) =>
          d.slug !== doc.slug &&
          d.metadata.group &&
          d.metadata.group === doc.metadata.group,
      )
      .slice(0, 3),
  );
}
