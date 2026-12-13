"use client";

import { memo, useEffect, useRef } from "react";
import * as m from "motion/react-m";

import { cn } from "@/lib/utils";
import Link from "next/link";

const lineVariants = {
  normal: { width: 10 },
  active: { width: 15 },
  hover: { width: 15 },
};

export type LineNavItem = {
  title: string;
  href: string;
};

export type LineNavProps = {
  ariaLabel?: string;
  className?: string;
  /** @fumadocsHref #linenavitem */
  items: LineNavItem[];
  /** Href of the active item. */
  activeHref?: string;
  /** Scroll the active item into view on mount. */
  scrollActiveIntoView?: boolean;
  /** Called when an item is clicked. */
  onItemClick?: (
    item: LineNavItem,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => void;
  /** Align the line nav to the left or right. */
  align?: "left" | "right";
};

export function LineNav({
  ariaLabel,
  className,
  items,
  activeHref,
  scrollActiveIntoView = true,
  onItemClick,
  align = "left",
}: LineNavProps) {
  const activeItemRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (scrollActiveIntoView) {
      activeItemRef.current?.scrollIntoView({ block: "center" });
    }
  }, [scrollActiveIntoView]);

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "flex flex-col gap-2 py-5.25",
        align === "right" && "items-end",
        className,
      )}
      style={
        {
          "--line-nav-width": `${lineVariants.normal.width}px`,
        } as React.CSSProperties
      }
    >
      {items.map((item, index) => {
        const isActive = item.href === activeHref;

        return (
          <LineNavItem
            key={item.href}
            align={align}
            ref={isActive ? activeItemRef : undefined}
            title={item.title}
            href={item.href}
            active={isActive}
            isLast={index === items.length - 1}
            onClick={
              onItemClick ? (event) => onItemClick(item, event) : undefined
            }
          />
        );
      })}
    </nav>
  );
}

const MotionLink = m.create(Link);

const LineNavItem = memo(function LineNavItem({
  ref,
  title,
  href,
  active = false,
  isLast = false,
  onClick,
  align = "left",
}: {
  ref?: React.Ref<HTMLAnchorElement>;
  title: string;
  href: string;
  active?: boolean;
  isLast?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  align?: "left" | "right";
}) {
  return (
    <>
      {/*
        Rendered as a plain anchor to stay framework-agnostic. For client-side
        navigation in Next.js, swap `m.a` for `m.create(Link)`
        (import Link from "next/link").
      */}
      <MotionLink
        ref={ref}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group relative flex h-px w-full items-center gap-3 after:absolute after:top-1/2 after:left-0 after:size-full after:-translate-y-1/2 after:p-3.5",
          align === "right" && "flex-row-reverse text-right",
        )}
        href={href}
        initial={false}
        animate={active ? "active" : "normal"}
        whileHover="hover"
        onClick={onClick}
      >
        <m.span
          className="block h-px shrink-0 bg-foreground/20 transition-[background-color] ease-out group-hover:bg-foreground group-aria-[current=page]:bg-foreground"
          variants={lineVariants}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        />
        <span className="text-sm whitespace-nowrap text-muted-foreground transition-[color] ease-out group-hover:text-foreground group-aria-[current=page]:text-foreground">
          {title}
        </span>
      </MotionLink>

      {!isLast && (
        <>
          <span className="block h-px w-(--line-nav-width) bg-foreground/20" />
          <span className="block h-px w-(--line-nav-width) bg-foreground/20" />
        </>
      )}
    </>
  );
});
