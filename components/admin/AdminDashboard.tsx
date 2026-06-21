"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Users, Mail, Inbox } from "lucide-react";

type WaitlistEntry = {
  name: string;
  email: string;
  country: string;
  role: string;
  submittedAt: string;
};

type ContactEntry = {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function EmptyState({ icon: Icon, text }: { icon: typeof Inbox; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="flex items-center justify-center w-12 h-12 rounded-2xl bg-section">
        <Icon size={20} className="text-slate-faint" />
      </span>
      <p className="text-slate-muted text-[15px] mt-4">{text}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [waitlist, setWaitlist] = useState<WaitlistEntry[] | null>(null);
  const [contacts, setContacts] = useState<ContactEntry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"waitlist" | "contact">("waitlist");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const [wlRes, ctRes] = await Promise.all([
        fetch("/api/waitlist"),
        fetch("/api/contact"),
      ]);
      if (!wlRes.ok || !ctRes.ok) throw new Error("Failed to load submissions.");
      const wl = await wlRes.json();
      const ct = await ctRes.json();
      setWaitlist(wl.entries ?? []);
      setContacts(ct.entries ?? []);
    } catch {
      setError("Couldn't load submissions. Try refreshing.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  const isLoadingInitial = waitlist === null || contacts === null;

  return (
    <section className="bg-section min-h-screen">
      <div className="container-max section-pad py-14">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-[28px] text-ink">
              Submissions
            </h1>
            <p className="text-slate-muted text-[15px] mt-1">
              Local data captured from the waitlist and contact forms. Not
              authenticated — for internal MVP review only.
            </p>
          </div>
          <button
            onClick={load}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-line bg-white px-4 py-2.5 text-[14px] font-semibold text-ink hover:border-primary/40 transition-colors disabled:opacity-60"
          >
            <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-line p-6 flex items-center gap-4">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-primary-tint">
              <Users size={18} className="text-primary" />
            </span>
            <div>
              <p className="num font-display font-bold text-[24px] text-ink leading-none">
                {waitlist?.length ?? "—"}
              </p>
              <p className="text-[13px] text-slate-faint mt-1">
                Waitlist signups
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-line p-6 flex items-center gap-4">
            <span className="flex items-center justify-center w-11 h-11 rounded-xl bg-secondary-tint">
              <Mail size={18} className="text-secondary-dark" />
            </span>
            <div>
              <p className="num font-display font-bold text-[24px] text-ink leading-none">
                {contacts?.length ?? "—"}
              </p>
              <p className="text-[13px] text-slate-faint mt-1">
                Contact messages
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-line overflow-hidden">
          <div className="flex border-b border-line">
            <button
              onClick={() => setTab("waitlist")}
              className={`px-6 py-4 text-[14px] font-semibold transition-colors ${
                tab === "waitlist"
                  ? "text-ink border-b-2 border-primary -mb-px"
                  : "text-slate-faint"
              }`}
            >
              Waitlist
            </button>
            <button
              onClick={() => setTab("contact")}
              className={`px-6 py-4 text-[14px] font-semibold transition-colors ${
                tab === "contact"
                  ? "text-ink border-b-2 border-primary -mb-px"
                  : "text-slate-faint"
              }`}
            >
              Contact
            </button>
          </div>

          {error && (
            <div className="px-6 py-4 text-[14px] text-red-600 bg-red-50">
              {error}
            </div>
          )}

          {isLoadingInitial && !error ? (
            <div className="px-6 py-16 text-center text-slate-faint text-[14px]">
              Loading submissions...
            </div>
          ) : tab === "waitlist" ? (
            waitlist && waitlist.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[12px] font-semibold text-slate-faint uppercase tracking-wide">
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Email</th>
                      <th className="px-6 py-3">Country</th>
                      <th className="px-6 py-3">Role</th>
                      <th className="px-6 py-3">Submitted</th>
                    </tr>
                  </thead>
                  <tbody>
                    {waitlist
                      .slice()
                      .reverse()
                      .map((entry, i) => (
                        <tr key={i} className="border-t border-line text-[14px]">
                          <td className="px-6 py-3.5 font-medium text-ink">
                            {entry.name}
                          </td>
                          <td className="px-6 py-3.5 text-slate-muted">
                            {entry.email}
                          </td>
                          <td className="px-6 py-3.5 text-slate-muted">
                            {entry.country}
                          </td>
                          <td className="px-6 py-3.5">
                            <span className="inline-flex items-center rounded-full bg-section px-2.5 py-1 text-[12.5px] font-medium text-ink">
                              {entry.role}
                            </span>
                          </td>
                          <td className="px-6 py-3.5 text-slate-faint text-[13px]">
                            {formatDate(entry.submittedAt)}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState icon={Users} text="No waitlist signups yet." />
            )
          ) : contacts && contacts.length > 0 ? (
            <div className="divide-y divide-line">
              {contacts
                .slice()
                .reverse()
                .map((entry, i) => (
                  <div key={i} className="px-6 py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-semibold text-ink text-[15px]">
                        {entry.subject}
                      </p>
                      <p className="text-[13px] text-slate-faint">
                        {formatDate(entry.submittedAt)}
                      </p>
                    </div>
                    <p className="text-[13px] text-slate-faint mt-1">
                      {entry.name} · {entry.email}
                    </p>
                    <p className="text-[14px] text-slate-muted mt-2 leading-relaxed">
                      {entry.message}
                    </p>
                  </div>
                ))}
            </div>
          ) : (
            <EmptyState icon={Inbox} text="No contact messages yet." />
          )}
        </div>
      </div>
    </section>
  );
}
