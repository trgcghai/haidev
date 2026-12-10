import {
  bundledLanguages,
  bundledLanguagesAlias,
  codeToHtml,
  type BundledLanguage,
} from "shiki";
import type { CSSProperties } from "react";
import { CodeBlockFrame } from "./code-block-frame";

type CodeBlockProps = {
  code: string;
  language?: BundledLanguage | "text" | "plaintext";
  filename?: string;
  title?: string;
  showLineNumbers?: boolean;
  wrapLines?: boolean;
  maxHeight?: CSSProperties["maxHeight"];
  className?: string;
};

export async function CodeBlock({
  code,
  language = "text",
  ...props
}: CodeBlockProps) {
  const lang =
    Object.hasOwn(bundledLanguages, language) ||
    Object.hasOwn(bundledLanguagesAlias, language)
      ? language
      : "text";

  const html = await codeToHtml(code, {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    defaultColor: false,
    tabindex: false,
  });

  return (
    <CodeBlockFrame code={code} {...props}>
      {/* Shiki escapes source text before emitting its themed token spans. */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </CodeBlockFrame>
  );
}
