"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="bg-white rounded-3xl border border-line shadow-elevated p-10 text-center">
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-secondary-tint mx-auto">
          <CheckCircle2 size={26} className="text-secondary-dark" />
        </div>
        <h3 className="font-display font-bold text-[22px] text-ink mt-5">
          Message sent
        </h3>
        <p className="text-slate-muted text-[15px] mt-2 max-w-sm mx-auto">
          Thanks for reaching out. We typically respond within a couple of
          business days.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-line shadow-elevated p-7 md:p-9 flex flex-col gap-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="text-[14px] font-semibold text-ink">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Your full name"
            className="w-full mt-2 rounded-xl border border-line px-4 py-3 text-[15px] text-ink placeholder:text-slate-faint focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-[14px] font-semibold text-ink">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="you@example.com"
            className="w-full mt-2 rounded-xl border border-line px-4 py-3 text-[15px] text-ink placeholder:text-slate-faint focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="text-[14px] font-semibold text-ink">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="What's this about?"
          className="w-full mt-2 rounded-xl border border-line px-4 py-3 text-[15px] text-ink placeholder:text-slate-faint focus:border-primary focus:outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="message" className="text-[14px] font-semibold text-ink">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us a bit more"
          className="w-full mt-2 rounded-xl border border-line px-4 py-3 text-[15px] text-ink placeholder:text-slate-faint focus:border-primary focus:outline-none transition-colors resize-none"
        />
      </div>

      {error && (
        <p className="text-[14px] text-red-600 -mt-1">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-ink text-white font-semibold py-3.5 text-[15px] hover:bg-primary transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
