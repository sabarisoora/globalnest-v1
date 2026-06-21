"use client";

import { useState, FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const roles = ["Buyer", "Investor", "Developer", "Broker"];

export default function WaitlistForm() {
  const [submitted, setSubmitted] = useState(false);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!role) {
      setError("Please select what best describes you.");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      country: formData.get("country"),
      role,
    };

    setLoading(true);
    try {
      const res = await fetch("/api/waitlist", {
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
          You&apos;re on the list
        </h3>
        <p className="text-slate-muted text-[15px] mt-2 max-w-sm mx-auto">
          We&apos;ll reach out as GlobalNest Verify opens up to more early
          access users. Thanks for your interest.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-line shadow-elevated p-7 md:p-9 flex flex-col gap-5"
    >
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

      <div>
        <label htmlFor="country" className="text-[14px] font-semibold text-ink">
          Country
        </label>
        <input
          id="country"
          name="country"
          type="text"
          required
          placeholder="Where are you based?"
          className="w-full mt-2 rounded-xl border border-line px-4 py-3 text-[15px] text-ink placeholder:text-slate-faint focus:border-primary focus:outline-none transition-colors"
        />
      </div>

      <div>
        <p className="text-[14px] font-semibold text-ink mb-2.5">
          I&apos;m joining as a
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-xl border px-4 py-3 text-[14px] font-medium transition-colors ${
                role === r
                  ? "border-primary bg-primary-tint text-primary"
                  : "border-line text-slate-muted hover:border-primary/40"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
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
        {loading ? "Joining..." : "Join the waitlist"}
      </button>
    </form>
  );
}
