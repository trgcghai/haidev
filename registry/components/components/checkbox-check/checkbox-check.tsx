import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export type CheckboxCheckProps = Omit<
  ComponentProps<"input">,
  "type" | "children" | "size"
>;

export function CheckboxCheck({ className, ...props }: CheckboxCheckProps) {
  return (
    <span className="relative inline-grid shrink-0 place-items-center align-middle">
      <input
        {...props}
        type="checkbox"
        className={cn(
          "peer col-start-1 row-start-1 m-0 size-[1.3em] cursor-pointer appearance-none rounded-[0.25em] [font-size:inherit] border border-input bg-background transition-colors checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none forced-colors:appearance-auto",
          className,
        )}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute size-3/4 text-primary-foreground [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-350 ease-out peer-checked:[stroke-dashoffset:0] peer-disabled:opacity-50 motion-reduce:transition-none forced-colors:hidden"
      >
        <path
          d="M4 12l5 5L20 6"
          pathLength="1"
          strokeDasharray="1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
