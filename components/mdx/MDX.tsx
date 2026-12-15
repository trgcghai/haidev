import { UsageExample } from "@/components/component-docs/usage-example";
import { CodeBlock } from "@/components/component-docs/code-block";
import { MDXRemote, type MDXRemoteProps } from "next-mdx-remote/rsc";
import Image, { ImageProps } from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Heading } from "@/components/ui/heading";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Code } from "@/components/ui/typography";
import Link from "next/link";
import { remarkHeading } from "fumadocs-core/mdx-plugins";
import rehypeExternalLinks from "rehype-external-links";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import LinkGithubButton from "@/components/projects/link-github-button";
import Carousel from "@/components/common/carousel";
import { cn } from "@/lib/utils";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Space } from "lucide-react";
import RequiredDot from "@/components/common/required-dot";

export const components: MDXRemoteProps["components"] = {
  h1: (props: React.ComponentProps<"h1">) => (
    <Heading
      as="h1"
      className="text-primary text-3xl font-extrabold mb-6"
      {...props}
    />
  ),
  h2: (props: React.ComponentProps<"h2">) => (
    <Heading
      as="h2"
      className="text-primary text-2xl font-semibold mb-4"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <Heading
      as="h3"
      className="text-primary text-xl font-semibold mb-3"
      {...props}
    />
  ),
  h4: (props: React.ComponentProps<"h4">) => (
    <Heading
      as="h4"
      className="text-primary text-base font-semibold mb-3"
      {...props}
    />
  ),
  h5: (props: React.ComponentProps<"h5">) => (
    <Heading
      as="h5"
      className="text-primary text-base font-semibold mb-2"
      {...props}
    />
  ),
  h6: (props: React.ComponentProps<"h6">) => (
    <Heading
      as="h6"
      className="text-primary text-sm font-semibold mb-2"
      {...props}
    />
  ),
  p: (props) => (
    <p
      className="md:text-base text-secondary-foreground/80 mb-6 text-wrap tracking-wide wrap-normal leading-loose"
      {...props}
    >
      {props.children}
    </p>
  ),
  Image: (props) => (
    <Image
      {...(props as ImageProps)}
      alt={props.alt}
      src={props.src}
      className={`mb-4 object-cover h-auto ${props.className}`}
      loading="eager"
      quality={100}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        "mb-6 max-w-full overflow-x-auto rounded-lg border bg-muted/50 p-4 font-mono text-sm leading-relaxed whitespace-pre text-foreground",
        "[&>code]:rounded-none [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }) => (
    <Code
      className={cn(
        "rounded bg-muted px-1.5 py-0.5 font-mono text-[0.875em] tracking-normal text-foreground",
        className,
      )}
      {...props}
    />
  ),
  table: Table,
  thead: TableHeader,
  tbody: TableBody,
  tr: TableRow,
  th: (props) => (
    <TableHead {...props}>
      <p className="text-secondary-foreground font-semibold md:text-base">
        {props.children}
      </p>
    </TableHead>
  ),
  td: (props) => (
    <TableCell {...props}>
      <p className="text-secondary-foreground/80 md:text-base">
        {props.children}
      </p>
    </TableCell>
  ),
  a: (props) => (
    <Link
      {...props}
      className="hover:text-primary hover:underline underline-offset-4"
    />
  ),
  ul: (props) => <ul className="list-disc list-inside mb-6" {...props} />,
  ol: (props) => <ol className="list-decimal list-inside mb-6" {...props} />,
  li: (props) => (
    <li className="text-secondary-foreground/80 mb-2" {...props}>
      <span className="md:text-base wrap-break-word text-wrap tracking-wide">
        {props.children}
      </span>
    </li>
  ),
  UsageExample,
  CodeBlock,
  Kbd: (props) => <Kbd className="rounded-sm text-sm" {...props} />,
  KbdGroup,
  LinkGithubButton,
  Carousel,
  Steps: ({ className, ...props }: React.ComponentProps<"div">) => (
    <div
      className={cn(
        "relative md:ml-3 md:pl-7 prose-h3:text-base",
        "before:pointer-events-none before:absolute before:top-0 before:left-0 before:hidden before:h-full before:w-px before:-translate-x-1/2 before:bg-line before:md:flex",
        className,
      )}
      {...props}
    />
  ),
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => (
    <h3 className={cn("step font-medium", className)} {...props} />
  ),
  RequiredDot,
};

export const iconComponents: MDXRemoteProps["components"] = {
  LucideSpace: (props) => (
    <Space className="size-4" aria-hidden={true} {...props} />
  ),
  LucideArrowRight: (props) => (
    <ArrowRight className="size-4" aria-hidden={true} {...props} />
  ),
  LucideArrowLeft: (props) => (
    <ArrowLeft className="size-4" aria-hidden={true} {...props} />
  ),
  LucideArrowUp: (props) => (
    <ArrowUp className="size-4" aria-hidden={true} {...props} />
  ),
  LucideArrowDown: (props) => (
    <ArrowDown className="size-4" aria-hidden={true} {...props} />
  ),
};

const options: MDXRemoteProps["options"] = {
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkHeading],
    rehypePlugins: [
      [rehypeExternalLinks, { target: "_blank", rel: "nofollow noopener" }],
      rehypeSlug,
    ],
  },
};

const MDX = ({ code }: { code: string }) => {
  return (
    <MDXRemote
      source={code}
      components={{ ...components, ...iconComponents }}
      options={options}
    />
  );
};

export default MDX;
