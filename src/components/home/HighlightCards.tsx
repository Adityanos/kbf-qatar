import Link from "next/link";
import { ArrowRight, BookOpen, UserPlus, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const highlights = [
  {
    icon: BookOpen,
    title: "KBF Story",
    description:
      "Discover how KBF Qatar started from humble beginnings to become the premier Kerala business forum in Qatar — a journey of vision, perseverance, and community.",
    href: "/about",
    gradient: "from-navy to-navy-light",
    iconColor: "text-gold",
  },
  {
    icon: UserPlus,
    title: "How to Become a Member",
    description:
      "Join a community of 280+ Kerala entrepreneurs and business professionals. The application process is simple, straightforward, and welcoming.",
    href: "/membership",
    gradient: "from-green to-green-dark",
    iconColor: "text-white",
  },
  {
    icon: GraduationCap,
    title: "Education Series",
    description:
      "Explore our curated education programs designed to enhance business acumen, leadership skills, and industry knowledge for Qatar's Kerala professionals.",
    href: "/programs#education",
    gradient: "from-gold-dark to-gold",
    iconColor: "text-white",
  },
];

export function HighlightCards() {
  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-gold/8 border border-gold/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold text-xs font-semibold tracking-wide uppercase">
              Learn More
            </span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-navy mb-4">
            Explore KBF Qatar
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm leading-relaxed">
            From our founding story to membership and education — everything you
            need to know about KBF Qatar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {highlights.map(({ icon: Icon, title, description, href, gradient, iconColor }) => (
            <article
              key={title}
              className="group rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Card header */}
              <div className={`bg-gradient-to-br ${gradient} p-8 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
                <div className={`w-12 h-12 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
              </div>

              {/* Card body */}
              <div className="p-6 flex flex-col flex-1 bg-white">
                <h3 className="text-lg font-bold text-navy mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-5">
                  {description}
                </p>
                <Button asChild variant="link" className="w-fit px-0 group/btn">
                  <Link href={href} className="flex items-center gap-2 text-green font-semibold text-sm">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </Link>
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
