import fs from "fs";
import path from "path";
import { cache } from "react";
import matter from "gray-matter";
import { Doc, DocMetadata } from "@/types/document";
export const BLOGS_CATEGORY = "blogs";
export const COMPONENTS_CATEGORY = "components";
export const PROJECTS_CATEGORY = "projects";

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

function getMDXData(dir: string) {
  return [BLOGS_CATEGORY, COMPONENTS_CATEGORY, PROJECTS_CATEGORY].flatMap(
    (category) => {
      const categoryPath = path.join(dir, category);

      return getMDXFiles(categoryPath).map<Doc>((file) => {
        const { metadata, content } = readMDXFile(
          path.join(categoryPath, file),
        );

        const slug = path.basename(file, path.extname(file));

        return {
          metadata: { ...metadata, category },
          slug,
          content,
        };
      });
    },
  );
}

export const getAllDocs = cache(async () => {
  return getMDXData(path.join(process.cwd(), "contents"))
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
  const projects = await getDocsByCategory(PROJECTS_CATEGORY);
  return projects.find((doc) => doc.slug === slug);
}

export async function getBlogsBySlug(slug: string) {
  const blogs = await getDocsByCategory(BLOGS_CATEGORY);
  return blogs.find((doc) => doc.slug === slug);
}

export async function getComponentBySlug(slug: string) {
  const componentDocs = await getDocsByCategory(COMPONENTS_CATEGORY);
  return componentDocs.find((doc) => doc.slug === slug);
}

export async function getDocsByCategory(category: string) {
  const allDocs = await getAllDocs();
  return allDocs.filter((doc) => doc.metadata.category === category);
}

/** Blog posts — docs under the `blog/` content folder. */
export function getBlogPosts() {
  return getDocsByCategory(BLOGS_CATEGORY);
}

/** Component docs — docs under the `components/` content folder. */
export function getComponentDocs() {
  return getDocsByCategory(COMPONENTS_CATEGORY);
}

/** Project docs — docs under the `projects/` content folder. */
export function getProjectPosts() {
  return getDocsByCategory(PROJECTS_CATEGORY);
}

/** Get featured projects. */
export function getFeaturedProjects() {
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
