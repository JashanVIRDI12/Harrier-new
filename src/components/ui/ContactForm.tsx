"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Check } from "lucide-react";
import { toast } from "sonner";

const EMAILJS_SERVICE_ID = "service_svpnuxo";
const EMAILJS_TEMPLATE_ID = "template_hcde0bd";
const EMAILJS_PUBLIC_KEY = "CPKkPzb_cxAkwuW-b";

export default function ContactForm({
  className = "",
  bare = false,
}: {
  className?: string;
  /** Skip the glass card shell (for embedding inside an existing panel). */
  bare?: boolean;
}) {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill this; humans never see it.
    if (String(data.get("_honey") || "").trim()) {
      setSent(true);
      return;
    }

    const name = String(data.get("name") || "").trim();
    const company = String(data.get("company") || "").trim() || "—";
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim() || "—";

    setSending(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          company,
          message,
          reply_to: email,
          to_email: "info@harriertransport.ca",
        },
        EMAILJS_PUBLIC_KEY,
      );

      setSent(true);
      form.reset();
      toast.success("Message sent", {
        description: "Our dispatch team will be in touch shortly.",
      });
    } catch {
      const message =
        "Something went wrong. Please email info@harriertransport.ca directly.";
      setError(message);
      toast.error("Couldn’t send message", {
        description: message,
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={`${bare ? "" : "glass-dark rounded-3xl p-7 md:p-9"} ${className}`}>
      <h3 className="font-sans text-xl font-semibold tracking-tight text-white">
        Request a quote
      </h3>
      <p className="mt-1 text-sm text-white/60">
        Tell us about your freight and we&apos;ll reply within one business
        hour.
      </p>

      {sent ? (
        <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-6 py-10 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-light/20 text-purple-light">
            <Check className="h-6 w-6" />
          </span>
          <p className="font-medium text-white">Thanks, message sent.</p>
          <p className="text-sm text-white/60">
            Our dispatch team will be in touch shortly.
          </p>
        </div>
      ) : (
        <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" placeholder="Jane Doe" required />
            <Field label="Company" name="company" placeholder="Acme Foods" />
          </div>
          <Field
            label="Email"
            name="email"
            type="email"
            placeholder="jane@acme.com"
            required
          />
          <label className="flex flex-col gap-1.5">
            <span className="text-xs font-medium uppercase tracking-wide text-white/60">
              What are you shipping?
            </span>
            <textarea
              name="message"
              rows={4}
              placeholder="Lane, weight, timing…"
              className="resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-purple-light"
            />
          </label>

          {error ? (
            <p className="text-sm text-orange-light" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={sending}
            className="mt-2 rounded-full bg-purple-light px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-purple-dark disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? "Sending…" : "Send request"}
          </button>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-xs font-medium uppercase tracking-wide text-white/60">
        {label}
      </span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        required={required}
        className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition-colors focus:border-purple-light"
      />
    </label>
  );
}
