"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { FormEvent, useState } from "react";

export function ContactForm() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!token) return setStatus("Please complete the verification challenge.");
    setBusy(true); setStatus("");
    const form = new FormData(event.currentTarget);
    form.set("turnstileToken", token);
    const response = await fetch("/api/contact", { method: "POST", body: form });
    setBusy(false);
    if (response.ok) { event.currentTarget.reset(); setToken(""); return setStatus("Thanks — your message was sent."); }
    setStatus((await response.text()) || "Unable to send your message.");
  }

  return <form onSubmit={submit} className="space-y-5">
    <div className="hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="block"><span className="mb-1 block text-sm font-medium">Topic</span><select name="topic" className="w-full rounded-lg border border-line bg-surface px-3 py-2"><option>Privacy</option><option>Legal</option><option>Security</option><option>Other</option></select></label>
    <label className="block"><span className="mb-1 block text-sm font-medium">Your email</span><input required type="email" name="email" maxLength={254} className="w-full rounded-lg border border-line bg-surface px-3 py-2" /></label>
    <label className="block"><span className="mb-1 block text-sm font-medium">Message</span><textarea required name="message" maxLength={5000} rows={7} className="w-full rounded-lg border border-line bg-surface px-3 py-2" /></label>
    <Turnstile siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""} onSuccess={setToken} onExpire={() => setToken("")} />
    <button disabled={busy} className="rounded-lg bg-accent px-5 py-2.5 font-medium text-white disabled:opacity-50">{busy ? "Sending…" : "Send message"}</button>
    {status && <p role="status" className="text-sm text-muted">{status}</p>}
  </form>;
}
