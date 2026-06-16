import { GraduationCap, Network, Users, Handshake } from "lucide-react";

const pillars = [
  {
    icon: GraduationCap,
    title: "Training",
    description:
      "Expert-led business and professional development sessions designed to sharpen skills and expand knowledge.",
  },
  {
    icon: Network,
    title: "Network",
    description:
      "Connect with members, business leaders, and entrepreneurs across Qatar's thriving Kerala community.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "A close-knit, supportive Kerala business community in Qatar that uplifts and celebrates every member.",
  },
  {
    icon: Handshake,
    title: "Together",
    description:
      "Collaborate on initiatives, co-create opportunities, and grow stronger as a unified professional forum.",
  },
];

export function FeatureCards() {
  return (
    <section className="bg-ivory py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <div className="max-w-xl mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-accent" />
            <span className="text-text-muted text-xs font-semibold tracking-[0.15em] uppercase">
              Why KBF Qatar
            </span>
          </div>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-light text-ink leading-[1.2] tracking-tight">
            Four pillars that define{" "}
            <span className="font-semibold">the KBF experience</span>
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-ivory border border-stone rounded-2xl p-7 hover:shadow-[0_8px_30px_-4px_rgb(0,0,0,0.12)] hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300">
                <Icon className="w-5 h-5 text-accent" />
              </div>
              {/* Content */}
              <h3 className="text-base font-semibold text-ink mb-3 tracking-tight">{title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{description}</p>
              {/* Accent line */}
              <div className="mt-6 h-px w-8 bg-accent/40 group-hover:w-12 group-hover:bg-accent transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
