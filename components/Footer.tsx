import React from "react";

export default function Footer() {
  return (
    <footer className="mt-10 pt-6 border-t border-slate-100">
      <div className="text-center text-sm text-slate-600">© {new Date().getFullYear()} Your Name</div>
    </footer>
  );
}
