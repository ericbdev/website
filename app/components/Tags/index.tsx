import cx from "classnames";

/** Outlined pills (DESIGN.md *Tag*). Real text, so the terms stay searchable. */
export function Tags({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cx("flex flex-wrap gap-2", className)}>
      {items.map((tag) => (
        <li
          key={tag}
          className="px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
