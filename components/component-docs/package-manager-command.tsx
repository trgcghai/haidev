"use client";

import { useState } from "react";
import { CopyButton } from "@/components/common/copy-button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const managers = ["pnpm", "npm", "yarn", "bun"] as const;

export type PackageManager = (typeof managers)[number];

const runners: Record<PackageManager, { run: string; install: string }> = {
  pnpm: {
    run: "pnpm dlx",
    install: "pnpm add",
  },
  npm: {
    run: "npx",
    install: "npm install",
  },
  yarn: {
    run: "yarn dlx",
    install: "yarn add",
  },
  bun: {
    run: "bunx",
    install: "bun add",
  },
};

export function PackageManagerCommand({
  command,
  mode = "run",
}: {
  command: string;
  mode?: "run" | "install";
}) {
  const [selected, setSelected] = useState<PackageManager>("pnpm");

  return (
    <Tabs
      value={selected}
      onValueChange={(value) => setSelected(value as PackageManager)}
      className="min-w-0 gap-0 overflow-hidden rounded-lg border bg-muted/40"
    >
      <div className="flex items-center justify-between gap-2 px-2 py-1">
        <TabsList aria-label="Package manager" variant="line">
          {managers.map((manager) => (
            <TabsTrigger
              key={manager}
              value={manager}
              className="py-1 px-2 text-sm"
            >
              {manager}
            </TabsTrigger>
          ))}
        </TabsList>
        <CopyButton
          key={selected}
          variant="ghost"
          text={runners[selected][mode] + " " + command.trim()}
          aria-label={`Copy ${selected} command`}
        />
      </div>
      <Separator />
      {managers.map((manager) => (
        <TabsContent
          key={manager}
          value={manager}
          className="min-w-0 overflow-x-auto"
        >
          <pre className="w-max min-w-full p-3 font-mono text-sm leading-6 text-muted-foreground">
            <code>
              <span className="block">
                {runners[manager][mode] + " " + command.trim()}
              </span>
            </code>
          </pre>
        </TabsContent>
      ))}
    </Tabs>
  );
}
