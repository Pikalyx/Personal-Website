import React from "react";

export default function Header() {
  return (
    <nav className="sticky top-0 bg-white/60 backdrop-blur z-20">
      <div className="container mx-auto px-4 py-3 flex items-center justify-center gap-6">
        <a className="text-sm text-slate-700 hover:underline" href="#about">About</a>
        <a className="text-sm text-slate-700 hover:underline" href="#experience">Experience</a>
        <a className="text-sm text-slate-700 hover:underline" href="#projects">Projects</a>
        <a className="text-sm text-slate-700 hover:underline" href="#skills">Skills</a>
        <a className="text-sm text-slate-700 hover:underline" href="#contact">Contact</a>
      </div>
    </nav>
  );
}
