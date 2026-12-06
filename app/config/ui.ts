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

/** DESIGN.md *Card*: the one outline every card wears. */
export const card = cx(["rounded-lg", "border-[1.5px]", "border-gray-300", "p-6"]);

/** A card that links somewhere: the border turns teal on hover. */
export const cardHover = cx([
  "transition-colors",
  "duration-300",
  "hover:border-accent-base",
]);

/** DESIGN.md *Tag*: an outlined pill. */
export const tag = cx([
  "px-3",
  "py-1",
  "rounded-full",
  "border-[1.5px]",
  "border-accent-base",
  "text-accent-dark",
  "text-sm",
  "font-medium",
]);

/** The centred column every content page sits in; pages add their own py. */
export const pageShell = cx(["mx-auto", "w-full", "max-w-screen-lg", "px-4"]);

/** A page's light display h1, as on About and Projects. */
export const pageTitle = cx([
  "leading-tight",
  "text-5xl",
  "md:text-6xl",
  "font-light",
  "font-display",
]);

/** A section's h2: light and teal, never bold. */
export const sectionTitle = cx([
  "text-2xl",
  "font-light",
  "font-display",
  "text-accent-dark",
]);
