"use client";
import type { UiCopy } from "@/lib/ui-copy";
import HomeLineNav from "@/components/common/home-line-nav";
import { usePathname } from "next/navigation";

const LineNavProvider = ({ dict }: { dict: UiCopy["lineNav"] }) => {
  const name = usePathname();

  if (name === "/") {
    return <HomeLineNav dict={dict} />;
  }

  return null;
};

export default LineNavProvider;
