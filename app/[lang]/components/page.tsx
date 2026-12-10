import Link from "next/link";
import { AudioLines, Film, Component } from "lucide-react";
import LetterSwapForward from "@/components/fancy/text/letter-swap-forward-anim";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { getComponentDocs } from "@/lib/documents";
import { locales } from "@/constants/dictionary";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ lang: string }> };

export const metadata = { title: "Components" };

export default async function ComponentsPage({ params }: Props) {
  const { lang } = await params;
  if (!locales.some((locale) => locale === lang)) notFound();
  const docs = await getComponentDocs("en");
  return (
    <section lang="en" aria-labelledby="components">
      <h1 id="components">
        <LetterSwapForward
          label="# Components"
          reverse
          className="text-lg md:text-2xl font-semibold w-fit text-primary"
        />
      </h1>
      <p className="my-4 text-sm sm:text-base text-muted-foreground tracking-wide">
        Preview React components, explore their source, and install them in your
        project.
      </p>
      <div className="relative -mx-1 py-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {docs.map(({ slug, metadata }) => {
            const Icon =
              slug === "audio-player"
                ? AudioLines
                : slug === "video-player"
                  ? Film
                  : Component;
            return (
              <Link
                key={slug}
                href={`/${lang}/components/${slug}`}
                className="rounded-xl p-2 transition-colors hover:bg-accent/30 focus-visible:outline-primary"
              >
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle>
                      <h2 className="flex items-center gap-2">
                        <Icon aria-hidden className="size-5 text-primary" />
                        {metadata.title}
                      </h2>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {metadata.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
