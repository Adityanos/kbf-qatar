import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SponsorCTA() {
  return (
    <section className="bg-accent py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="max-w-xl">
            <p className="text-ink/50 text-xs font-semibold tracking-[0.15em] uppercase mb-4">
              Sponsorship
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-ink leading-[1.25] tracking-tight mb-4">
              Partner with a growing{" "}
              <span className="font-semibold">business community</span>
            </h2>
            <p className="text-ink/60 text-base leading-relaxed">
              Align your brand with KBF Qatar and gain visibility among Kerala&apos;s
              most driven entrepreneurs and business leaders across Doha.
            </p>
          </div>
          <div className="flex flex-shrink-0 gap-3">
            <Button asChild variant="dark" size="lg">
              <Link href="/contact?type=sponsor" className="flex items-center gap-2">
                Become a Sponsor
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
