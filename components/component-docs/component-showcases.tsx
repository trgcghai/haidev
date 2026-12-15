import Link from "next/link";
import { PinIcon } from "lucide-react";
import { UsageExample } from "@/components/component-docs/usage-example";
import { cn } from "@/lib/utils";

export type ComponentShowcaseItemProps = {
  url: string;
  slug: string;
  name: string;
  description: string;
  pinned: boolean | null | undefined;
  className?: string;
};

export function ComponentShowcaseItem({
  url,
  slug,
  name,
  description,
  pinned,
  className,
}: ComponentShowcaseItemProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-2 transition-[background-color] ease-out hover:bg-accent/30 rounded-xl",
        className,
      )}
    >
      <div className="relative">
        <UsageExample name={slug} label={name} showCode={false} />
      </div>

      <Link href={url} className="flex flex-col gap-2 p-2 relative group">
        <h3 className="text-lg leading-tight font-medium text-balance text-ellipsis line-clamp-1 group-hover:text-primary">
          {name}
        </h3>

        <dl>
          <dd className="text-sm text-muted-foreground text-ellipsis line-clamp-2">
            {description}
          </dd>
        </dl>

        {pinned && (
          <div className="absolute md:top-2 bottom-2 right-2 flex items-center justify-center rounded-full text-muted-foreground h-fit">
            <PinIcon className="size-5 text-primary" />
          </div>
        )}
      </Link>
    </div>
  );
}
