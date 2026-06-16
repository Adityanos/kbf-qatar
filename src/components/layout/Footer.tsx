import Link from "next/link";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, XIcon } from "@/components/ui/social-icons";

const footerNav = [
  {
    title: "Organisation",
    links: [
      { label: "About KBF", href: "/about" },
      { label: "Our Committee", href: "/about#managing-committee" },
      { label: "Membership", href: "/membership" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "Training Sessions", href: "/programs#training" },
      { label: "Business Meet", href: "/programs#business-meet" },
      { label: "Annual Conclave", href: "/programs#conclave" },
      { label: "Education Series", href: "/programs#education" },
      { label: "Virtual Expo", href: "/programs#expo" },
    ],
  },
  {
    title: "Media & Links",
    links: [
      { label: "Photo Gallery", href: "/media#photos" },
      { label: "Video Gallery", href: "/media#videos" },
      { label: "News & Updates", href: "/media#news" },
      { label: "Podcasts", href: "/media#podcasts" },
    ],
  },
];

const socialLinks = [
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: LinkedinIcon, label: "LinkedIn" },
  { Icon: YoutubeIcon, label: "YouTube" },
  { Icon: XIcon, label: "X" },
];

export function Footer() {
  return (
    <footer className="bg-ink" style={{ borderTop: "1px solid #1a1a1a" }}>
      <div className="max-w-[1200px] mx-auto px-6 lg:px-10 pt-20 pb-8">

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-7 group">
              <span className="font-display text-accent text-[20px] font-normal tracking-[3px] block group-hover:opacity-80 transition-opacity duration-200">
                KBF
              </span>
              <span className="text-white/20 text-[8px] tracking-[2px] uppercase font-light mt-1 block">
                Kerala Business Forum Qatar
              </span>
            </Link>

            <p className="text-white/30 text-[14px] leading-[1.8] mb-8 max-w-[200px]">
              A professional forum for Kerala business leaders and entrepreneurs in Doha.
            </p>

            {/* Social */}
            <div className="flex items-center gap-2.5 mb-8">
              {socialLinks.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-8 h-8 flex items-center justify-center text-white/25 hover:text-accent border border-[#2a2a2a] hover:border-accent transition-all duration-200"
                >
                  <Icon className="w-3 h-3" />
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-2">
              <a href="mailto:kbf@kbfqatar.com" className="text-white/25 text-[13px] hover:text-accent transition-colors duration-200">
                kbf@kbfqatar.com
              </a>
              <a href="tel:+97466267160" className="text-white/25 text-[13px] hover:text-accent transition-colors duration-200">
                +974 6626 7160
              </a>
              <span className="text-white/20 text-[13px] leading-relaxed">
                IICC, Nuaija, Al Thumama,<br />Doha, Qatar
              </span>
            </div>
          </div>

          {/* Nav columns */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {footerNav.map(({ title, links }) => (
              <div key={title}>
                <p className="text-[11px] tracking-[3px] uppercase text-accent font-light mb-7">
                  {title}
                </p>
                <ul className="flex flex-col gap-3.5">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-white/30 hover:text-white text-[14px] transition-colors duration-200"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid #1e1e1e" }}>
          <p className="text-white/15 text-[12px] tracking-wide">
            © 2025 Kerala Business Forum Qatar. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-white/15 hover:text-white/40 text-[12px] transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-white/15 hover:text-white/40 text-[12px] transition-colors duration-200">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
