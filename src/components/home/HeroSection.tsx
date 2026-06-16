import Link from "next/link";

export function HeroSection() {
  return (
    <section className="min-h-screen bg-ink flex flex-col justify-center relative overflow-hidden">
      {/* Subtle accent dot field — bottom-right */}
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: "560px",
          height: "560px",
          backgroundImage: "radial-gradient(circle, rgba(171,191,59,0.12) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at bottom right, black 30%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">
        {/* Eyebrow */}
        <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-10 lg:mb-14">
          Kerala Business Forum Qatar
        </p>

        {/* Heading */}
        <h1
          className="font-display font-normal text-white leading-[1.1] tracking-tight mb-8 max-w-[840px]"
          style={{ fontSize: "clamp(38px, 5.5vw, 76px)" }}
        >
          Where Kerala&apos;s{" "}
          <em className="text-accent not-italic">Business Leaders</em>{" "}
          in Qatar{" "}
          <em className="text-accent not-italic">Connect</em>{" "}
          and Grow Together
        </h1>

        {/* Subtext */}
        <p className="text-[#777] text-[16px] leading-[1.9] mb-14 max-w-[500px]">
          A professional community of 280+ entrepreneurs, executives, and business professionals of Kerala origin, united across Doha.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20 lg:mb-28">
          <Link
            href="/membership"
            className="inline-flex items-center justify-center bg-accent text-ink text-[11px] tracking-[2px] uppercase px-8 py-4 font-medium hover:bg-accent-dark transition-colors duration-200"
          >
            Become a Member
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center justify-center text-[11px] tracking-[2px] uppercase px-8 py-4 text-white/40 hover:text-white hover:border-white/40 transition-all duration-200"
            style={{ border: "1px solid rgba(255,255,255,0.15)" }}
          >
            Our Story
          </Link>
        </div>

        {/* Stats bar */}
        <div className="pt-10" style={{ borderTop: "1px solid #1e1e1e" }}>
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {[
              { value: "280+", label: "Members" },
              { value: "10+", label: "Years Active" },
              { value: "50+", label: "Programs" },
              { value: "Doha", label: "Qatar" },
            ].map(({ value, label }, i) => (
              <div
                key={label}
                className={i > 0 ? "pl-6 lg:pl-10" : ""}
                style={i > 0 ? { borderLeft: "1px solid #1e1e1e" } : {}}
              >
                <div
                  className="font-display font-normal text-accent"
                  style={{ fontSize: "clamp(24px, 2.8vw, 38px)" }}
                >
                  {value}
                </div>
                <div className="text-[#555] text-[10px] tracking-[2px] uppercase mt-1.5">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
