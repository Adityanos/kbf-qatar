const pillars = [
  {
    title: "Networking",
    desc: "Connect with 280+ Kerala business professionals across industries in Qatar. Build relationships that create opportunities.",
    dark: false,
  },
  {
    title: "Learning",
    desc: "Training sessions, education series, and expert workshops designed to sharpen your competitive edge in the Gulf.",
    dark: false,
  },
  {
    title: "Community",
    desc: "A warm, inclusive forum built on shared values — celebrating Kerala's culture, collective ambition, and success stories.",
    dark: false,
  },
  {
    title: "Growth",
    desc: "Programs, partnerships, and platforms that help members accelerate their business journey in Qatar and beyond.",
    dark: true,
  },
];

export function FeatureCards() {
  return (
    <section className="min-h-screen bg-white flex flex-col justify-center">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 py-24 lg:py-[120px] w-full">

        {/* Header */}
        <p className="text-accent text-[11px] tracking-[3px] uppercase font-light mb-6">
          Why KBF Qatar
        </p>
        <h2
          className="font-display font-normal text-ink leading-[1.15] tracking-tight mb-20"
          style={{ fontSize: "clamp(26px, 3.5vw, 48px)" }}
        >
          Four pillars that define KBF
        </h2>

        {/* 2×2 grid separated by 1px lines */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2"
          style={{ border: "1px solid #e8e4db" }}
        >
          {pillars.map(({ title, desc, dark }) => (
            <div
              key={title}
              className={`p-10 lg:p-14 ${dark ? "bg-ink" : "bg-white"}`}
              style={{ border: "1px solid #e8e4db" }}
            >
              {/* Accent rule */}
              <div
                className="mb-8"
                style={{ width: "32px", height: "2px", background: "#abbf3b" }}
              />
              <h3
                className={`font-display font-normal text-[26px] mb-4 ${dark ? "text-white" : "text-ink"}`}
              >
                {title}
              </h3>
              <p className={`text-[15px] leading-[1.85] ${dark ? "text-white/35" : "text-[#666]"}`}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
