import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { CodeBlock } from "@/components/component-docs/code-block";
import { Heading } from "@/components/ui/heading";
import config from "@/components.json";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/config";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { PackageManagerCommand } from "@/components/component-docs/package-manager-command";

export const metadata: Metadata = {
  title: "Installation - Components",
  description:
    "Add the registry, install a component, and use it in your project.",
};

const registryExample = JSON.stringify(
  { registries: { "@haidev": config.registries["@haidev"] } },
  null,
  2,
);

export default function InstallationPage() {
  return (
    <article>
      <div className="mb-4 flex items-center justify-between gap-4">
        <Button
          variant="link"
          size="sm"
          nativeButton={false}
          className="h-7 gap-2 border-none px-0 text-sm tracking-wider text-muted-foreground hover:text-primary hover:no-underline"
          render={
            <Link href={ROUTES.COMPONENTS.url}>
              <ArrowLeftIcon />
              Components
            </Link>
          }
        />
      </div>
      <header className="mb-4 space-y-4">
        <h1
          data-slot="doc-title"
          className="text-3xl font-semibold text-primary line-clamp-2 text-ellipsis"
        >
          Installation
        </h1>
        <p className="text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
          Every components hass an installation instructions. You can add it to
          your projects by using the commands or manually copy the files.
        </p>
      </header>
      <section className="mt-12 mb-6 space-y-6">
        <Heading as="h2" id="add-the-registry">
          <LetterSwapForward
            label={"1. Add the registry"}
            reverse={true}
            className="text-xl font-semibold text-primary justify-start"
          />
        </Heading>
        <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
          In your project components.json, add the @haidev entry under
          registries. Keep your existing settings and registry entries.
        </p>
        <CodeBlock
          filename="components.json"
          language="json"
          code={registryExample}
        />
      </section>
      <section className="mt-12 mb-6 space-y-6">
        <Heading as="h2" id="install-a-component">
          <LetterSwapForward
            label={"2. Choose and install a component"}
            reverse={true}
            className="text-xl font-semibold text-primary justify-start"
          />
        </Heading>

        <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
          Choose a component and open its installation section. Run the command
          from your project root or follow the manual instructions. For example,
          to add the Audio Player:
        </p>

        <div className="space-y-2">
          <PackageManagerCommand
            command={"shadcn@latest add @haidev/audio-player"}
          />

          <PackageManagerCommand
            command={"shadcn@latest add https://haidev.id.vn/r/audio-player"}
          />
        </div>

        <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
          Replace the component name with the one you want to install. Both
          commands do the same thing, but the first one uses the registry entry
          you added in the first step. The second one uses the full URL to the
          component package.
        </p>
      </section>
    </article>
  );
}
