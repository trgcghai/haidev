import { readFile } from "node:fs/promises";
import path from "node:path";
import { examples } from "@/registry/components/examples";
import { CodeBlock } from "./code-block";
import { ComponentPreview } from "./component-preview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export async function ExamplePreview({
  name,
  id,
}: {
  name: keyof typeof examples;
  id?: string;
}) {
  if (!Object.hasOwn(examples, name)) {
    return <p>Unknown component example: {name}</p>;
  }

  const Example = examples[name];
  const filename = name + ".tsx";
  const exampleCode = await readFile(
    path.join(process.cwd(), "registry/components/examples", filename),
    "utf8",
  );

  return (
    <section id={id} aria-label="Preview" className="mb-6">
      <Tabs defaultValue="preview">
        <TabsList aria-label={name}>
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
            filename={filename}
            language="tsx"
            code={exampleCode.replace("../components/", "@/components/")}
          />
        </TabsContent>
      </Tabs>
    </section>
  );
}
