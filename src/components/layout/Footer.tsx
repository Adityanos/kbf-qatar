import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, XIcon } from "@/components/ui/social-icons";

const footerNav = [
  {
    title: "Organisation",
    links: [
      { label: "About KBF", href: "/about" },
      { label: "Committee", href: "/about#managing-committee" },
      { label: "Members", href: "/about#members" },
      { label: "Membership", href: "/membership" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Training Sessions", href: "/programs#training" },
      { label: "Business Meet", href: "/programs#business-meet" },
      { label: "Conclave", href: "/programs#conclave" },
      { label: "Education Series", href: "/programs#education" },
      { label: "Virtual Expo", href: "/programs#expo" },
    ],
  },
  {
    title: "Media & Links",
    links: [
      { label: "Photo Gallery", href: "/media#photos" },
      { label: "Video Gallery", href: "/media#videos" },
      { label: "News", href: "/media#news" },
      { label: "Podcasts", href: "/media#podcasts" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* Brand block */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 group mb-6">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-ink font-bold text-sm leading-none">KBF</span>
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-tight">Kerala Business Forum</p>
                <p className="text-white/40 text-[10px] font-medium tracking-[0.15em] uppercase mt-0.5">Qatar</p>
              </div>
            </Link>

            <p className="text-white/45 text-sm leading-relaxed mb-6 max-w-[280px]">
              A professional forum for entrepreneurs and business leaders of Kerala origin in Qatar.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-2.5 mb-8">
              {[
                { Icon: FacebookIcon, label: "Facebook" },
                { Icon: InstagramIcon, label: "Instagram" },
                { Icon: LinkedinIcon, label: "LinkedIn" },
                { Icon: YoutubeIcon, label: "YouTube" },
                { Icon: XIcon, label: "X" },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/8 hover:bg-accent hover:text-ink flex items-center justify-center text-white/40 transition-all duration-200"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            {/* Contact details */}
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-3.5 h-3.5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-white/40 text-xs leading-relaxed">
                  IICC, Hilal, Doha, Qatar
                </span>
              </li>
              <li>
                <a href="mailto:kbf@kbfqatar.com" className="flex items-center gap-2.5 text-white/40 hover:text-accent text-xs transition-colors duration-200">
                  <Mail className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  kbf@kbfqatar.com
                </a>
              </li>
              <li>
                <a href="tel:+97455806699" className="flex items-center gap-2.5 text-white/40 hover:text-accent text-xs transition-colors duration-200">
                  <Phone className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                  +974 5580 6699
                </a>
              </li>
            </ul>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {footerNav.map((section) => (
              <div key={section.title}>
                <p className="text-white text-xs font-semibold uppercase tracking-[0.12em] mb-4">
                  {section.title}
                </p>
                <ul className="flex flex-col gap-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-white/40 hover:text-accent text-sm transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Kerala Business Forum Qatar. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="text-white/25 hover:text-white/60 text-xs transition-colors duration-200">Privacy Policy</Link>
            <Link href="/terms" className="text-white/25 hover:text-white/60 text-xs transition-colors duration-200">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
