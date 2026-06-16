"use client";

import { useState } from "react";

export function ContactPreview() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  return (
    <section className="min-h-screen bg-ink flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">

        {/* Eyebrow */}
        <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-8">
          Contact
        </p>

        {/* Heading */}
        <h2
          className="font-display font-normal text-white leading-[1.15] tracking-tight mb-20"
          style={{ fontSize: "clamp(30px, 4.5vw, 64px)" }}
        >
          We&apos;d love to hear from you
        </h2>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left: contact details */}
          <div className="flex flex-col gap-10">
            {[
              {
                label: "Email",
                value: "kbf@kbfqatar.com",
                href: "mailto:kbf@kbfqatar.com",
                external: false,
              },
              {
                label: "Phone",
                value: "+974 6626 7160",
                href: "tel:+97466267160",
                external: false,
              },
              {
                label: "Office",
                value: "IICC, Nuaija, Al Thumama, Doha, Qatar",
                href: "https://maps.app.goo.gl/t9Pht1HGgaWBDFLF7",
                external: true,
              },
            ].map(({ label, value, href, external }) => (
              <div key={label}>
                <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-3">
                  {label}
                </p>
                <a
                  href={href}
                  className="text-[#777] text-[16px] leading-relaxed hover:text-white transition-colors duration-200"
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {value}
                </a>
              </div>
            ))}
          </div>

          {/* Right: minimal form */}
          <div>
            {submitted ? (
              <div className="pt-4">
                <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-5">
                  Message Sent
                </p>
                <p className="text-[#777] text-[16px] leading-relaxed mb-8">
                  Thank you. We&apos;ll be in touch within 1–2 business days.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", message: "" }); }}
                  className="text-[11px] tracking-[2px] uppercase text-white/30 hover:text-accent transition-colors duration-200"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "2px" }}
                >
                  Send another →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                <BottomBorderInput
                  type="text" name="name" placeholder="Your Name"
                  value={form.name} onChange={handleChange} required
                />
                <BottomBorderInput
                  type="email" name="email" placeholder="Email Address"
                  value={form.email} onChange={handleChange} required
                />
                <BottomBorderTextarea
                  name="message" placeholder="Message" rows={4}
                  value={form.message} onChange={handleChange} required
                />
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center bg-accent text-ink text-[11px] tracking-[2px] uppercase px-8 py-4 font-medium hover:bg-accent-dark transition-colors duration-200 disabled:opacity-60"
                  >
                    {loading ? "Sending…" : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function BottomBorderInput({
  type, name, placeholder, value, onChange, required,
}: {
  type: string; name: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      type={type} name={name} placeholder={placeholder}
      value={value} onChange={onChange} required={required}
      className="w-full bg-transparent text-white text-[16px] py-3 focus:outline-none placeholder:text-[#3a3a3a] transition-colors duration-200"
      style={{ borderBottom: `1px solid ${focused ? "#abbf3b" : "#2a2a2a"}` }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function BottomBorderTextarea({
  name, placeholder, value, onChange, rows, required,
}: {
  name: string; placeholder: string;
  value: string; onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  rows?: number; required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  return (
    <textarea
      name={name} placeholder={placeholder} rows={rows}
      value={value} onChange={onChange} required={required}
      className="w-full bg-transparent text-white text-[16px] py-3 focus:outline-none resize-none placeholder:text-[#3a3a3a] transition-colors duration-200"
      style={{ borderBottom: `1px solid ${focused ? "#abbf3b" : "#2a2a2a"}` }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}
