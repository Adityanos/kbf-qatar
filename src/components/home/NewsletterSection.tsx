"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <section className="bg-ink py-20 lg:py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-2xl mx-auto px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-8 bg-accent" />
          <span className="text-accent text-xs font-semibold tracking-[0.15em] uppercase">
            Newsletter
          </span>
          <div className="h-px w-8 bg-accent" />
        </div>

        <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-white leading-[1.25] tracking-tight mb-4">
          Stay connected with{" "}
          <span className="font-semibold">KBF Qatar</span>
        </h2>
        <p className="text-white/40 text-base leading-relaxed mb-10">
          Get updates on events, programs, and community news delivered to your inbox.
        </p>

        {submitted ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/25 flex items-center justify-center">
              <Check className="w-5 h-5 text-accent" />
            </div>
            <p className="text-white/70 text-sm">You&apos;re subscribed. Welcome to the KBF community.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              aria-label="Email for newsletter"
              className="flex-1 bg-white/6 border-white/12 text-white placeholder:text-white/25 focus:ring-accent focus:border-transparent"
            />
            <Button type="submit" variant="default" size="default" disabled={loading} className="flex-shrink-0">
              {loading ? (
                <span className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-[spin_0.7s_linear_infinite]" />
              ) : (
                <>Subscribe <ArrowRight className="w-4 h-4" /></>
              )}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
