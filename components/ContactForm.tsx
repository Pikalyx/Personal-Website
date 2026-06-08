import React from "react";

export default function ContactForm({ email }: { email: string }) {
  return (
    <div>
      <p className="mb-3">Email: <a className="text-sky-600 hover:underline" href={`mailto:${email}`}>{email}</a></p>
      <form action={`mailto:${email}`} method="post" encType="text/plain" className="space-y-2">
        <label className="block">
          <span className="sr-only">Message</span>
          <textarea name="message" rows={4} className="w-full border rounded px-2 py-1" />
        </label>
        <button type="submit" className="px-4 py-2 bg-slate-900 text-white rounded">Send</button>
      </form>
    </div>
  );
}
