"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useIsMounted } from "@/hooks/use-is-mounted";
import { IconSwap } from "@/registry/components/components/icon-swap/icon-swap";

export default function IconSwapBasic({ className }: { className?: string }) {
  const mounted = useIsMounted();
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <IconSwap
      aria-label="Dark mode"
      className={className}
      pressed={isDark}
      disabled={!mounted}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      fromIcon={<Sun />}
      toIcon={<Moon />}
    />
  );
}
