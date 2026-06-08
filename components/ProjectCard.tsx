import React from "react";

export default function ProjectCard({ title, desc, tech, href }: any) {
  return (
    <article className="border border-slate-200 p-4 rounded-md mb-4">
      <h4 className="text-md font-medium mb-1">{title}</h4>
      <p className="text-slate-700 mb-2">{desc}</p>
      <div className="text-sm text-slate-500 mb-2">{tech.join(" • ")}</div>
      {href && (
        <a className="text-sky-600 hover:underline" href={href} target="_blank" rel="noreferrer">View</a>
      )}
    </article>
  );
}
