import React from "react";

export default function Hero({ name, tagline }: { name: string; tagline: string }) {
  return (
    <section id="hero" className="py-16 px-4 text-center">
      <h1 className="text-4xl font-bold">{name}</h1>
      <p className="mt-3 text-slate-600">{tagline}</p>
      <p className="mt-6">
        <a className="inline-block mr-4 px-4 py-2 bg-slate-900 text-white rounded hover:opacity-90" href="/resume.pdf" download>
          Download Resume
        </a>
        <a className="inline-block px-4 py-2 border rounded" href="#contact">Contact</a>
      </p>
    </section>
  );
}
