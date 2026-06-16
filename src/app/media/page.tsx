import type { Metadata } from "next";
import Link from "next/link";
import { Play, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Media",
  description: "Explore KBF Qatar's photo gallery, video gallery, news updates, and podcasts.",
};

const photoGradients = [
  "from-[#1a1e0a] to-[#0f0f0f]",
  "from-[#0f0f0f] to-[#1c1c1c]",
  "from-[#1a1e0a] to-[#1c1c1c]",
  "from-[#0f0f0f] to-[#1a1e0a]",
  "from-[#1c1c1c] to-[#0f0f0f]",
  "from-[#1a1e0a] to-[#0f0f0f]",
  "from-[#0f0f0f] to-[#1c1c1c]",
  "from-[#1c1c1c] to-[#1a1e0a]",
  "from-[#0f0f0f] to-[#1a1e0a]",
];

const photoLabels = [
  "Annual Conclave 2024", "Training Session", "Business Meet",
  "Education Series", "Community Gathering", "Networking Event",
  "Virtual Expo", "Award Ceremony", "KBF Meeting",
];

const videos = [
  { id: 1, title: "KBF Qatar Annual Conclave 2024 Highlights", duration: "15:30", tag: "Event" },
  { id: 2, title: "Training Session: Entrepreneurship in Qatar", duration: "48:22", tag: "Training" },
  { id: 3, title: "Business Meet Q3 2024 Recap", duration: "8:45", tag: "Networking" },
  { id: 4, title: "Meet the Legend Series — Episode 5", duration: "55:10", tag: "Interview" },
  { id: 5, title: "Education Series: Digital Marketing for SMEs", duration: "42:18", tag: "Education" },
  { id: 6, title: "Virtual Expo 2023 — Opening Ceremony", duration: "22:50", tag: "Event" },
];

const news = [
  {
    id: 1, date: "Dec 15, 2024", tag: "Event",
    title: "KBF Qatar hosts landmark Annual Conclave in Doha",
    excerpt: "Kerala Business Forum Qatar successfully organised its annual flagship event with record attendance from Kerala business professionals across Qatar.",
  },
  {
    id: 2, date: "Nov 28, 2024", tag: "Programs",
    title: "New training series on entrepreneurship launched for 2025",
    excerpt: "KBF Qatar announces a comprehensive new training series designed to support Kerala entrepreneurs in building and scaling their businesses in Qatar.",
  },
  {
    id: 3, date: "Oct 10, 2024", tag: "Community",
    title: "KBF Qatar welcomes 50 new members in record intake",
    excerpt: "The forum saw its largest single intake of new members, reflecting growing interest among Kerala business professionals in Doha.",
  },
  {
    id: 4, date: "Sep 5, 2024", tag: "Events",
    title: "Virtual Expo 2024 opens for exhibitor registrations",
    excerpt: "KBF Qatar's popular Virtual Expo returns for 2024, providing a digital platform for member businesses to showcase their offerings.",
  },
];

const podcasts = [
  { id: 1, ep: "EP 12", title: "Building a Business Empire in Qatar", duration: "42 min" },
  { id: 2, ep: "EP 11", title: "Networking That Actually Works", duration: "35 min" },
  { id: 3, ep: "EP 10", title: "The Kerala Advantage in Gulf Business", duration: "51 min" },
  { id: 4, ep: "EP 09", title: "From Employee to Entrepreneur in Qatar", duration: "38 min" },
];

