import React from "react";

export default function SkillsGrid({ skills }: { skills: Record<string, string[]> }) {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
      {Object.entries(skills).map(([group, items]) => (
        <div key={group}>
          <strong className="block text-sm text-slate-800 mb-2">{group}</strong>
          <ul className="list-disc list-inside text-slate-700">
            {items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
