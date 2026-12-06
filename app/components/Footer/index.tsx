import cx from "classnames";
import { GitHub, Twitter, Linkedin } from "react-feather";

import { iconLink } from "~/config/ui";
import { useSite } from "~/hooks/useSite";

// 44px icon links (DESIGN.md *Icon link*) around the small footer icons.
const iconClass = cx([iconLink, "text-gray-600", "hover:text-accent-base"]);

export function Footer() {
  // From the profile, so the footer and the About links can't disagree.
  const site = useSite();
  if (!site) return null;
  const { github, twitter, linkedin } = site.links;
  const footerLinks = [
    { ...github, Icon: GitHub },
    { ...twitter, Icon: Twitter },
    { ...linkedin, Icon: Linkedin },
  ];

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
        {/* The CDN can serve a page rendered last year for a while after
            1 January, so the client's year may differ from the HTML's. */}
        <p className="text-sm text-gray-600" suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {site.name}
        </p>

        {/* -13px = (44px target - 18px icon) / 2: the last icon, not its
            target, lines up with the content edge. */}
        <div className="-mr-[13px] flex flex-row">
          {footerLinks.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className={iconClass}
            >
              <Icon size={18} color="currentColor" strokeWidth={1.5} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
