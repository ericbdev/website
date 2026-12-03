import cx from "classnames";
import { GitHub, Twitter, Linkedin } from "react-feather";

import { iconLink } from "~/config/ui";

// 44px icon links (DESIGN.md *Icon link*) around the small footer icons.
const iconClass = cx([iconLink, "text-gray-600", "hover:text-accent-base"]);

export function Footer() {
  return (
    <footer
      className={cx([
        "w-full",
        "border-t",
        "border-gray-100",
        "mt-auto",
        "py-3",
      ])}
    >
      <div
        className={cx([
          "layout--outer",
          "flex",
          "flex-row",
          "items-center",
          "justify-between",
          "gap-4",
        ])}
      >
        <p className="text-sm text-gray-600">
          &copy; {new Date().getFullYear()} Eric Bright
        </p>

        <div className="-mr-[13px] flex flex-row">
          <a
            href="https://github.com/ericbdev/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className={iconClass}
          >
            <GitHub size={18} color="currentColor" strokeWidth={1.5} />
          </a>
          <a
            href="https://twitter.com/ericbdev"
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter / X"
            className={iconClass}
          >
            <Twitter size={18} color="currentColor" strokeWidth={1.5} />
          </a>
          <a
            href="https://www.linkedin.com/in/eric-bright/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className={iconClass}
          >
            <Linkedin size={18} color="currentColor" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </footer>
  );
}
