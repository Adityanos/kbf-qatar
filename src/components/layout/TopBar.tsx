"use client";

import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon, XIcon } from "@/components/ui/social-icons";

export function TopBar() {
  return (
    <div className="bg-ink text-white/70 text-xs py-2.5 hidden md:block border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        {/* Left: contact */}
        <div className="flex items-center gap-6">
          <a
            href="mailto:kbf@kbfqatar.com"
            className="flex items-center gap-1.5 hover:text-accent transition-colors duration-200"
          >
            <Mail className="w-3 h-3" />
            kbf@kbfqatar.com
          </a>
          <a
            href="tel:+97466267160"
            className="flex items-center gap-1.5 hover:text-accent transition-colors duration-200"
          >
            <Phone className="w-3 h-3" />
            +974 6626 7160
          </a>
        </div>

        {/* Right: social + auth */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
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
                aria-label={`KBF Qatar on ${label}`}
                className="text-white/40 hover:text-accent transition-colors duration-200"
              >
                <Icon className="w-3 h-3" />
              </a>
            ))}
          </div>
          <div className="w-px h-3 bg-white/15" />
          <Link href="/membership" className="text-accent font-medium hover:text-accent-dark transition-colors duration-200">
            Be A Member
          </Link>
        </div>
      </div>
    </div>
  );
}
