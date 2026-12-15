import type { Metadata } from "next";
import type { TechArticle, WithContext } from "schema-dts";
import Link from "next/link";
import { Download } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { CONFIG, ROUTES } from "@/constants/config";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import BackButton from "@/components/tools/back-button";
import LinkGithubButton from "@/components/projects/link-github-button";
import { absoluteUrl } from "@/lib/utils";
import {
  jsonLdBreadcrumbList,
  JsonLdScript,
} from "@/components/providers/JsonLdScript";
import { JSON_LD_ID } from "@/constants/json-ld";

const TITLE = "Components Introduction - Công Hải";
const DESCRIPTION =
  "The haidev registry is a collection of React components you can add to your project and customize.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    url: absoluteUrl("/components/introduction"),
    type: "website",
    title: CONFIG.SITE.title,
    description: CONFIG.USER.description,
    countryName: CONFIG.USER.address,
    siteName: CONFIG.SITE.name,
    locale: CONFIG.SITE.locale,
    images: [new URL(CONFIG.USER.banner, CONFIG.SITE.url).toString()],
  },
  keywords: CONFIG.USER.keywords,
  alternates: { canonical: absoluteUrl("/components/introduction") },
  icons: CONFIG.SITE.icons,
  authors: CONFIG.SITE.authors,
  creator: CONFIG.SITE.creator,
  publisher: CONFIG.SITE.publisher,
};

function getPageJsonLd(): WithContext<TechArticle> {
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": absoluteUrl("/components/introduction"),
    url: absoluteUrl("/components/introduction"),
    name: TITLE,
    headline: TITLE,
    description: DESCRIPTION,
    isPartOf: { "@id": JSON_LD_ID.website },
    about: { "@id": JSON_LD_ID.person },
    keywords: CONFIG.USER.keywords,
    image:
      CONFIG.USER.banner ||
      absoluteUrl(
        `/images?title=${encodeURIComponent("Components Introduction - Công Hải")}&description=${encodeURIComponent(DESCRIPTION)}`,
      ),
  };
}

export default function IntroductionPage() {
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
            name: "Introduction",
            href: "/components/introduction",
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
            Introduction
          </h1>
          <p className="text-base text-muted-foreground wrap-break-word text-wrap tracking-wide">
            The component registry is a collection of React components you can
            add to your project and customize.
          </p>
          <div className="flex gap-2">
            <Button
              nativeButton={false}
              render={
                <Link href="/components" className="mb-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-square-arrow-up-right-exit preview-icon"
                  >
                    <path d="M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" />
                    <path d="m21 3-9 9" />
                    <path d="M15 3h6v6" />
                  </svg>
                  Browse components
                </Link>
              }
            />
            <Button
              nativeButton={false}
              variant="outline"
              render={
                <Link href="/components/installation" className="mb-0">
                  <Download />
                  Installation guide
                </Link>
              }
            />
          </div>
        </header>
        <section className="mt-12 mb-6 space-y-3">
          <Heading as="h2" id="compatibility">
            <LetterSwapForward
              label={"Compatibility"}
              reverse={true}
              className="text-xl font-semibold text-primary justify-start"
            />
          </Heading>
          <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
            The registry currently supports the Base UI version of shadcn/ui.
            Radix UI projects are not supported yet.
          </p>
        </section>

        <section className="mt-12 mb-6 space-y-3">
          <Heading as="h2" id="principles">
            <LetterSwapForward
              label={"Principles"}
              reverse={true}
              className="text-xl font-semibold text-primary justify-start"
            />
          </Heading>
          <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
            This registry provides functional components. The main philosophy is
            you own the components and can customize its behaviors and styles to
            fit with your projects.
          </p>
        </section>

        <section className="mt-12 mb-6 space-y-3">
          <Heading as="h2" id="license">
            <LetterSwapForward
              label={"License"}
              reverse={true}
              className="text-xl font-semibold text-primary justify-start"
            />
          </Heading>
          <p className="text-base text-secondary-foreground/80 tracking-wide leading-loose">
            This project and all of its components are licensed under the MIT
            license. You can use them in your personal or commercial projects
            without any restrictions.
          </p>
          <LinkGithubButton
            href="https://github.com/trgcghai/haidev/blob/main/LICENSE"
            title="View License"
          />
        </section>
      </article>
    </>
  );
}
