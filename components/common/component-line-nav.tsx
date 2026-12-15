"use client";
import { LineNav, type LineNavItem } from "@/components/common/line-nav";
import { usePathname } from "next/navigation";

const DEFAULT_ITEMS = [
  { title: "Introduction", href: "/components/introduction" },
  { title: "Installation", href: "/components/installation" },
  { title: "Showcase", href: "/components/showcase" },
];

const ComponentLineNav = ({ items }: { items: LineNavItem[] }) => {
  const pathname = usePathname();

  return (
    <div className="space-y-2">
      {[
        { label: "Getting started", links: DEFAULT_ITEMS },
        { label: "Components", links: items },
      ].map(({ label, links }) => (
        <div key={label}>
          <h2 className="text-sm font-semibold text-primary">{label}</h2>
          <LineNav
            ariaLabel={label}
            items={links}
            activeHref={pathname}
            scrollActiveIntoView={false}
          />
        </div>
      ))}
    </div>
  );
};

export default ComponentLineNav;
