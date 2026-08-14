import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";

import { SessionsSection } from "@/components/enroll/SessionsSection";
import { TierComparison } from "@/components/enroll/TierComparison";
import { FaqSection } from "@/components/enroll/FaqSection";
import { TbdBlock } from "@/components/enroll/TbdBlock";
import { ArrowRight, Check, ExternalLink, X } from "lucide-react";

const PAGE_URL = "https://author-ai-craft.lovable.app/enroll";

/* ---------------------------------------------------------------
 * Editable content switches.
 * Flip these by hand — no rebuild logic, no automation.
 * ------------------------------------------------------------- */

/** Paste the live Stripe Payment Link for the $100 deposit here. */
const STRIPE_DEPOSIT_URL = "";

/** Google Form for the live cohort application. */
const APPLICATION_FORM_URL = "https://forms.gle/YdYhhFRGSjwKYPn98";

/** Set to false once the December 1, 2026 early-pricing deadline passes. */
const EARLY_PRICING = true;

/** Set to false once all 10 cohort seats are filled. */
const SEATS_OPEN = true;

const SELF_PACED_BALANCE = EARLY_PRICING ? "$300" : "$400";
const SELF_PACED_TOTAL = EARLY_PRICING ? "$400" : "$500";
const LIVE_PRICE_EARLY = "$900";
const LIVE_PRICE_STANDARD = "$1,000";
const LIVE_PRICE = EARLY_PRICING ? LIVE_PRICE_EARLY : LIVE_PRICE_STANDARD;

const enrollSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "AI-Assisted Author: The Book You've Already Written",
  description:
    "Enroll in the self-paced course with a $100 deposit, or apply for the 10-seat live cohort starting January 2027.",
  provider: {
    "@type": "Organization",
    name: "AI-Assisted Author",
    url: "https://author-ai-craft.lovable.app/",
  },
  instructor: [
    { "@type": "Person", name: "Dr. Brad Miller" },
    { "@type": "Person", name: "Dr. Craig Van Slyke" },
  ],
  url: PAGE_URL,
  offers: [
    {
      "@type": "Offer",
      name: "Self-paced course",
      price: EARLY_PRICING ? "400" : "500",
      priceCurrency: "USD",
      url: PAGE_URL,
    },
    {
      "@type": "Offer",
      name: "Live cohort + self-paced course",
      price: EARLY_PRICING ? "900" : "1000",
      priceCurrency: "USD",
      url: PAGE_URL,
    },
  ],
};

function DepositButton({ className }: { className?: string }) {
  if (!STRIPE_DEPOSIT_URL) {
    return (
      <div className={className}>
        <Button size="lg" className="h-12 px-8 gap-2 w-full" disabled>
          Reserve your spot — $100
        </Button>
        <p className="text-xs text-muted-foreground mt-2">
          Checkout opens soon. Apply for the cohort or check back shortly.
        </p>
      </div>
    );
  }

  return (
    <div className={className}>
      <Button asChild size="lg" className="h-12 px-8 gap-2 w-full">
        <a href={STRIPE_DEPOSIT_URL}>
          Reserve your spot — $100
          <ArrowRight className="w-4 h-4" />
        </a>
      </Button>
      <p className="text-xs text-muted-foreground mt-2">
        Secure checkout via Stripe. Balance of {SELF_PACED_BALANCE} due January 2027.
      </p>
    </div>
  );
}

function ApplyButton({ className }: { className?: string }) {
  return (
    <div className={className}>
      <Button asChild size="lg" variant="outline" className="h-12 px-8 gap-2 w-full">
        <a href={APPLICATION_FORM_URL} target="_blank" rel="noopener noreferrer">
          {SEATS_OPEN ? "Apply for the January cohort" : "Join the next-cohort waitlist"}
          <ExternalLink className="w-4 h-4" />
        </a>
      </Button>
      <p className="text-xs text-muted-foreground mt-2">
        Opens a short application form in a new tab. Craig reads every one.
      </p>
    </div>
  );
}

const forYou = [
  "You have a real archive — episodes, posts, talks, or video you've already made.",
  "You can commit to session time plus the work between sessions.",
  "You want the finished book to sound like you, not like a machine.",
];

const notForYou = [
  "You have no existing content yet.",
  "You're looking for a ghostwriter to produce the book for you.",
  "You want AI to write your book for you.",
  "You can't invest the between-session working time.",
];

