import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutPreview() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: text */}
          <div>
            {/* Section label */}
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">
                About KBF Qatar
              </span>
            </div>

            <h2 className="text-[clamp(2rem,4vw,3rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
              Uniting Kerala&apos;s finest{" "}
              <span className="font-semibold">business minds</span>{" "}
              across Qatar
            </h2>

            <p className="text-text-secondary text-base lg:text-lg leading-relaxed mb-6">
              Kerala Business Forum Qatar (KBF Qatar) is a professional
              organisation for businesspeople and entrepreneurs of Kerala origin
              residing in Qatar — supporting members through training,
              networking, programs, and community-focused initiatives.
            </p>

            <p className="text-text-muted text-sm leading-relaxed mb-10">
              From ambitious entrepreneurs to seasoned industry leaders, KBF
              Qatar is the platform where Kerala&apos;s business community in Doha
              connects, collaborates, and creates lasting opportunities.
            </p>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink border-b border-ink/25 pb-px hover:border-accent hover:text-accent transition-all duration-200"
            >
              Learn more about us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right: visual block */}
          <div className="relative">
            {/* Main visual */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-ink-soft">
              {/* Abstract pattern */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, #1c1c1c 0%, #0f0f0f 50%, #1a1e0a 100%)",
                }}
              />
              {/* Accent circle */}
              <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(171,191,59,0.15) 0%, transparent 70%)",
                }}
              />
              {/* Logo mark */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mb-5 shadow-2xl">
                  <span className="text-ink font-bold text-2xl tracking-tight">KBF</span>
                </div>
                <p className="text-white/80 font-medium text-base">Kerala Business Forum</p>
                <p className="text-white/35 text-sm mt-1 tracking-wide">Qatar</p>
              </div>
            </div>

            {/* Floating accent badge */}
            <div className="absolute -bottom-5 -left-5 bg-accent rounded-xl px-6 py-4 shadow-xl">
              <div className="text-2xl font-bold text-ink">2015</div>
              <div className="text-ink/60 text-xs font-medium mt-0.5">Established</div>
            </div>

            {/* Border accent */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-stone rounded-2xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
