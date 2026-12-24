import type { Metadata } from "next";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return <main className="mx-auto max-w-2xl px-4 py-12"><p className="mb-3 text-sm font-medium text-accent">Contact</p><h1 className="mb-3 text-3xl font-bold">Get in touch</h1><p className="mb-8 text-muted">Use this form for privacy, legal, security, or general questions. Please do not include passwords, API keys, or other secrets.</p><ContactForm /></main>;
}
