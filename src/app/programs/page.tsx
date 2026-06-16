"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Presentation, Users, Trophy, GraduationCap, Monitor, Handshake, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsletterSection } from "@/components/home/NewsletterSection";

type Category = "All" | "Training" | "Networking" | "Community" | "Business";

const programs = [
  {
    id: "training",
    icon: Presentation,
    title: "Training Sessions",
    category: "Training" as Category,
    description:
      "Expert-led workshops covering entrepreneurship, finance, marketing, digital transformation, and professional skills — designed to equip members with practical tools for business success.",
    frequency: "Monthly",
    location: "Doha, Qatar",
    highlights: ["Industry expert speakers", "Interactive workshops", "Certificate of participation"],
  },
  {
    id: "business-meet",
    icon: Users,
    title: "Business Meet",
    category: "Business" as Category,
    description:
      "Regular gatherings where KBF Qatar members connect, share business ideas, explore collaborations, and strengthen the Kerala business community in Qatar.",
    frequency: "Bi-monthly",
    location: "Doha, Qatar",
    highlights: ["Open networking", "Business idea sharing", "Collaboration opportunities"],
  },
  {
    id: "conclave",
    icon: Trophy,
    title: "Annual Conclave",
    category: "Community" as Category,
    description:
      "The flagship annual event of KBF Qatar — keynotes, panel discussions, awards, and a grand celebration of Kerala&apos;s business achievements in Qatar.",
    frequency: "Annual",
    location: "Doha, Qatar",
    highlights: ["Keynote addresses", "Awards & recognition", "Gala dinner"],
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Education Series",
    category: "Training" as Category,
    description:
      "A curated multi-session educational series focused on business acumen, leadership development, and professional growth for Kerala professionals in Qatar.",
    frequency: "Quarterly",
    location: "Doha & Online",
    highlights: ["Structured curriculum", "Expert mentors", "Practical assignments"],
  },
  {
    id: "expo",
    icon: Monitor,
    title: "Virtual Expo",
    category: "Business" as Category,
    description:
      "A digital showcase platform where KBF Qatar members can exhibit their businesses, products, and services to a wide audience both within and beyond the community.",
    frequency: "Annual",
    location: "Online",
    highlights: ["Virtual exhibition", "B2B meetings", "Live presentations"],
  },
  {
    id: "networking",
    icon: Handshake,
    title: "Member Networking",
    category: "Networking" as Category,
    description:
      "Exclusive networking events designed to foster meaningful professional connections between KBF Qatar members across different industries.",
    frequency: "Quarterly",
    location: "Doha, Qatar",
    highlights: ["Structured networking", "Industry roundtables", "One-on-one introductions"],
  },
  {
    id: "legend",
    icon: Trophy,
    title: "Meet the Legend",
    category: "Community" as Category,
    description:
      "An inspiring talk series where iconic business leaders of Kerala origin share their journeys, insights, and advice with the KBF Qatar community.",
    frequency: "Periodic",
    location: "Doha, Qatar",
    highlights: ["Inspirational leaders", "Life stories", "Open Q&A"],
  },
];

const categories: Category[] = ["All", "Training", "Networking", "Community", "Business"];

export default function ProgramsPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = programs.filter((p) => active === "All" || p.category === active);

  return (
    <>
      {/* Hero */}
      <section className="bg-ink py-24 lg:py-32 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: "radial-gradient(circle, rgba(171,191,59,0.05) 0%, transparent 70%)", transform: "translate(30%,-30%)" }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">Programs & Events</span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight max-w-3xl">
            Programs that{" "}
            <span className="font-semibold text-accent">accelerate</span>{" "}
            your business journey
          </h1>
          <p className="text-white/40 text-lg mt-6 max-w-xl leading-relaxed">
            From training and education to networking and flagship events — a rich calendar built for every member.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <div className="bg-ivory border-b border-stone sticky top-16 lg:top-[calc(4.5rem)] z-30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex gap-2 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 min-h-[40px] ${
                active === cat
                  ? "bg-ink text-white shadow-sm"
                  : "bg-white/60 text-text-secondary border border-stone hover:border-ink/20 hover:text-ink"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Programs grid */}
      <section className="bg-ivory py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map(({ id, icon: Icon, title, category, description, frequency, location, highlights }) => (
              <article
                key={id}
                id={id}
                className="group bg-ivory border border-stone rounded-2xl overflow-hidden hover:shadow-[0_8px_30px_-4px_rgb(0,0,0,0.10)] hover:border-accent/30 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
              >
                {/* Card top bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-accent/60 via-accent to-accent/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="p-7 flex flex-col flex-1">
                  {/* Icon + category */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-xs font-semibold text-text-muted tracking-wide">{category}</span>
                  </div>

                  <h2 className="text-lg font-semibold text-ink mb-3 leading-snug">{title}</h2>
                  <p className="text-text-muted text-sm leading-relaxed flex-1 mb-6">{description}</p>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="flex items-center gap-1.5 text-xs text-text-muted">
                      <Calendar className="w-3.5 h-3.5" /> {frequency}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-text-muted">
                      <MapPin className="w-3.5 h-3.5" /> {location}
                    </span>
                  </div>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-1.5 mb-7">
                    {highlights.map((h) => (
                      <span key={h} className="text-xs bg-accent/8 text-ink/70 border border-accent/15 px-2.5 py-1 rounded-full">
                        {h}
                      </span>
                    ))}
                  </div>

                  <Button asChild variant="outline" size="sm">
                    <Link href="/contact" className="flex items-center justify-center gap-2">
                      Enquire <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream py-20 lg:py-24 border-t border-stone">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-[clamp(1.5rem,3vw,2.25rem)] font-light text-ink mb-4 tracking-tight">
            Want to <span className="font-semibold">participate?</span>
          </h2>
          <p className="text-text-secondary text-base leading-relaxed mb-8 max-w-lg mx-auto">
            Become a KBF Qatar member to access all programs, events, and the growing Kerala business community in Qatar.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" variant="dark">
              <Link href="/membership" className="flex items-center gap-2">Become a Member <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
