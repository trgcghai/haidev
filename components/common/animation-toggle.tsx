"use client";

import { IconSwap } from "@/registry/components/components/icon-swap/icon-swap";
import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface AnimationToggleProps {
  animatingTooltip?: string;
  pausedTooltip?: string;
}

export function AnimationToggle({
  animatingTooltip = "Pause the background animation",
  pausedTooltip = "Play the background animation",
}: AnimationToggleProps) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    document.body.style.animationPlayState = isAnimating ? "running" : "paused";

    return () => {
      document.body.style.animationPlayState = "";
    };
  }, [isAnimating]);

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <IconSwap
            fromIcon={<Play />}
            toIcon={<Pause />}
            pressed={isAnimating}
            variant="outline"
            size="icon"
            onClick={() => setIsAnimating((prev) => !prev)}
            aria-label="Background animation"
            className="text-xl"
          />
        }
      />
      <TooltipContent side="bottom">
        <p>{isAnimating ? animatingTooltip : pausedTooltip}</p>
      </TooltipContent>
    </Tooltip>
  );
}
