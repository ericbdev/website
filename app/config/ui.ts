import cx from "classnames";

// Shared class strings for the DESIGN.md components, hoisted to module level
// so every page draws links and buttons, and their focus, the same way.

export const focusRing = cx([
  "focus-visible:outline",
  "focus-visible:outline-2",
  "focus-visible:outline-offset-2",
  "focus-visible:outline-accent-base",
]);

/** DESIGN.md *Text link*. */
export const textLink = cx([
  "text-accent-base",
  "hover:text-accent-dark",
  "underline",
  "underline-offset-2",
  "transition-colors",
  "duration-300",
  "rounded-sm",
  focusRing,
]);

/** DESIGN.md *Outline button*. */
export const outlineButton = cx([
  "inline-flex",
  "items-center",
  "justify-center",
  "gap-2",
  "min-h-[44px]",
  "px-6",
  "rounded-full",
  "border-[1.5px]",
  "border-accent-base",
  "text-accent-dark",
  "hover:bg-accent-base",
  "hover:text-white",
  "transition-colors",
  "duration-300",
  focusRing,
]);

/** DESIGN.md *Icon link*: a 44px circle around a small icon. */
export const iconLink = cx([
  "inline-flex",
  "items-center",
  "justify-center",
  "w-[44px]",
  "h-[44px]",
  "rounded-full",
  "transition-colors",
  "duration-300",
  focusRing,
]);
