import Link from "next/link";
import { ArrowRight, Presentation, Users, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

const featured = [
  {
    icon: Presentation,
    label: "Training",
    title: "Business Training Sessions",
    description:
      "Monthly expert-led workshops covering entrepreneurship, finance, leadership, and professional skills — designed for Kerala business professionals in Qatar.",
    href: "/programs#training",
  },
  {
    icon: Users,
    label: "Networking",
    title: "Business Meet",
    description:
      "Regular gatherings where members connect, exchange ideas, and explore collaborations that grow careers and businesses.",
    href: "/programs#business-meet",
  },
  {
    icon: Trophy,
    label: "Flagship",
    title: "Annual Conclave",
    description:
      "KBF Qatar's premier annual event — keynotes, panel discussions, awards, and a grand celebration of Kerala's business achievements in Qatar.",
    href: "/programs#conclave",
  },
];

export function ProgramsSection() {
  return (
    <section className="bg-ink py-24 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(171,191,59,0.04) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-8 bg-accent" />
              <span className="text-accent text-xs font-semibold tracking-[0.15em] uppercase">
                Programs
              </span>
            </div>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-white leading-[1.2] tracking-tight">
              Programs that{" "}
              <span className="font-semibold">accelerate your</span>{" "}
              business journey
            </h2>
          </div>
          <Button asChild variant="outline-light" size="default">
            <Link href="/programs" className="flex items-center gap-2 flex-shrink-0">
              All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Program cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featured.map(({ icon: Icon, label, title, description, href }, i) => (
            <Link
              key={title}
              href={href}
              className="group relative bg-white/4 border border-white/8 rounded-2xl p-8 hover:bg-white/7 hover:border-accent/30 transition-all duration-300"
            >
              {/* Number */}
              <span className="absolute top-7 right-7 text-white/10 text-5xl font-bold leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Icon + label */}
              <div className="flex items-center gap-3 mb-7">
                <div className="w-9 h-9 rounded-lg bg-accent/15 flex items-center justify-center group-hover:bg-accent/25 transition-colors duration-300">
                  <Icon className="w-4.5 h-4.5 text-accent" style={{ width: "18px", height: "18px" }} />
                </div>
                <span className="text-accent text-xs font-semibold tracking-[0.12em] uppercase">{label}</span>
              </div>

              <h3 className="text-white text-lg font-semibold mb-3 leading-snug pr-12">{title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{description}</p>

              <div className="mt-8 flex items-center gap-2 text-accent/70 text-xs font-medium group-hover:text-accent transition-colors duration-200">
                Learn more
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
