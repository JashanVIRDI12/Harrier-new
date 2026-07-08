"use client";

import { useState } from "react";
import { Check } from "lucide-react";

export default function ContactForm({
  className = "",
  bare = false,
}: {
  className?: string;
  /** Skip the glass card shell (for embedding inside an existing panel). */
  bare?: boolean;
}) {
  const [sent, setSent] = useState(false);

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
        <form
          className="mt-6 flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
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
          <button
            type="submit"
            className="mt-2 rounded-full bg-purple-light px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-purple-dark"
          >
            Send request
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
