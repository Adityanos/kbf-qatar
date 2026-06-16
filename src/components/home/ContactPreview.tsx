import Link from "next/link";
import { MapPin, ArrowRight, Mail, Phone } from "lucide-react";

export function ContactPreview() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: visual map block */}
          <div className="relative rounded-2xl overflow-hidden bg-ink aspect-[4/3] flex items-center justify-center">
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(135deg, #1c1c1c 0%, #0f0f0f 100%)" }}
            />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(171,191,59,0.5) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(171,191,59,0.5) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
              aria-hidden="true"
            />
            {/* Pin */}
            <div className="relative z-10 flex flex-col items-center gap-4 text-center px-8">
              <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center shadow-xl shadow-accent/20">
                <MapPin className="w-6 h-6 text-ink" />
              </div>
              <div>
                <p className="text-white font-semibold text-base mb-1">KBF Qatar Office</p>
                <p className="text-white/40 text-sm leading-relaxed">
                  IICC, Hilal, Doha, Qatar
                </p>
              </div>
              <a
                href="https://maps.app.goo.gl/t9Pht1HGgaWBDFLF7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent text-ink text-xs font-semibold px-4 py-2 rounded-lg hover:bg-accent-dark transition-colors duration-200"
              >
                Open in Maps
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right: contact info + CTA */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">
                Contact
              </span>
            </div>

            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
              We&apos;d love to{" "}
              <span className="font-semibold">hear from you</span>
            </h2>

            <p className="text-text-secondary text-base leading-relaxed mb-10">
              Whether you want to join KBF Qatar, enquire about programs, or
              explore sponsorship opportunities — our team is ready to help.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              <a href="mailto:kbf@kbfqatar.com" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                  <Mail className="w-4 h-4 text-accent" />
                </div>
                <span className="text-ink text-sm group-hover:text-accent transition-colors duration-200">kbf@kbfqatar.com</span>
              </a>
              <a href="tel:+97466267160" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors duration-200">
                  <Phone className="w-4 h-4 text-accent" />
                </div>
                <span className="text-ink text-sm group-hover:text-accent transition-colors duration-200">+974 6626 7160</span>
              </a>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink border-b border-ink/25 pb-px hover:border-accent hover:text-accent transition-all duration-200"
            >
              Send us a message
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
