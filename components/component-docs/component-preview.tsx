import type { CSSProperties, ReactNode } from "react";
import {
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Alignment = "start" | "center" | "end";

export type ComponentPreviewProps = {
  children: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  horizontalAlign?: Alignment;
  verticalAlign?: Alignment;
  height?: CSSProperties["height"];
  minHeight?: CSSProperties["minHeight"];
  padding?: CSSProperties["padding"];
  overflow?: "auto" | "hidden" | "scroll";
  /** Let the demo fill the preview area instead of using its intrinsic width. */
  fullWidth?: boolean;
  className?: string;
  previewClassName?: string;
};

export function ComponentPreview({
  children,
  title,
  description,
  actions,
  horizontalAlign = "center",
  verticalAlign = "center",
  height,
  minHeight,
  padding,
  overflow = "auto",
  fullWidth = false,
  className,
  previewClassName,
}: ComponentPreviewProps) {
  return (
    <div
      data-slot="component-preview"
      className={cn(
        "w-full min-w-0 max-w-full rounded-xl border bg-background",
        className,
      )}
    >
      {(title || description || actions) && (
        <CardHeader className="border-b px-4 py-3 [--card-spacing:0.75rem]">
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
          {actions && <CardAction>{actions}</CardAction>}
        </CardHeader>
      )}
      <div
        data-slot="preview-area"
        className={cn(
          "flex min-w-0 rounded-[inherit] p-4 sm:p-6",
          height === undefined &&
            minHeight === undefined &&
            "min-h-64 sm:min-h-80",
          previewClassName,
        )}
        style={{
          height,
          minHeight,
          padding,
          overflow,
          justifyContent: `safe ${horizontalAlign}`,
          alignItems: `safe ${verticalAlign}`,
        }}
      >
        <div
          className={cn(
            "min-w-0 max-w-full flex items-center justify-center",
            fullWidth && "w-full",
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
