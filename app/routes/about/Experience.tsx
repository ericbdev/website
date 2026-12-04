import { bulletText, type Company } from "~/data/profile";

const years = (period: string) => (period.match(/\d{4}/g) ?? []).map(Number);

// Companies, each with its roles on a hairline rail. Companies marked
// `cvCondensed` share one "Earlier roles" block, one entry each, as the CV
// prints them (.claude/skills/cv-cover-letter/render.mjs).
export function Experience({ companies }: { companies: Company[] }) {
  const recent = companies.filter((c) => !c.cvCondensed);
  const earlier = companies.filter((c) => c.cvCondensed);
  const earlierYears = earlier.flatMap((c) => years(c.period));

  return (
    <div className="flex flex-col gap-10">
      {recent.map(({ company, period, note, roles }) => (
        <div key={company}>
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h3 className="text-xl font-normal font-display">{company}</h3>
              {note && <p className="mt-1 text-sm text-gray-500">{note}</p>}
            </div>
            <span className="text-sm text-gray-500">{period}</span>
          </div>
          <div className="flex flex-col gap-6 pl-4 border-l border-gray-100">
            {roles.map((role) => (
              <div key={role.title}>
                <div className="flex items-baseline justify-between mb-2">
                  <p className="font-medium text-gray-800">{role.title}</p>
                  {role.period && (
                    <span className="text-sm text-gray-500">{role.period}</span>
                  )}
                </div>
                <ul className="flex flex-col gap-2">
                  {role.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className="text-sm text-gray-600 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-accent-base"
                    >
                      {bulletText(bullet)}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ))}

      {earlier.length > 0 && (
        <div>
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-xl font-normal font-display">Earlier roles</h3>
            <span className="text-sm text-gray-500">
              {Math.min(...earlierYears)} – {Math.max(...earlierYears)}
            </span>
          </div>
          <ul className="flex flex-col gap-3 pl-4 border-l border-gray-100">
            {earlier.map(({ company, period, roles }) => (
              <li
                key={company}
                className="text-sm text-gray-600 leading-relaxed pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-accent-base"
              >
                <span className="font-medium text-gray-800">{company}</span>,{" "}
                {period}:{" "}
                {roles.flatMap((role) => role.bullets.map(bulletText)).join(" ")}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
