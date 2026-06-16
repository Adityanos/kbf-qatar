import Link from "next/link";

const benefits = [
  "Access to 280+ professional network",
  "Monthly training sessions and workshops",
  "Annual Conclave invitation",
  "Business directory listing",
  "Exclusive member networking events",
  "Awards and recognition programs",
];

export function MembershipCTA() {
  return (
    <section className="min-h-screen bg-cream flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: heading + copy + CTA */}
          <div>
            <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-8">
              Membership
            </p>
            <h2
              className="font-display font-normal text-ink leading-[1.15] tracking-tight mb-7"
              style={{ fontSize: "clamp(30px, 4vw, 54px)" }}
            >
              Join Kerala&apos;s most impactful business community in Qatar
            </h2>
            <p className="text-[#666] text-[16px] leading-[1.9] mb-10">
              Membership is open to business professionals, entrepreneurs, and executives of Kerala origin based in Qatar. Applications are reviewed by the managing committee.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/membership"
                className="inline-flex items-center justify-center bg-accent text-ink text-[11px] tracking-[2px] uppercase px-8 py-4 font-medium hover:bg-accent-dark transition-colors duration-200"
              >
                Apply for Membership
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center text-[11px] tracking-[2px] uppercase px-8 py-4 text-ink/50 hover:text-ink transition-colors duration-200"
                style={{ border: "1px solid rgba(0,0,0,0.15)" }}
              >
                Ask a Question
              </Link>
            </div>
          </div>

          {/* Right: dark premium invite card */}
          <div className="bg-ink p-10 lg:p-14">
            <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-8">
              Member Benefits
            </p>
            <ul className="flex flex-col gap-5 mb-10">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-4">
                  <span className="text-accent text-[14px] flex-shrink-0 mt-0.5 leading-none">✦</span>
                  <span className="text-white/50 text-[14px] leading-relaxed">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="pt-8" style={{ borderTop: "1px solid #1e1e1e" }}>
              <p className="text-white/15 text-[11px] tracking-[2px] uppercase">
                Membership by application and committee approval
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
