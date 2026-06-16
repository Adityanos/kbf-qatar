import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Kerala Business Forum Qatar — our story, mission, vision, and the committee serving the Kerala business community in Doha.",
};

const values = [
  {
    title: "Mission",
    description:
      "To unite, empower, and support Kerala-origin business professionals in Qatar through networking, education, and collaborative initiatives that create lasting value.",
    accent: true,
  },
  {
    title: "Vision",
    description:
      "To be the most respected and impactful platform for Kerala's business community in Qatar — where every member thrives and contributes meaningfully.",
    accent: false,
  },
  {
    title: "Values",
    description:
      "Integrity, community, collaboration, and excellence form the pillars of KBF Qatar. We believe in lifting every member and fostering a culture of trust and shared ambition.",
    accent: false,
  },
];

const whoWeServe = [
  { title: "Business Professionals", desc: "Professionals of Kerala origin residing and working in Qatar across all industries." },
  { title: "Entrepreneurs", desc: "Business owners and founders building ventures in Qatar who want community and support." },
  { title: "Industry Leaders", desc: "Senior executives and managers contributing to Qatar's economy and business landscape." },
];

const committeeRoles = [
  { role: "Managing President", type: "Managing Committee" },
  { role: "Vice President", type: "Managing Committee" },
  { role: "General Secretary", type: "Managing Committee" },
  { role: "Joint Secretary", type: "Managing Committee" },
  { role: "Treasurer", type: "Managing Committee" },
  { role: "Executive Member", type: "Executive Committee" },
  { role: "Executive Member", type: "Executive Committee" },
  { role: "Executive Member", type: "Executive Committee" },
  { role: "Advisory Member", type: "Advisory Board" },
  { role: "Advisory Member", type: "Advisory Board" },
  { role: "Advisory Member", type: "Advisory Board" },
  { role: "Advisory Member", type: "Advisory Board" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-ink py-24 lg:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(171,191,59,0.05) 0%, transparent 70%)", transform: "translate(30%,-30%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">About KBF Qatar</span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight max-w-3xl">
            A community built by{" "}
            <span className="font-semibold text-accent">Kerala&apos;s</span>{" "}
            business leaders, for them
          </h1>
        </div>
      </section>

      {/* Quick stats */}
      <section className="bg-ink border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/8">
            {[
              { value: "2015", label: "Year Founded" },
              { value: "280+", label: "Active Members" },
              { value: "50+", label: "Programs Conducted" },
              { value: "Doha", label: "Headquarters" },
            ].map(({ value, label }) => (
              <div key={label} className="px-8 py-8 first:pl-0 last:pr-0">
                <div className="text-2xl lg:text-3xl font-semibold text-white mb-1">{value}</div>
                <div className="text-white/35 text-xs font-medium tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-accent" />
                <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">Our Story</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
                Built from the ground up by{" "}
                <span className="font-semibold">Kerala&apos;s finest</span>
              </h2>
              <div className="space-y-5 text-text-secondary text-base leading-relaxed mb-10">
                <p>
                  Kerala Business Forum Qatar was established with a singular purpose: to create a strong, supportive, and growth-oriented professional community for businesspeople and entrepreneurs of Kerala origin residing in Qatar.
                </p>
                <p>
                  Over the years, KBF Qatar has grown into a respected institution in Doha&apos;s business landscape — conducting training programs, networking events, educational series, and community initiatives that benefit hundreds of members.
                </p>
                <p>
                  Our members span diverse backgrounds — from entrepreneurs and traders to professionals and industry leaders — all united by a shared pride in their Kerala heritage and a commitment to excellence.
                </p>
              </div>
              <Button asChild variant="dark" size="lg">
                <Link href="/membership" className="flex items-center gap-2">
                  Join the Community <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>

            {/* Visual */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-ink relative">
                <div style={{ background: "linear-gradient(135deg, #1c1c1c 0%, #0f0f0f 50%, #1a1e0a 100%)" }} className="absolute inset-0" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mb-5 shadow-2xl shadow-accent/20">
                    <span className="text-ink font-bold text-2xl">KBF</span>
                  </div>
                  <p className="text-white/80 font-semibold">Kerala Business Forum</p>
                  <p className="text-white/30 text-sm mt-1">Doha, Qatar</p>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 bg-accent rounded-xl px-6 py-4 shadow-xl shadow-accent/20">
                <div className="text-2xl font-bold text-ink">280+</div>
                <div className="text-ink/50 text-xs font-medium mt-0.5">Active Members</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section id="mission" className="bg-ivory py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-xl mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">What Drives Us</span>
            </div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight">
              Our mission, vision,{" "}
              <span className="font-semibold">and values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {values.map(({ title, description, accent }) => (
              <div
                key={title}
                className={`rounded-2xl p-8 border transition-all duration-300 ${
                  accent
                    ? "bg-accent border-accent"
                    : "bg-ivory border-stone hover:border-accent/30 hover:shadow-[0_8px_30px_-4px_rgb(0,0,0,0.10)]"
                }`}
              >
                <h3 className={`text-lg font-semibold mb-4 tracking-tight ${accent ? "text-ink" : "text-ink"}`}>
                  {title}
                </h3>
                <p className={`text-sm leading-relaxed ${accent ? "text-ink/70" : "text-text-muted"}`}>
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="bg-cream py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-px w-8 bg-accent" />
                <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">Community</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
                Who we serve
              </h2>
              <p className="text-text-secondary text-base leading-relaxed">
                Membership is open to business professionals, entrepreneurs, and leaders of Kerala origin who are based in Qatar and share a commitment to community, growth, and professional excellence.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              {whoWeServe.map(({ title, desc }) => (
                <div key={title} className="flex items-start gap-4 bg-ivory border border-stone rounded-xl p-5 hover:border-accent/30 hover:shadow-sm transition-all duration-200">
                  <span className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-accent" />
                  </span>
                  <div>
                    <p className="text-ink font-semibold text-sm mb-1">{title}</p>
                    <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Committee */}
      <section id="managing-committee" className="bg-ink py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-px w-8 bg-accent" />
                <span className="text-accent text-xs font-semibold tracking-[0.15em] uppercase">Leadership</span>
              </div>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-white leading-[1.2] tracking-tight">
                Our <span className="font-semibold">Committee</span>
              </h2>
              <p className="text-white/40 text-sm leading-relaxed mt-4 max-w-md">
                KBF Qatar is guided by a dedicated committee of business professionals who volunteer their time and expertise to serve the community.
              </p>
            </div>
            <Button asChild variant="outline-light">
              <Link href="/contact">Contact the Committee</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {committeeRoles.map((member, i) => (
              <div
                key={i}
                className="bg-white/4 border border-white/8 rounded-xl p-5 hover:bg-white/7 hover:border-accent/25 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/15 flex items-center justify-center mb-3">
                  <span className="text-accent font-bold text-sm">{member.role.charAt(0)}</span>
                </div>
                <p className="text-white text-sm font-medium leading-snug mb-1">{member.role}</p>
                <p className="text-white/30 text-xs">{member.type}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
