import type { SkillGroup } from "~/data/profile";

// Skill groups as labelled rows of outlined tags.
export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <div className="flex flex-col gap-4">
      {groups.map(({ label, items }) => (
        <div
          key={label}
          className="flex flex-col sm:flex-row sm:items-start gap-2"
        >
          <span className="text-sm font-medium text-gray-500 w-28 shrink-0 pt-1">
            {label}
          </span>
          <ul className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <li
                key={skill}
                className="px-3 py-1 rounded-full border-[1.5px] border-accent-base text-accent-dark text-sm font-medium"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
