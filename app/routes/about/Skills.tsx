import { Tags } from "~/components/Tags";
import type { SkillGroup } from "~/data/profile";

// Skills in depth tiers: deep skills as outlined tags, working knowledge as
// plain muted text, so the weight on the page matches the depth.
export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="flex flex-col gap-4">
      {groups.map(({ label, items, plain }, i) => {
        const id = `about-skills-${i}`;
        return (
          <div
            key={label}
            className="flex flex-col sm:flex-row sm:items-start gap-2"
          >
            <p
              id={id}
              className="text-sm font-medium text-gray-500 w-36 shrink-0 pt-1"
            >
              {label}
            </p>
            {plain ? (
              <ul
                aria-labelledby={id}
                className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm text-gray-600"
              >
                {items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : (
              <Tags items={items} labelledBy={id} />
            )}
          </div>
        );
      })}
    </div>
  );
}
