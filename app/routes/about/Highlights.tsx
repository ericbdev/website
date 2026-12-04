import type { Highlight } from "~/data/profile";

// Outcome cards: a light numeral, the outcome, and the role it came from.
export function Highlights({ items }: { items: Highlight[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {items.map(({ figure, line, role }) => (
        <li key={figure} className="rounded-lg border-[1.5px] border-gray-300 p-6">
          <p className="font-display font-light leading-tight text-4xl text-gray-800">
            {figure}
          </p>
          <p className="mt-2 text-base leading-relaxed text-gray-600">{line}</p>
          <p className="mt-3 text-sm text-gray-500">{role}</p>
        </li>
      ))}
    </ul>
  );
}
