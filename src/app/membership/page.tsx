import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText, ClipboardCheck, Users, Key, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Membership",
  description: "Join Kerala Business Forum Qatar. Learn about membership eligibility, benefits, and the simple application process.",
};

const eligibility = [
  "Business professionals of Kerala origin residing in Qatar",
  "Entrepreneurs and business owners based in Qatar",
  "Senior executives and managers of Kerala origin",
  "Professionals aspiring to grow within Qatar's business landscape",
];

const benefits = [
  { title: "Exclusive Networking", desc: "Connect with 280+ Kerala business professionals, entrepreneurs, and leaders across Qatar." },
  { title: "Learning & Training", desc: "Full access to training sessions, education series, and expert-led workshops." },
  { title: "Business Visibility", desc: "Member directory listing and opportunities to showcase your business within the community." },
  { title: "Community Events", desc: "Invitations to all KBF Qatar programs, community events, and flagship gatherings." },
  { title: "Awards & Recognition", desc: "Eligibility for member recognition and business excellence awards at the annual Conclave." },
  { title: "Priority Access", desc: "Priority registration for flagship events like the Conclave and Business Meet." },
];

const steps = [
  { number: "01", icon: FileText, title: "Submit Application", desc: "Fill out the membership application with your personal and business details." },
  { number: "02", icon: ClipboardCheck, title: "Document Verification", desc: "Submit the required documents. Our team will guide you through the process." },
  { number: "03", icon: Users, title: "Committee Approval", desc: "Your application is reviewed by the KBF Qatar managing committee." },
  { number: "04", icon: Key, title: "Receive Access", desc: "Upon approval, receive your membership credentials and welcome pack." },
];

export default function MembershipPage() {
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
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">Membership</span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight max-w-3xl mb-6">
            Join the{" "}
            <span className="font-semibold text-accent">KBF Qatar</span>{" "}
            community
          </h1>
          <p className="text-white/40 text-lg max-w-xl leading-relaxed mb-12">
            Become part of Qatar&apos;s premier Kerala business forum and unlock opportunities for growth, networking, and collaboration.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="xl" variant="default">
              <Link href="#apply" className="flex items-center gap-2">Apply Now <ArrowRight className="w-5 h-5" /></Link>
            </Button>
            <Button asChild size="xl" variant="outline-light">
              <Link href="/contact">Contact the Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-accent" />
                <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">Eligibility</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
                Who can join{" "}
                <span className="font-semibold">KBF Qatar?</span>
              </h2>
              <p className="text-text-secondary text-base leading-relaxed mb-8">
                Membership is open to business professionals, entrepreneurs, and leaders of Kerala origin who are based in Qatar and share a commitment to community, growth, and professional excellence.
              </p>
              <ul className="flex flex-col gap-3.5">
                {eligibility.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-accent" />
                    </span>
                    <span className="text-text-secondary text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stats visual */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "280+", label: "Active Members", bg: "bg-ink", text: "text-white", sub: "text-white/40" },
                { value: "2015", label: "Year Founded", bg: "bg-accent", text: "text-ink", sub: "text-ink/50" },
                { value: "50+", label: "Programs Held", bg: "bg-ivory border border-stone", text: "text-ink", sub: "text-text-muted" },
                { value: "Doha", label: "Qatar", bg: "bg-ivory border border-stone", text: "text-ink", sub: "text-text-muted" },
              ].map(({ value, label, bg, text, sub }) => (
                <div key={label} className={`${bg} rounded-2xl p-7 flex flex-col justify-end aspect-square`}>
                  <div className={`text-3xl font-semibold ${text} mb-1`}>{value}</div>
                  <div className={`text-xs font-medium ${sub}`}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">Benefits</span>
            </div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight">
              What membership{" "}
              <span className="font-semibold">gives you</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map(({ title, desc }) => (
              <div
                key={title}
                className="bg-ivory border border-stone rounded-2xl p-7 hover:border-accent/30 hover:shadow-[0_8px_30px_-4px_rgb(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="h-px w-8 bg-accent mb-5" />
                <h3 className="text-base font-semibold text-ink mb-2 tracking-tight">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">Process</span>
            </div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight">
              How to{" "}
              <span className="font-semibold">become a member</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ number, icon: Icon, title, desc }) => (
              <div key={number} className="bg-ivory border border-stone rounded-2xl p-7 hover:border-accent/30 transition-all duration-200">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-4xl font-bold text-ink/6 leading-none select-none">{number}</span>
                </div>
                <h3 className="text-base font-semibold text-ink mb-2">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply CTA */}
      <section id="apply" className="bg-ink py-24 lg:py-32 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(circle at 70% 50%, rgba(171,191,59,0.05) 0%, transparent 60%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.15em] uppercase">Apply Now</span>
            <div className="h-px w-8 bg-accent" />
          </div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-light text-white leading-[1.2] tracking-tight mb-5">
            Ready to join the{" "}
            <span className="font-semibold">KBF Qatar family?</span>
          </h2>
          <p className="text-white/40 text-base leading-relaxed mb-10 max-w-lg mx-auto">
            Contact our membership team to begin your application and take the first step toward joining Qatar&apos;s premier Kerala business community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button asChild size="xl" variant="default">
              <Link href="/contact?type=membership" className="flex items-center gap-2">
                Apply for Membership <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline-light">
              <Link href="/contact">Contact the Team</Link>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm">
            <a href="mailto:kbf@kbfqatar.com" className="flex items-center gap-2 text-white/35 hover:text-accent transition-colors duration-200">
              <Mail className="w-4 h-4" /> kbf@kbfqatar.com
            </a>
            <a href="tel:+97466267160" className="flex items-center gap-2 text-white/35 hover:text-accent transition-colors duration-200">
              <Phone className="w-4 h-4" /> +974 6626 7160
            </a>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
