"use client";

import { useSyncExternalStore } from "react";
import { CopyButton } from "@/components/common/copy-button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function Snippet({ code }: { code: string }) {
  return (
    <div className="relative min-w-0 rounded-lg border bg-muted/40">
      <CopyButton
        variant="ghost"
        text={code}
        aria-label="Copy code"
        className="absolute right-2 top-2"
      />
      <pre className="max-h-96 overflow-auto p-4 pr-12 text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}

const subscribe = () => () => {};
export function Install({
  slug,
  sourceInstructions,
}: {
  slug: string;
  sourceInstructions: React.ReactNode;
}) {
  const origin = useSyncExternalStore(
    subscribe,
    () => window.location.origin,
    () => "https://haidev.id.vn",
  );
  const commands = {
    pnpm: "pnpm dlx",
    npm: "npx",
    yarn: "yarn dlx",
    bun: "bunx",
  };
  return (
    <Tabs defaultValue="cli">
      <TabsList aria-label="Installation method">
        <TabsTrigger value="cli">CLI</TabsTrigger>
        <TabsTrigger value="manual">Manual</TabsTrigger>
      </TabsList>
      <TabsContent value="cli" className="space-y-3 text-sm">
        <p>
          1. In a project initialized with shadcn/ui (Base UI, base-mira style),
          add @haidev to the registries in components.json.
        </p>
        <Snippet
          code={JSON.stringify(
            { registries: { "@haidev": origin + "/r/{name}.json" } },
            null,
            2,
          )}
        />
        <p>
          2. From the project root, run the command for your package manager.
        </p>
        <Tabs defaultValue="pnpm">
          <TabsList aria-label="Package manager">
            {Object.keys(commands).map((key) => (
              <TabsTrigger key={key} value={key}>
                {key}
              </TabsTrigger>
            ))}
          </TabsList>
          {Object.entries(commands).map(([key, command]) => (
            <TabsContent key={key} value={key}>
              <Snippet code={command + " shadcn@latest add @haidev/" + slug} />
            </TabsContent>
          ))}
        </Tabs>
      </TabsContent>
      <TabsContent value="manual">{sourceInstructions}</TabsContent>
    </Tabs>
  );
}
