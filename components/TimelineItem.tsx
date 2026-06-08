import React from "react";

export default function TimelineItem({ company, role, date, bullets }: any) {
  return (
    <article className="mb-6">
      <h3 className="text-lg font-semibold">{role} — {company}</h3>
      <time className="text-sm text-slate-500">{date}</time>
      <ul className="mt-2 list-disc list-inside">
        {bullets.map((b: string, i: number) => (
          <li key={i} className="text-slate-700">{b}</li>
        ))}
      </ul>
    </article>
  );
}
