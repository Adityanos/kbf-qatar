"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, ArrowRight, Check, Send, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const subjects = [
  "General Enquiry",
  "Membership Application",
  "Program Information",
  "Sponsorship",
  "Media & Press",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    setLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof typeof errors]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-24 lg:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(171,191,59,0.05) 0%, transparent 70%)", transform: "translate(30%,-30%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">Contact</span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight max-w-2xl">
            We&apos;d love to{" "}
            <span className="font-semibold text-accent">hear from you</span>
          </h1>
          <p className="text-white/40 text-lg mt-6 max-w-lg leading-relaxed">
            Whether you&apos;re enquiring about membership, programs, or partnerships — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact cards row */}
      <section className="bg-ivory border-b border-stone">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: Mail, label: "Email",
                value: "kbf@kbfqatar.com",
                href: "mailto:kbf@kbfqatar.com",
                external: false,
              },
              {
                icon: Phone, label: "Phone",
                value: "+974 6626 7160",
                href: "tel:+97466267160",
                external: false,
              },
              {
                icon: MapPin, label: "Office",
                value: "IICC, Hilal, Doha, Qatar",
                href: "https://maps.app.goo.gl/t9Pht1HGgaWBDFLF7",
                external: true,
              },
            ].map(({ icon: Icon, label, value, href, external }) => (
              <a
                key={label}
                href={href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-start gap-4 bg-ivory border border-stone rounded-2xl p-6 hover:border-accent/30 hover:shadow-sm transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                  <Icon className="w-4.5 h-4.5 text-accent" style={{ width: "18px", height: "18px" }} />
                </div>
                <div>
                  <p className="text-text-muted text-xs font-semibold uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-ink text-sm font-medium leading-snug flex items-center gap-1">
                    {value}
                    {external && <ExternalLink className="w-3 h-3 text-text-muted" />}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="bg-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">

            {/* Form */}
            <div className="bg-ivory border border-stone rounded-2xl p-8 lg:p-10">
              <h2 className="text-xl font-semibold text-ink tracking-tight mb-2">Send a message</h2>
              <p className="text-text-muted text-sm mb-8">We&apos;ll get back to you within 1–2 business days.</p>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center">
                    <Check className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-ink font-semibold text-lg mb-2">Message sent</h3>
                    <p className="text-text-muted text-sm">
                      Thank you, {form.name}. We&apos;ll reply to{" "}
                      <span className="text-ink font-medium">{form.email}</span> soon.
                    </p>
                  </div>
                  <Button
                    variant="outline" size="sm"
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                  >
                    Send another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="name">Full Name <span className="text-red-400">*</span></Label>
                      <Input id="name" name="name" placeholder="Your full name" value={form.name} onChange={handleChange} aria-invalid={!!errors.name} />
                      {errors.name && <p className="text-red-400 text-xs" role="alert">{errors.name}</p>}
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="email">Email <span className="text-red-400">*</span></Label>
                      <Input id="email" name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} aria-invalid={!!errors.email} />
                      {errors.email && <p className="text-red-400 text-xs" role="alert">{errors.email}</p>}
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="phone">Phone</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+974 XXXX XXXX" value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="subject">Subject <span className="text-red-400">*</span></Label>
                      <select
                        id="subject" name="subject" value={form.subject} onChange={handleChange}
                        aria-invalid={!!errors.subject}
                        className="flex h-11 w-full rounded-lg border border-stone bg-ivory px-4 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select a subject</option>
                        {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                      {errors.subject && <p className="text-red-400 text-xs" role="alert">{errors.subject}</p>}
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="message">Message <span className="text-red-400">*</span></Label>
                    <Textarea id="message" name="message" placeholder="How can we help you?" value={form.message} onChange={handleChange} aria-invalid={!!errors.message} rows={5} />
                    {errors.message && <p className="text-red-400 text-xs" role="alert">{errors.message}</p>}
                  </div>
                  <Button type="submit" size="lg" variant="dark" disabled={loading} className="w-full flex items-center justify-center gap-2 mt-1">
                    {loading ? (
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-[spin_0.7s_linear_infinite]" />
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Office info + map */}
            <div className="flex flex-col gap-5">
              {/* Office card */}
              <div className="bg-ivory border border-stone rounded-2xl p-8">
                <h2 className="text-lg font-semibold text-ink mb-6 tracking-tight">KBF Qatar Office</h2>
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-semibold uppercase tracking-wide mb-1.5">Address</p>
                      <p className="text-ink text-sm leading-relaxed">
                        Integrated Indian Community Centre (IICC),<br />
                        Villa No: 47, Behind Teyseer Petrol Station,<br />
                        Nuaija, Al Thumama, Doha, Qatar
                      </p>
                      <a
                        href="https://maps.app.goo.gl/t9Pht1HGgaWBDFLF7"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-accent text-xs font-semibold mt-3 hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Get Directions on Google Maps
                      </a>
                    </div>
                  </div>
                  <div className="h-px bg-stone" />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-text-muted text-xs font-semibold uppercase tracking-wide mb-1.5">Email</p>
                      <a href="mailto:kbf@kbfqatar.com" className="text-ink text-sm hover:text-accent transition-colors duration-200">kbf@kbfqatar.com</a>
                    </div>
                    <div>
                      <p className="text-text-muted text-xs font-semibold uppercase tracking-wide mb-1.5">Phone</p>
                      <div className="flex flex-col gap-1">
                        <a href="tel:+97466267160" className="text-ink text-sm hover:text-accent transition-colors duration-200">+974 6626 7160</a>
                        <a href="tel:+97455806699" className="text-ink text-sm hover:text-accent transition-colors duration-200">+974 5580 6699</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map visual */}
              <div className="bg-ink rounded-2xl overflow-hidden aspect-video flex items-center justify-center relative">
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(171,191,59,0.5) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(171,191,59,0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: "36px 36px",
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center gap-4 text-center px-8">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center shadow-xl shadow-accent/20">
                    <MapPin className="w-5 h-5 text-ink" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm mb-1">IICC, Doha</p>
                    <p className="text-white/35 text-xs">Integrated Indian Community Centre</p>
                  </div>
                  <a
                    href="https://maps.app.goo.gl/t9Pht1HGgaWBDFLF7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-accent text-ink text-xs font-semibold px-4 py-2 rounded-lg hover:bg-accent-dark transition-colors duration-200"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Quick links */}
              <div className="flex flex-wrap gap-3">
                <a href="/membership" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink border-b border-ink/20 pb-px hover:border-accent hover:text-accent transition-all duration-200">
                  Apply for Membership <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <span className="text-stone">·</span>
                <a href="/programs" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink border-b border-ink/20 pb-px hover:border-accent hover:text-accent transition-all duration-200">
                  View Programs <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
