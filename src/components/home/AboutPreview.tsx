import Link from "next/link";

export function AboutPreview() {
  return (
    <section className="min-h-screen bg-cream flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">

        {/* Eyebrow */}
        <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-16 lg:mb-20">
          About Us
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: heading + dark card */}
          <div>
            <h2
              className="font-display font-normal text-ink leading-[1.15] tracking-tight mb-12"
              style={{ fontSize: "clamp(30px, 4vw, 54px)" }}
            >
              Uniting Kerala&apos;s finest business minds across Qatar
            </h2>

            {/* Dark accent card */}
            <div className="bg-ink p-8 lg:p-10">
              <p className="text-accent text-[11px] tracking-[3px] uppercase mb-5 font-light">
                Est. 2015
              </p>
              <p className="text-white/40 text-[14px] leading-[1.9]">
                Kerala Business Forum Qatar — where ambition meets community in the heart of Doha.
              </p>
            </div>
          </div>

          {/* Right: body text + link */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[#666] text-[16px] leading-[1.9] mb-6">
                Founded in 2015, Kerala Business Forum Qatar was established to create a strong, supportive, and growth-oriented professional community for businesspeople and entrepreneurs of Kerala origin residing in Qatar.
              </p>
              <p className="text-[#666] text-[16px] leading-[1.9] mb-12">
                Over the years, KBF Qatar has grown into a respected institution in Doha&apos;s business landscape — conducting training programs, networking events, educational series, and community initiatives that benefit hundreds of members across all industries.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 text-ink text-[12px] tracking-[2px] uppercase hover:text-accent transition-colors duration-200 group"
                style={{ borderBottom: "1px solid currentColor", paddingBottom: "2px" }}
              >
                Learn More{" "}
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
