"use client";

import { CheckCircle2, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="section-padding bg-cream">
      <Container size="narrow">
        <AnimatedSection>
          <div className="rounded-[2rem] border border-border-subtle bg-cream-deep/75 px-6 py-10 text-center shadow-card sm:px-12 sm:py-14">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-orange/25 text-espresso">
              <Mail className="h-5 w-5" />
            </div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
              Join the Zest Club
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Fresh drops, seasonal recipes &amp; playful perks
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-sans text-sm leading-relaxed text-espresso-soft sm:text-base">
              Be the first to hear when new fruit-inspired batches and gift
              boxes arrive. (Demonstration signup—no real emails are stored.)
            </p>

            {submitted ? (
              <div className="mx-auto mt-7 inline-flex items-center gap-2 rounded-full border border-green/40 bg-green/15 px-5 py-3 font-sans text-sm font-medium text-espresso">
                <CheckCircle2 className="h-4 w-4 text-green" />
                Thanks for joining the Zest Club! (Demo confirmation)
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-7 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 flex-1 rounded-full border border-espresso/20 bg-surface px-5 font-sans text-sm text-espresso placeholder:text-espresso-soft/70 focus:border-espresso focus:outline-none"
                />
                <Button type="submit" variant="primary" size="lg">
                  Subscribe
                </Button>
              </form>
            )}
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}
