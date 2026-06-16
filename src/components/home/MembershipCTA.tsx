import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const benefits = [
  "Exclusive networking with 280+ members",
  "Access to all training and education programs",
  "Business visibility within the KBF community",
  "Priority access to flagship events",
  "Member directory listing",
];

export function MembershipCTA() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: content */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-8 bg-accent" />
              <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">
                Membership
              </span>
            </div>

            <h2 className="text-[clamp(2rem,4vw,3rem)] font-light text-ink leading-[1.2] tracking-tight mb-6">
              Become part of{" "}
              <span className="font-semibold">KBF Qatar</span>
            </h2>

            <p className="text-text-secondary text-base leading-relaxed mb-10">
              Join a community of 280+ Kerala business professionals in Qatar who
              are growing together, supporting one another, and creating lasting
              opportunities in Doha&apos;s business landscape.
            </p>

            <Button asChild size="lg" variant="dark">
              <Link href="/membership" className="flex items-center gap-2">
                Apply for Membership
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>

          {/* Right: benefits card */}
          <div className="bg-ink rounded-2xl p-8 lg:p-10">
            <p className="text-accent text-xs font-semibold tracking-[0.15em] uppercase mb-6">
              Member Benefits
            </p>
            <ul className="flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-accent" />
                  </span>
                  <span className="text-white/70 text-sm leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-8 border-t border-white/8">
              <Link
                href="/membership"
                className="text-accent text-sm font-medium flex items-center gap-2 hover:gap-3 transition-all duration-200"
              >
                View full membership details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
