import React from "react";

type Props = { title?: string; children: React.ReactNode };

export default function Layout({ title, children }: Props) {
  return (
    <div className="min-h-screen">
      <header />
      <main className="container mx-auto px-4 py-6 container-max">{children}</main>
      <footer />
    </div>
  );
}
