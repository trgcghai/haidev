"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { IconSwap } from "@/registry/components/components/icon-swap/icon-swap";
import { useIsMounted } from "@/hooks/use-is-mounted";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const themes = [
  { name: "light", icon: <Sun key="light" className="size-4" /> },
  { name: "dark", icon: <Moon className="size-4" /> },
  { name: "system", icon: <Monitor key="system" className="size-4" /> },
] as const;

interface ModeTogglerProps {
  system?: boolean;
  darkTooltip?: string;
  lightTooltip?: string;
}

export function ModeToggler({
  system = true,
  darkTooltip,
  lightTooltip,
}: ModeTogglerProps) {
  const { theme, setTheme } = useTheme();
  const mounted = useIsMounted();

  const currentIndex = themes.findIndex((item) => item.name === theme);
  const currentTheme = themes[currentIndex] ?? themes[2];

  const toggleTheme = () => {
    const nextIndex = (currentIndex + 1) % themes.length;

    if (!system && themes[nextIndex].name === "system") {
      setTheme(themes[(nextIndex + 1) % themes.length].name);
      return;
    }

    setTheme(themes[nextIndex].name);
  };

  if (!mounted) return null;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconSwap
            fromIcon={
              currentTheme.name === "system" ? themes[2].icon : themes[0].icon
            }
            toIcon={themes[1].icon}
            pressed={currentTheme.name === "dark"}
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            aria-label={`Current theme: ${currentTheme.name}`}
            className="text-xl"
          />
        }
      />
      <TooltipContent>
        <p className="capitalize">
          {currentTheme.name === "dark"
            ? darkTooltip
            : lightTooltip || currentTheme.name}
        </p>
      </TooltipContent>
    </Tooltip>
  );
}
