"use client";

import { FormEvent, useState } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/content";

export function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: ""
  });
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({
    type: "idle",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(payload.error ?? "Something went wrong.");
      }

      setForm({
        name: "",
        email: "",
        company: "",
        message: ""
      });
      setStatus({
        type: "success",
        message:
          "Conversation sent successfully. Your message was submitted and should now appear in the Supabase contact_leads table."
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Failed to send the message. Please try again."
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="mx-auto w-full max-w-7xl px-6 py-24 md:px-10">
      <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-5">
          <p className="text-xs uppercase tracking-[0.35em] text-accent">Contact</p>
          <h2 className="font-display text-4xl text-white md:text-5xl">
            Let&apos;s design an AI product that people actually want to use.
          </h2>
          <p className="max-w-md text-sm leading-7 text-zinc-400">
            Ideal for portfolio launches, AI consultant branding, productized case studies, and
            startup-facing landing pages with a premium editorial feel.
          </p>
          <div className="space-y-3 pt-4">
            <a
              href={profile.gmailCompose}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 text-sm text-zinc-300 transition hover:text-white"
            >
              <Mail className="h-4 w-4 text-accent" />
              {profile.email}
            </a>
            <div className="flex flex-wrap gap-5 text-sm text-zinc-300">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-accent" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition hover:text-white"
              >
                <Github className="h-4 w-4 text-accent" />
                GitHub
              </a>
            </div>
          </div>
        </div>
        <form
          onSubmit={handleSubmit}
          className="panel grid gap-4 rounded-[34px] p-6 md:grid-cols-2 md:p-8"
        >
          {status.type !== "idle" ? (
            <div
              className={`rounded-[20px] border px-4 py-4 text-sm md:col-span-2 ${
                status.type === "success"
                  ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                  : "border-red-400/20 bg-red-400/10 text-red-200"
              }`}
            >
              {status.message}
            </div>
          ) : null}
          <input
            type="text"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            placeholder="Name"
            required
            className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-accent"
          />
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            placeholder="Email"
            required
            className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-accent"
          />
          <input
            type="text"
            value={form.company}
            onChange={(event) =>
              setForm((current) => ({ ...current, company: event.target.value }))
            }
            placeholder="Company / Role"
            className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-accent md:col-span-2"
          />
          <textarea
            value={form.message}
            onChange={(event) =>
              setForm((current) => ({ ...current, message: event.target.value }))
            }
            placeholder="Tell me about the product, model, or experience you want to build."
            required
            className="min-h-40 rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-white outline-none transition focus:border-accent md:col-span-2"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 md:col-span-2 md:w-fit"
          >
            {submitting ? "Sending..." : "Start the conversation"}
          </button>
        </form>
      </div>
    </section>
  );
}