const Enroll = () => {
  return (
    <main className="min-h-screen bg-background">
      <Helmet>
        <title>Enroll — AI-Assisted Author</title>
        <meta
          name="description"
          content="Reserve your place in AI-Assisted Author with a $100 deposit, or apply for the 10-seat live cohort with Dr. Brad and Dr. Craig starting January 2027."
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content="Enroll — AI-Assisted Author" />
        <meta
          property="og:description"
          content="Reserve your place with a $100 deposit, or apply for the 10-seat live cohort starting January 2027."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://author-ai-craft.lovable.app/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{JSON.stringify(enrollSchema)}</script>
      </Helmet>

      <NavBar />

      {/* 1 · Hero */}
      <section className="relative px-4 py-20 md:py-24 overflow-hidden">
        <div className="absolute top-16 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-semibold text-foreground leading-tight mb-6 text-balance">
            Start the Book You've{" "}
            <span className="text-primary">Already Written</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Two ways in: work through the course at your own pace, or join ten people working alongside Dr. Brad and Dr. Craig live, beginning January 2027.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto text-left">
            <div className="rounded-xl border border-border bg-card p-6 flex flex-col">
              <h2 className="font-serif font-semibold text-xl text-foreground mb-1">Self-paced</h2>
              <p className="text-sm text-muted-foreground mb-4">
                {SELF_PACED_TOTAL} total · $100 today, {SELF_PACED_BALANCE} in January
              </p>
              <div className="mt-auto">
                <DepositButton />
              </div>
            </div>

            <div className="rounded-xl border border-primary/40 bg-primary/5 p-6 flex flex-col">
              <h2 className="font-serif font-semibold text-xl text-foreground mb-1">Live cohort</h2>
              <p className="text-sm text-muted-foreground mb-4">
                {LIVE_PRICE_EARLY} early · {LIVE_PRICE_STANDARD} standard · ten participants · application only
              </p>
              <div className="mt-auto">
                <ApplyButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 · The six live cohort sessions */}
      <SessionsSection />

      {/* 4 · Tier comparison */}
      <TierComparison />

      {/* 5 · Who this is for */}
      <section className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-10 text-center">
            Who This Is For — and Who It Isn't
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif font-medium text-lg text-foreground mb-4">
                This is for you if
              </h3>
              <ul className="space-y-3 mb-4">
                {forYou.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <TbdBlock label="Rough minimum archive size — hours of audio, or number of posts?" />
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif font-medium text-lg text-foreground mb-4">
                This isn't for you if
              </h3>
              <ul className="space-y-3">
                {notForYou.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted-foreground leading-relaxed">
                    <X className="w-4 h-4 text-muted-foreground/60 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6 · Pricing and terms */}
      <section id="pricing" className="py-20 px-4">
        <div className="container max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-8 text-center">
            Pricing and Terms
          </h2>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif font-medium text-lg text-foreground mb-3">
                Self-paced — $500 list
              </h3>
              <p className="mb-3">
                You pay a <strong className="text-foreground">$100 deposit</strong> today. The balance
                is due in January 2027, when the course opens.
              </p>
              <p>
                Deposit on or before <strong className="text-foreground">December 1, 2026</strong> and
                the balance is <strong className="text-foreground">$300</strong> — $400 in total.
                After December 1, the balance is{" "}
                <strong className="text-foreground">$400</strong> — $500 in total. The date of your
                deposit is what sets the price; there is no separate early-bird checkout.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="font-serif font-medium text-lg text-foreground mb-3">
                Live cohort — {LIVE_PRICE_EARLY} early / {LIVE_PRICE_STANDARD} standard
              </h3>
              <p className="mb-3">
                Ten participants. Nothing is purchased here — you apply, Craig reviews the
                application, and accepted applicants receive a payment link by email.
              </p>
              <p>
                Apply on or before <strong className="text-foreground">December 1, 2026</strong> and
                the cohort is <strong className="text-foreground">{LIVE_PRICE_EARLY}</strong>. After
                December 1, the cohort is <strong className="text-foreground">{LIVE_PRICE_STANDARD}</strong>.
                Includes six 90-minute live sessions and the full self-paced course. Starts January 2027.
              </p>
            </div>

            <TbdBlock
              label="Refund policy."
              hint="For example: deposit refundable through December 31, 2026."
            />
          </div>
        </div>
      </section>

      {/* 7 · Enrollment */}
      <section id="enroll" className="py-20 px-4 bg-secondary/30">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Ready When You Are
          </h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
            Reserve a place in the self-paced course, or apply for one of the ten cohort seats. The
            application takes about five minutes and opens in a new tab.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-left">
            <div className="rounded-xl border border-border bg-card p-6">
              <DepositButton />
            </div>
            <div className="rounded-xl border border-primary/40 bg-primary/5 p-6">
              <ApplyButton />
            </div>
          </div>
        </div>
      </section>

      {/* 8 · FAQ */}
      <FaqSection />

      {/* 9 · About */}
      <section className="py-20 px-4">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4">
            Dr. Brad and Dr. Craig
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Two educators who built this method on the belief that your best book isn't written from
            scratch — it's already scattered across the work you've made. They teach you to use AI as
            a colleague, never as a ghostwriter.
          </p>
          <Button asChild variant="outline" size="lg" className="gap-2">
            <Link to="/course#leaders">
              Read their full bios
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Enroll;
