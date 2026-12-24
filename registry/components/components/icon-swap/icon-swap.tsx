"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  isValidElement,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Button } from "@/components/ui/button";

export type IconSwapProps = Omit<
  ComponentProps<"button">,
  "children" | "aria-pressed"
> &
  Pick<ComponentProps<typeof Button>, "size" | "variant"> & {
    fromIcon: ReactNode;
    toIcon: ReactNode;
    pressed?: boolean;
  };

export function IconSwap({
  fromIcon,
  toIcon,
  pressed: controlledPressed,
  size = "icon",
  type = "button",
  onClick,
  "aria-label": label = "Toggle icon",
  ...props
}: IconSwapProps) {
  const [localPressed, setLocalPressed] = useState(false);
  const pressed = controlledPressed ?? localPressed;
  const icon = pressed ? toIcon : fromIcon;
  const reduceMotion = useReducedMotion();

  return (
    <Button
      {...props}
      size={size}
      type={type}
      aria-label={label}
      aria-pressed={pressed}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && controlledPressed === undefined) {
          setLocalPressed((previous) => !previous);
        }
      }}
    >
      <motion.span
        key={`${pressed}-${isValidElement(icon) ? (icon.key ?? "") : ""}`}
        aria-hidden="true"
        className="inline-flex"
        initial={reduceMotion ? false : { rotate: -55, scale: 0.6 }}
        animate={{ rotate: 0, scale: 1 }}
      >
        {icon}
      </motion.span>
    </Button>
  );
}
