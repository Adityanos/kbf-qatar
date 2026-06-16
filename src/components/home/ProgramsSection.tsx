import Link from "next/link";

const programs = [
  {
    number: "01",
    title: "Training Sessions",
    desc: "Expert-led workshops covering entrepreneurship, finance, marketing, and professional skills.",
    href: "/programs#training",
  },
  {
    number: "02",
    title: "Business Meet",
    desc: "Regular gatherings where members connect, share ideas, and explore business collaborations.",
    href: "/programs#business-meet",
  },
  {
    number: "03",
    title: "Annual Conclave",
    desc: "The flagship annual event — keynotes, panel discussions, awards, and a gala celebration.",
    href: "/programs#conclave",
  },
  {
    number: "04",
    title: "Education Series",
    desc: "A multi-session curriculum focused on business acumen, leadership, and professional growth.",
    href: "/programs#education",
  },
  {
    number: "05",
    title: "Virtual Expo",
    desc: "A digital showcase platform for member businesses to reach audiences in Qatar and beyond.",
    href: "/programs#expo",
  },
];

export function ProgramsSection() {
  return (
    <section className="min-h-screen bg-ink flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">

        {/* Header */}
        <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-6">
          Programs
        </p>
        <h2
          className="font-display font-normal text-white leading-[1.15] tracking-tight mb-20"
          style={{ fontSize: "clamp(26px, 3.5vw, 48px)" }}
        >
          Programs that accelerate your business journey
        </h2>

        {/* Numbered rows */}
        <div>
          {programs.map(({ number, title, desc, href }) => (
            <Link
              key={number}
              href={href}
              className="group flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-0 py-8 lg:py-10 transition-all duration-300"
              style={{ borderTop: "1px solid #1f1f1f" }}
            >
              {/* Number */}
              <span
                className="font-display font-normal text-[#252525] group-hover:text-accent transition-colors duration-300 flex-shrink-0"
                style={{ fontSize: "clamp(36px, 4vw, 56px)", lineHeight: 1, minWidth: "140px" }}
              >
                {number}
              </span>

              {/* Title + desc */}
              <div className="flex-1 lg:px-8">
                <h3 className="text-white text-[18px] lg:text-[22px] font-light mb-1.5 group-hover:text-accent/80 transition-colors duration-300">
                  {title}
                </h3>
                <p className="text-[#555] text-[14px] leading-relaxed">{desc}</p>
              </div>

              {/* Learn more */}
              <span className="text-[#333] text-[12px] tracking-[1px] uppercase group-hover:text-accent transition-colors duration-300 flex-shrink-0 lg:w-[120px] lg:text-right">
                Learn more →
              </span>
            </Link>
          ))}
          <div style={{ borderTop: "1px solid #1f1f1f" }} />
        </div>

        {/* View all */}
        <div className="mt-14">
          <Link
            href="/programs"
            className="inline-flex items-center gap-3 text-[11px] tracking-[2px] uppercase text-white/30 hover:text-accent transition-colors duration-200"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "2px" }}
          >
            View all programs →
          </Link>
        </div>
      </div>
    </section>
  );
}
