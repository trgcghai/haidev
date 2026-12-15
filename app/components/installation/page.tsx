import type { Metadata } from "next";
import type { TechArticle, WithContext } from "schema-dts";
import { CodeBlock } from "@/components/component-docs/code-block";
import { Heading } from "@/components/ui/heading";
import config from "@/components.json";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { PackageManagerCommand } from "@/components/component-docs/package-manager-command";
import BackButton from "@/components/tools/back-button";
import { CONFIG, ROUTES } from "@/constants/config";
import { absoluteUrl } from "@/lib/utils";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import { JSON_LD_ID } from "@/constants/json-ld";

const TITLE = "Components Installation - Công Hải";
const DESCRIPTION =
  "Explore the registry and learn how to install components in your project.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    url: absoluteUrl("/components/installation"),
    type: "website",
    title: CONFIG.SITE.title,
    description: CONFIG.USER.description,
    countryName: CONFIG.USER.address,
    siteName: CONFIG.SITE.name,
    locale: CONFIG.SITE.locale,
    images: [new URL(CONFIG.USER.banner, CONFIG.SITE.url).toString()],
  },
  keywords: CONFIG.USER.keywords,
  alternates: { canonical: absoluteUrl("/components/installation") },
  icons: CONFIG.SITE.icons,
  authors: CONFIG.SITE.authors,
  creator: CONFIG.SITE.creator,
  publisher: CONFIG.SITE.publisher,
};

const registryExample = JSON.stringify(
  { registries: { "@haidev": config.registries["@haidev"] } },
  null,
  2,
);

function getPageJsonLd(): WithContext<TechArticle> {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": absoluteUrl("/components/installation"),
    url: absoluteUrl("/components/installation"),
    name: TITLE,
    headline: TITLE,
    description: DESCRIPTION,
    isPartOf: { "@id": JSON_LD_ID.website },
    about: { "@id": JSON_LD_ID.person },
    keywords: CONFIG.USER.keywords,
    image:
      CONFIG.USER.banner ||
      absoluteUrl(
        `/images?title=${encodeURIComponent("Components Installation - Công Hải")}&description=${encodeURIComponent(DESCRIPTION)}`,
      ),
  };
}

export default function InstallationPage() {
  return (
    <>
      <JsonLdScript data={getPageJsonLd()} />
      <JsonLdScript
        data={jsonLdBreadcrumbList([
          {
            name: "Home",
            href: "/",
          },
          {
            name: "Components",
            href: "/components",
          },
          {
            name: "Installation",
            href: "/components/installation",
          },
        ])}
      />
      <article>
        <BackButton label="Components" url={ROUTES.COMPONENTS.url} />
        <header className="mb-4 space-y-4">
          <h1
            data-slot="doc-title"
            className="text-3xl font-semibold text-primary line-clamp-2 text-ellipsis"
          >
            Installation
          </h1>
          <p className="text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
            Every components hass an installation instructions. You can add it
            to your projects by using the commands or manually copy the files.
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
            Choose a component and open its installation section. Run the
            command from your project root or follow the manual instructions.
            For example, to add the Audio Player:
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
            commands do the same thing, but the first one uses the registry
            entry you added in the first step. The second one uses the full URL
            to the component package.
          </p>
        </section>
      </article>
    </>
  );
}
