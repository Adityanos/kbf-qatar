import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "280+", label: "Members" },
  { value: "10+", label: "Years Active" },
  { value: "50+", label: "Programs" },
  { value: "Doha", label: "Qatar" },
];

export function HeroSection() {
  return (
    <section className="relative bg-ink overflow-hidden">
      {/* Subtle noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
        aria-hidden="true"
      />

      {/* Accent glow — top right */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(171,191,59,0.06) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
        aria-hidden="true"
      />

      {/* Accent glow — bottom left */}
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(171,191,59,0.04) 0%, transparent 70%)",
          transform: "translate(-40%, 40%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-36 xl:py-44">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">
              Kerala Business Forum Qatar
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight mb-8">
            Where Kerala&apos;s{" "}
            <em className="not-italic font-semibold text-accent">Business Leaders</em>
            {" "}in Qatar{" "}
            <em className="not-italic font-semibold text-accent">Connect</em>
            {" "}and{" "}
            <br className="hidden lg:block" />
            <em className="not-italic font-semibold text-white">Grow Together</em>
          </h1>

          {/* Subtext */}
          <p className="text-white/50 text-lg leading-relaxed max-w-xl mb-12">
            A professional forum for networking, knowledge sharing, community
            growth, and business collaboration — built for Kerala&apos;s business
            community in Doha.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4 mb-20 lg:mb-28">
            <Button asChild size="lg" variant="default">
              <Link href="/membership" className="flex items-center gap-2">
                Become a Member
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline-light">
              <Link href="/about">Our Story</Link>
            </Button>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/8 rounded-2xl overflow-hidden">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="bg-ink px-6 py-6 hover:bg-white/4 transition-colors duration-200"
              >
                <div className="text-2xl lg:text-3xl font-semibold text-white mb-1">{value}</div>
                <div className="text-white/35 text-xs font-medium tracking-wide">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0f0f0f)" }}
        aria-hidden="true"
      />
    </section>
  );
}
