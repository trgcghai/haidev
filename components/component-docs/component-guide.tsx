import { readFile } from "node:fs/promises";
import path from "node:path";
import { Install, Snippet } from "@/components/component-docs/install";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AudioExample from "@/registry/components/examples/audio-player-example";
import VideoExample from "@/registry/components/examples/video-player-example";
import registry from "@/registry.json";

const examples = {
  "audio-player": AudioExample,
  "video-player": VideoExample,
};

export default async function ComponentGuide({
  slug,
  title,
}: {
  slug: string;
  title: string;
}) {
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
        code: await readFile(
          path.join(
            process.cwd(),
            "registry/components/components",
            path.basename(file.path),
          ),
          "utf8",
        ),
      })),
  );

  return (
    <>
      <section id="preview" aria-label="Preview" className="mb-6">
        <Tabs defaultValue="preview">
          <TabsList aria-label={title}>
            <TabsTrigger className="p-2 text-sm" value="preview">
              Preview
            </TabsTrigger>
            <TabsTrigger className="p-2 text-sm" value="code">
              Code
            </TabsTrigger>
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
    </>
  );
}
