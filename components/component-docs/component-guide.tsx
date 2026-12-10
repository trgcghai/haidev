import { readFile } from "node:fs/promises";
import path from "node:path";
import { Install } from "@/components/component-docs/install";
import { PackageManagerCommand } from "./package-manager-command";
import { CodeBlock } from "./code-block";
import { ComponentPreview } from "./component-preview";
import { ChevronRight, FileCode2 } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AudioExample from "@/registry/components/examples/audio-player-example";
import VideoExample from "@/registry/components/examples/video-player-example";
import registry from "@/registry.json";
import { cn } from "@/lib/utils";
import { Heading } from "@/components/ui/heading";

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
  const stepClassName = cn(
    "relative space-y-3 ps-9 pb-6 last:pb-0",
    "before:absolute before:start-0 before:top-0 before:grid before:size-6 before:place-items-center before:rounded-full before:border before:border-border before:bg-muted before:text-xs before:font-medium before:text-muted-foreground before:content-[counter(list-item)]",
    "after:absolute after:start-[calc(0.75rem-0.5px)] after:top-6 after:bottom-0 after:w-px after:bg-border",
  );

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
            <TabsTrigger className="p-3 text-sm" value="preview">
              Preview
            </TabsTrigger>
            <TabsTrigger className="p-3 text-sm" value="code">
              Code
            </TabsTrigger>
          </TabsList>
          <TabsContent value="preview">
            <ComponentPreview fullWidth>
              <Example />
            </ComponentPreview>
          </TabsContent>
          <TabsContent value="code">
            <CodeBlock
              filename={slug + "-demo.tsx"}
              language="tsx"
              code={exampleCode.replace("../components/", "@/components/")}
            />
          </TabsContent>
        </Tabs>
      </section>
      <section className="mb-6 space-y-3">
        <Heading
          as="h2"
          id="installation"
          className="text-2xl font-semibold text-primary"
        >
          Installation
        </Heading>
        <Install
          slug={slug}
          sourceInstructions={
            <ol role="list" className="list-none">
              {packages.length > 0 && (
                <li className={stepClassName}>
                  <p className="md:text-base text-secondary-foreground/80 mb-6 text-wrap tracking-wide wrap-normal leading-loose">
                    Install the package dependencies in your base-mira project.
                  </p>
                  <PackageManagerCommand
                    mode="install"
                    command={packages.join(" ")}
                  />
                </li>
              )}
              {dependencies.length > 0 && (
                <li className={stepClassName}>
                  <p className="md:text-base text-secondary-foreground/80 mb-6 text-wrap tracking-wide wrap-normal leading-loose">
                    Add the required shadcn/ui components.
                  </p>
                  <PackageManagerCommand
                    command={`shadcn@latest add ${dependencies.join(" ")}`}
                  />
                </li>
              )}
              <li className={stepClassName}>
                <p className="md:text-base text-secondary-foreground/80 mb-6 text-wrap tracking-wide wrap-normal leading-loose">
                  Copy these files into your project and import the component
                  where you need it.
                </p>
                {sources.map((source) => (
                  <Collapsible
                    key={source.name}
                    defaultOpen
                    className="min-w-0 overflow-hidden rounded-lg border bg-muted/40"
                  >
                    <CollapsibleTrigger className="group flex w-full items-center gap-2 px-3 py-2 text-left hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring">
                      <FileCode2
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                      <span className="truncate font-mono text-xs">
                        {source.name}
                      </span>
                      <ChevronRight
                        aria-hidden
                        className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-aria-expanded:rotate-90 motion-reduce:transition-none"
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-200 ease-in-out data-starting-style:h-0 data-starting-style:opacity-0 data-ending-style:h-0 data-ending-style:opacity-0 motion-reduce:transition-none">
                      <CodeBlock
                        className="rounded-none border-0 border-t bg-transparent"
                        language="tsx"
                        code={source.code}
                      />
                    </CollapsibleContent>
                  </Collapsible>
                ))}
              </li>
            </ol>
          }
        />
      </section>
    </>
  );
}