export default function MediaPage() {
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
            <span className="text-accent text-xs font-semibold tracking-[0.2em] uppercase">Media Center</span>
          </div>
          <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-light text-white leading-[1.1] tracking-tight max-w-3xl">
            <span className="font-semibold text-accent">KBF Qatar</span>{" "}
            in the spotlight
          </h1>
          <p className="text-white/40 text-lg mt-6 max-w-xl leading-relaxed">
            Photos, videos, news, and podcasts from KBF Qatar&apos;s events, programs, and community activities.
          </p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section id="photos" className="bg-cream py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8 bg-accent" />
            <h2 className="text-xl font-semibold text-ink tracking-tight">Photo Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {photoGradients.map((gradient, i) => (
              <div
                key={i}
                className={`group relative rounded-xl overflow-hidden aspect-video bg-gradient-to-br ${gradient} cursor-pointer hover:ring-2 hover:ring-accent/40 hover:ring-offset-2 hover:ring-offset-cream transition-all duration-300`}
              >
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                {/* Accent dot pattern overlay */}
                <div
                  className="absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `radial-gradient(circle, #abbf3b 1px, transparent 1px)`,
                    backgroundSize: "20px 20px",
                  }}
                />
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="text-white/60 text-xs font-medium bg-black/30 px-2 py-1 rounded-md backdrop-blur-sm">
                    {photoLabels[i]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery */}
      <section id="videos" className="bg-ink py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8 bg-accent" />
            <h2 className="text-xl font-semibold text-white tracking-tight">Video Gallery</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map(({ id, title, duration, tag }) => (
              <div
                key={id}
                className="group bg-white/4 border border-white/8 rounded-2xl overflow-hidden hover:bg-white/7 hover:border-accent/25 transition-all duration-300 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative h-44 bg-gradient-to-br from-[#1a1e0a] to-[#0f0f0f] flex items-center justify-center">
                  <div
                    className="absolute inset-0 opacity-[0.05]"
                    style={{
                      backgroundImage: `radial-gradient(circle, #abbf3b 1px, transparent 1px)`,
                      backgroundSize: "20px 20px",
                    }}
                  />
                  <div className="relative w-12 h-12 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center group-hover:bg-accent/30 group-hover:scale-110 transition-all duration-300">
                    <Play className="w-5 h-5 text-accent fill-accent ml-0.5" />
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white/70 text-xs px-2 py-1 rounded-md">{duration}</div>
                  <div className="absolute top-3 left-3 text-accent text-xs font-semibold bg-accent/10 border border-accent/20 px-2 py-1 rounded-md">{tag}</div>
                </div>
                <div className="p-5">
                  <h3 className="text-white text-sm font-medium leading-snug">{title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section id="news" className="bg-ivory py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8 bg-accent" />
            <h2 className="text-xl font-semibold text-ink tracking-tight">News & Updates</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {news.map(({ id, title, date, excerpt, tag }) => (
              <article
                key={id}
                className="group bg-ivory border border-stone rounded-2xl p-7 hover:border-accent/30 hover:shadow-[0_8px_30px_-4px_rgb(0,0,0,0.08)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-semibold text-accent tracking-wide">{tag}</span>
                  <span className="text-text-muted text-xs">{date}</span>
                </div>
                <h3 className="text-ink font-semibold text-base leading-snug mb-3 group-hover:text-accent/80 transition-colors duration-200">{title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{excerpt}</p>
                <div className="mt-5 flex items-center gap-1.5 text-accent text-xs font-semibold">
                  Read more <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Podcasts */}
      <section id="podcasts" className="bg-cream py-20 lg:py-28 border-t border-stone">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-px w-8 bg-accent" />
            <h2 className="text-xl font-semibold text-ink tracking-tight">Podcasts</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            {podcasts.map(({ id, ep, title, duration }) => (
              <div
                key={id}
                className="group flex items-center gap-4 bg-ivory border border-stone rounded-xl p-5 hover:border-accent/30 hover:shadow-sm transition-all duration-200 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-ink flex items-center justify-center flex-shrink-0 group-hover:bg-accent transition-colors duration-300">
                  <Play className="w-4 h-4 text-white fill-white ml-0.5 group-hover:text-ink group-hover:fill-ink transition-colors duration-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-ink text-sm font-medium leading-snug truncate">{title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-accent text-xs font-semibold">{ep}</span>
                    <span className="text-stone text-xs">·</span>
                    <span className="text-text-muted text-xs">{duration}</span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-stone group-hover:text-accent group-hover:translate-x-0.5 transition-all duration-200 flex-shrink-0" />
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild variant="outline" size="default">
              <Link href="#" className="flex items-center gap-2">View All Episodes <ArrowRight className="w-4 h-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
