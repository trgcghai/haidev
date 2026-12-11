"use client";

import { PackageManagerCommand } from "./package-manager-command";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

export function Install({
  slug,
  sourceInstructions,
}: {
  slug: string;
  sourceInstructions: React.ReactNode;
}) {
  const command = "shadcn@latest add @haidev/" + slug;

  return (
    <Tabs defaultValue="cli">
      <TabsList aria-label="Installation method">
        <TabsTrigger className="p-3 text-sm" value="cli">
          Command
        </TabsTrigger>
        <TabsTrigger className="p-3 text-sm" value="manual">
          Manual
        </TabsTrigger>
      </TabsList>
      <TabsContent value="cli" className="space-y-4 text-sm mt-2">
        <PackageManagerCommand command={command} />
      </TabsContent>
      <TabsContent value="manual" className="text-sm mt-2">
        {sourceInstructions}
      </TabsContent>
    </Tabs>
  );
}
