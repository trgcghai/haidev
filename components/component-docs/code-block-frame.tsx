"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { FileCode2, ListOrdered, WrapText } from "lucide-react";
import { CopyButton } from "@/components/common/copy-button";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

export function CodeBlockFrame({
  code,
  filename,
  title,
  children,
  showLineNumbers = true,
  wrapLines = false,
  maxHeight = "28rem",
  className,
}: {
  code: string;
  filename?: string;
  title?: string;
  children: ReactNode;
  showLineNumbers?: boolean;
  wrapLines?: boolean;
  maxHeight?: CSSProperties["maxHeight"];
  className?: string;
}) {
  const [numbered, setNumbered] = useState(showLineNumbers);
  const [wrapped, setWrapped] = useState(wrapLines);
  const id = useId();
  const label = title || filename;
  const controls = (
    <div
      role="group"
      aria-label="Code controls"
      className="ml-auto flex shrink-0 items-center gap-1"
    >
      <Button
        variant="ghost"
        size="icon"
        aria-label="Show line numbers"
        title="Show line numbers"
        aria-pressed={numbered}
        aria-controls={id}
        onClick={() => setNumbered(!numbered)}
      >
        <ListOrdered />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        aria-label="Wrap lines"
        title="Wrap lines"
        aria-pressed={wrapped}
        aria-controls={id}
        onClick={() => setWrapped(!wrapped)}
      >
        <WrapText />
      </Button>
      <CopyButton variant="ghost" text={code} aria-label="Copy source code" />
    </div>
  );
  return (
    <div
      className={cn(
        "min-w-0 overflow-hidden rounded-lg border bg-muted/40",
        className,
      )}
    >
      {label && (
        <>
          <div className="flex items-center gap-2 px-3 py-1.5">
            <FileCode2
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground"
            />
            <span className="truncate font-mono text-xs">{label}</span>
            {controls}
          </div>
          <Separator />
        </>
      )}
      <div
        id={id}
        tabIndex={0}
        role="region"
        aria-label={label ? "Source code: " + label : "Source code"}
        style={{ maxHeight }}
        className={cn(
          "overflow-auto p-3 focus-visible:outline-ring focus-visible:-outline-offset-2 [&_pre]:m-0 [&_pre]:font-mono [&_pre]:text-sm [&_pre]:leading-6 [&_pre]:tracking-normal [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)",
          wrapped
            ? "[&_pre]:whitespace-pre-wrap [&_pre]:wrap-anywhere"
            : "[&_pre]:w-max [&_pre]:min-w-full [&_pre]:whitespace-pre",
          numbered &&
            "[&_code]:[counter-reset:line] [&_.line]:[counter-increment:line] [&_.line]:before:mr-4 [&_.line]:before:inline-block [&_.line]:before:min-w-5 [&_.line]:before:select-none [&_.line]:before:text-right [&_.line]:before:text-muted-foreground [&_.line]:before:content-[counter(line)]",
        )}
      >
        {children}
      </div>
      {!label && <div className="flex border-t px-2 py-1">{controls}</div>}
    </div>
  );
}
