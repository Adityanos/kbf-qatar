import Link from "next/link";
import { ArrowRight, Image, Video, Newspaper, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

const mediaItems = [
  {
    icon: Image,
    title: "Photo Gallery",
    description: "Moments captured from KBF Qatar events, programs, and community gatherings.",
    href: "/media#photos",
    count: "200+ Photos",
    gradient: "from-green/80 to-navy/80",
    bg: "bg-green/8",
    border: "border-green/20",
  },
  {
    icon: Video,
    title: "Video Gallery",
    description: "Watch highlights, keynotes, and event recordings from across KBF Qatar's programs.",
    href: "/media#videos",
    count: "50+ Videos",
    gradient: "from-navy/80 to-green/80",
    bg: "bg-navy/8",
    border: "border-navy/20",
  },
  {
    icon: Newspaper,
    title: "News & Updates",
    description: "Stay up to date with the latest news, announcements, and achievements from KBF Qatar.",
    href: "/media#news",
    count: "Latest Updates",
    gradient: "from-gold/70 to-navy/80",
    bg: "bg-gold/8",
    border: "border-gold/20",
  },
  {
    icon: Mic,
    title: "Podcasts",
    description: "Listen to insightful conversations with business leaders, entrepreneurs, and industry experts.",
    href: "/media#podcasts",
    count: "Episodes Available",
    gradient: "from-purple-600/70 to-navy/80",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
];

export function MediaPreview() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 bg-navy/8 border border-navy/15 rounded-full px-4 py-1.5 mb-4">
              <span className="text-navy text-xs font-semibold tracking-wide uppercase">
                Media Center
              </span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-bold text-navy">
              KBF in the spotlight
            </h2>
            <p className="text-slate-500 text-sm mt-2 max-w-md leading-relaxed">
              Explore photos, videos, news, and podcasts from KBF Qatar&apos;s
              community activities and events.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/media" className="flex items-center gap-2 flex-shrink-0">
              Visit Media Center
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {mediaItems.map(({ icon: Icon, title, description, href, count, gradient, bg, border }) => (
            <Link
              key={title}
              href={href}
              className={`group rounded-2xl border ${border} ${bg} overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col`}
            >
              {/* Visual header */}
              <div className={`h-36 bg-gradient-to-br ${gradient} relative flex items-center justify-center`}>
                <Icon className="w-12 h-12 text-white/80 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute bottom-3 left-3">
                  <span className="text-white/80 text-xs font-semibold bg-black/20 px-2.5 py-1 rounded-full">
                    {count}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-bold text-navy text-base mb-2 group-hover:text-green transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed flex-1">
                  {description}
                </p>
                <div className="flex items-center gap-1 text-green text-xs font-semibold mt-4">
                  Explore
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
