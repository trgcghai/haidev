import { readFile } from "node:fs/promises";
import path from "node:path";
import { ComponentPreview } from "./component-preview";
import { CodeBlock } from "./code-block";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { examples } from "@/registry/components/examples/__index__";

interface UsageExampleProps {
  name: string;
  label: string;
  showCode?: boolean;
}

export async function UsageExample({
  name,
  label,
  showCode = true,
}: UsageExampleProps) {
  const { Component: Example, source } =
    examples[name as keyof typeof examples];

  const code = await readFile(path.resolve(source), "utf8");

  if (!showCode) {
    return (
      <ComponentPreview fullWidth>
        <Example />
      </ComponentPreview>
    );
  }

  return (
    <Tabs defaultValue="preview">
      <TabsList aria-label={label}>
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
          language="tsx"
          filename={path.basename(source)}
          code={code}
        />
      </TabsContent>
    </Tabs>
  );
}
