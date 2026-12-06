import cx from "classnames";
import type { MouseEvent } from "react";
import { Link, NavLink, useLocation } from "@remix-run/react";

import { TRIANGULATION_PATH } from "~/config/constants";
import { SELECTORS_HEADER } from "~/config/domSelectors";
import { LogoShort } from "~/components/Logo/LogoShort";
import { focusRing } from "~/config/ui";

const wrapperClassNames = cx([
  "sticky",
  "top-0",
  "right-0",
  "bottom-0",
  "left-0",
  "w-full",
  "bg-white",
  "z-masthead",
]);

const innerClassNames = cx(["layout--outer", "flex", "flex-row"]);

const listClassNames = cx([
  "flex",
  "flex-row",
  "items-end",
  "justify-end",
  "ml-auto",
  "-mr-1",
  "gap-1",
]);

// The active page gets a teal underline: a line, like the wordmark, not a
// filled pill. NavLink sets aria-current="page" on it as well.
// Each link is padded to a 44px-tall target for thumbs, with its text kept
// at the bottom so the words still sit on the logo's baseline.
const navLinkClassNames = ({ isActive }: { isActive: boolean }) =>
  cx([
    "inline-flex",
    "items-end",
    "min-h-[44px]",
    "px-1",
    "rounded-sm",
    "underline-offset-4",
    "decoration-[1.5px]",
    "transition-colors",
    "duration-300",
    "hover:text-accent-dark",
    focusRing,
    isActive && ["underline", "decoration-accent-base"],
  ]);

export function Header() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  // The triangulation exercise flies its own logo into this slot.
  const isLab = pathname === TRIANGULATION_PATH;

  // On the home page the logo link scrolls back to the top, which replays
  // the logo flight in reverse.
  const onLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isHome) return;
    event.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <header className={wrapperClassNames}>
      <nav aria-label="Main" className={innerClassNames}>
        <Link
          to="/"
          aria-label="Eric Bright, home"
          onClick={onLogoClick}
          className={cx(["rounded-sm", focusRing])}
        >
          <LogoShort
            aria-hidden
            dataAttrs={{ [SELECTORS_HEADER.NAV_LOGO]: "" }}
            className={cx([
              "block",
              "h-logo-eb",
              "w-logo-eb--short",
              isHome && "logo--await-flight",
              isLab && "invisible",
            ])}
          />
        </Link>
        <ul className={listClassNames}>
          <li>
            <NavLink to="/" className={navLinkClassNames}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={navLinkClassNames}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/projects" className={navLinkClassNames}>
              Projects
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
