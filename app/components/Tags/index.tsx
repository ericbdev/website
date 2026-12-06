import cx from "classnames";

import { tag as tagClass } from "~/config/ui";

/** Outlined pills (DESIGN.md *Tag*). Real text, so the terms stay searchable. */
export function Tags({
  items,
  className,
  labelledBy,
}: {
  items: string[];
  className?: string;
  /** Id of the element that names the list, such as a skill group label. */
  labelledBy?: string;
}) {
  return (
    <ul aria-labelledby={labelledBy} className={cx("flex flex-wrap gap-2", className)}>
      {items.map((tag) => (
        <li key={tag} className={tagClass}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
