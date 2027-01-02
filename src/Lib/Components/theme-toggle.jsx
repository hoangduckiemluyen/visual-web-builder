"use client";;
import { Moon, Sun } from "lucide-react";
import * as React from "react";
import { cn } from "cn";

import { buttonVariants } from "@vwb/Lib/Components/UI/button";

export const ThemeToggle = ({
  variant = "outline",
  size = "icon",
  className,
  onClicked,
  dark,
  ...props
}) => {
  const [darks, setDark] = React.useState(false);

  return (
    <button
      type="button"
      onClick={() => {setDark((prev) => !prev)}}
      className={cn(buttonVariants({ variant, size }), className)}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      {...props}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      {size === "default" && (
        <span>{dark ? "Light mode" : "Dark mode"}</span>
      )}
    </button>
  );
};
