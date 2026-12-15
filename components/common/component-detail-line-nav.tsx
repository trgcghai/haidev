"use client";
import { LineNav } from "@/components/common/line-nav";
import { useState } from "react";

const DEFAULT_ITEMS = [
  {
    title: "Preview",
    href: "#preview",
  },
  {
    title: "Installation",
    href: "#installation",
  },
];

const ComponentDetailLineNav = ({
  items,
}: {
  items: { title: string; href: string }[];
}) => {
  const [activeHref, setActiveHref] = useState("#examples");

  return (
    <LineNav
      align="right"
      items={[...DEFAULT_ITEMS, ...items]}
      activeHref={activeHref}
      scrollActiveIntoView={false}
      onItemClick={(item) => setActiveHref(item.href)}
    />
  );
};

export default ComponentDetailLineNav;
