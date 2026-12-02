import { bulletText, type Company } from "~/data/profile";

// Companies, each with its roles on a hairline rail.
export function Experience({ companies }: { companies: Company[] }) {
  return (
    <div className="flex flex-col gap-10">
      {companies.map(({ company, period, roles }) => (
        <div key={company}>
          <div className="flex items-baseline justify-between mb-4">
            <h3 className="text-xl font-normal font-display">{company}</h3>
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
    </div>
  );
}
