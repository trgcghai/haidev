import { readFile } from "node:fs/promises";
import path from "node:path";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getComponentDocs } from "@/lib/documents";
import { locales } from "@/constants/dictionary";
import MDX from "@/components/mdx/MDX";
import { Install, Snippet } from "@/components/component-docs/install";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AudioExample from "@/registry/components/examples/audio-player-example";
import VideoExample from "@/registry/components/examples/video-player-example";
import registry from "@/registry.json";
import { ArrowLeftIcon } from "lucide-react";
import { getTableOfContents } from "fumadocs-core/content/toc";
import { getDictionary } from "@/app/[lang]/dictionaries";
import DocActions from "@/components/common/doc-actions";
import Toc from "@/components/common/toc";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

const examples = { "audio-player": AudioExample, "video-player": VideoExample };
type Props = { params: Promise<{ lang: string; slug: string }> };
async function getArticle(lang: string, slug: string) {
  if (
    !locales.some((locale) => locale === lang) ||
    !Object.hasOwn(examples, slug)
  )
    notFound();
  const docs = await getComponentDocs("en");
  return docs.find((doc) => doc.slug === slug) ?? notFound();
}
export async function generateStaticParams() {
  return Object.keys(examples).map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { lang, slug } = await params;
  const { metadata } = await getArticle(lang, slug);
  return {
    title: metadata.title,
    description: metadata.description,
    alternates: { canonical: `/${lang}/components/${slug}` },
  };
}

export default async function ComponentPage({ params }: Props) {
  const { lang, slug } = await params;
  const [doc, dict] = await Promise.all([
    getArticle(lang, slug),
    getDictionary("en"),
  ]);
  const { metadata, content } = doc;
  const toc = getTableOfContents(`## Preview\n\n## Installation\n\n${content}`);
  const Example = examples[slug as keyof typeof examples];
  const exampleCode = await readFile(
    path.join(
      process.cwd(),
      "registry/components/examples",
      slug + "-example.tsx",
    ),
    "utf8",
  );
  const item = registry.items.find((item) => item.name === slug)!;
  const files = registry.items.filter(
    (entry) =>
      entry.name === slug ||
      item.registryDependencies?.includes("@haidev/" + entry.name),
  );
  const dependencies = [
    ...new Set(
      files
        .flatMap((entry) => entry.registryDependencies ?? [])
        .filter((name) => !name.startsWith("@haidev/")),
    ),
  ];
  const packages = [
    ...new Set(files.flatMap((entry) => entry.dependencies ?? [])),
  ];
  const sources = await Promise.all(
    files
      .flatMap((entry) => entry.files)
      .map(async (file) => ({
        name: path.basename(file.path),
        code: await readFile(path.join(process.cwd(), file.path), "utf8"),
      })),
  );
  return (
    <article lang="en" className="min-w-0">
      <div className="mb-4 flex items-center justify-between gap-4">
        <Button
          variant="link"
          size="sm"
          nativeButton={false}
          className="h-7 gap-2 border-none px-0 text-sm tracking-wider text-muted-foreground hover:text-primary hover:no-underline"
          render={
            <Link href={`/${lang}/components`}>
              <ArrowLeftIcon />
              Components
            </Link>
          }
        />
        <DocActions
          doc={doc}
          dict={dict.common.docActions}
          sharePath={`/${lang}/components/${slug}`}
        />
      </div>
      <header className="mb-4 space-y-4">
        <h1
          data-slot="doc-title"
          className="text-3xl font-semibold text-primary"
        >
          {metadata.title}
        </h1>
        <p className="text-base tracking-wide text-muted-foreground">
          {metadata.description}
        </p>
        <time
          className="block text-sm text-muted-foreground"
          dateTime={metadata.createdAt}
        >
          {formatDate(metadata.createdAt, "en")}
        </time>
      </header>
      <div className="mb-4">
        <Toc items={toc} title={dict.common.toc} />
      </div>
      <section id="preview" aria-label="Preview" className="mb-6">
        <Tabs defaultValue="preview">
          <TabsList aria-label={metadata.title}>
            <TabsTrigger value="preview">Preview</TabsTrigger>
            <TabsTrigger value="code">Example code</TabsTrigger>
          </TabsList>
          <TabsContent value="preview">
            <Example />
          </TabsContent>
          <TabsContent value="code">
            <Snippet
              code={exampleCode
                .replace("../components/", "@/components/")
                .trim()}
            />
          </TabsContent>
        </Tabs>
      </section>
      <section className="mb-6 space-y-3">
        <h2 id="installation" className="text-2xl font-semibold text-primary">
          Installation
        </h2>
        <Install
          slug={slug}
          sourceInstructions={
            <div className="space-y-3 text-sm">
              <p>
                In a base-mira shadcn/ui project, install these packages and
                components with npm or the equivalent commands.
              </p>
              <Snippet
                code={`npm install ${packages.join(" ")}\nnpx shadcn@latest add ${dependencies.join(" ")}`}
              />
              <p>
                Save these files together in the directory mapped to
                @/components. Adjust the imports if your project uses a
                different alias.
              </p>
              {sources.map((source) => (
                <details key={source.name}>
                  <summary className="cursor-pointer py-1 font-mono">
                    {source.name}
                  </summary>
                  <Snippet code={source.code.trim()} />
                </details>
              ))}
            </div>
          }
        />
      </section>
      <div className="min-w-0 [&_pre]:overflow-x-auto">
        <MDX code={content} />
      </div>
    </article>
  );
}
