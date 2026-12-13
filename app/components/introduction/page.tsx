import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, Download } from "lucide-react";
import { Heading } from "@/components/ui/heading";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/config";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";

export const metadata: Metadata = {
  title: "Introduction - Components",
  description:
    "Explore React components for shadcn/ui projects built on Base UI.",
};

export default function IntroductionPage() {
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
    </article>
  );
}
