import type { Metadata } from "next";
import Link from "next/link";
import { Download } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/config";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import BackButton from "@/components/tools/back-button";
import LinkGithubButton from "@/components/projects/link-github-button";

export const metadata: Metadata = {
  title: "Introduction - Components",
  description:
    "Explore React components for shadcn/ui projects built on Base UI.",
};

export default function IntroductionPage() {
  return (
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
          The component registry is a collection of React components you can add
          to your project and customize.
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
  );
}
