import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Heart, Sparkles, Users } from "lucide-react";

import { PageHero } from "../components/Layout/PageHero";
import { SectionHeading } from "../components/Layout/SectionHeading";

import banner from "../assets/banner-wedding.jpg";
import craft from "../assets/cat-banarasi.jpg";

const pillars = [
  {
    icon: Heart,
    title: "Made with intent",
    body: "Every saree begins with a story, a woman, an occasion. Nothing is mass-produced.",
  },
  {
    icon: Users,
    title: "For the weavers",
    body: "Fair wages, generational tools, and safe ateliers across Varanasi, Kanchipuram, and Chanderi.",
  },
  {
    icon: Award,
    title: "Heritage first",
    body: "We revive endangered techniques — pure zari, hand-drawn jala, meenakari and more.",
  },
  {
    icon: Sparkles,
    title: "Quiet luxury",
    body: "Restraint over ornament. The weave is the hero — always.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Est. in the heart of India"
        title="A house built on threads and promises"
        subtitle="Vastramaya was founded to keep India's most exquisite weaving traditions alive — one saree, one artisan, one heirloom at a time."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Our Story" },
        ]}
      />

      {/* Story */}
      <section className="container-luxe grid items-center gap-12 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={banner}
            alt="Master weaver at his loom"
            className="aspect-[4/5] w-full rounded-sm object-cover shadow-[var(--shadow-soft)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="gold-text mb-3 text-[11px] uppercase tracking-[0.3em]">
            Our philosophy
          </p>

          <h2 className="font-display text-3xl leading-tight md:text-4xl">
            Where the loom breathes, elegance is born.
          </h2>

          <div className="gold-divider mt-5" />

          <p className="mt-6 leading-relaxed text-muted-foreground">
            We travel the ateliers of Varanasi, Kanchipuram, Chanderi and
            Chennai to work directly with the last families still hand-weaving
            on pit and jala looms. Each Vastramaya piece takes weeks—sometimes
            months—of patient craft.
          </p>

          <p className="mt-4 leading-relaxed text-muted-foreground">
            The result is a saree that carries the softness of hand-spun silk,
            the warmth of pure zari, and the quiet dignity of a craft that has
            draped Indian women for two thousand years.
          </p>
        </motion.div>
      </section>

      {/* Pillars */}
      <section className="bg-muted/40 py-16 md:py-24">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="What we stand for"
            title="Four threads, one weave"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="luxe-card hover-lift p-7"
              >
                <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-primary/10 text-primary">
                  <pillar.icon size={20} />
                </div>

                <h3 className="font-display text-xl">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-luxe grid gap-10 py-16 md:grid-cols-3 md:py-24">
        {[
          { n: "24+", l: "Weaving clusters" },
          { n: "1200", l: "Artisan partners" },
          { n: "12 yrs", l: "Of craft, curated" },
        ].map((stat) => (
          <div
            key={stat.l}
            className="border-y border-border py-6 text-center md:border-x md:border-y-0"
          >
            <p className="font-display gold-text text-5xl md:text-6xl">
              {stat.n}
            </p>

            <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {stat.l}
            </p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <img
          src={craft}
          alt="Golden zari detail"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-foreground/70" />

        <div className="container-luxe relative py-20 text-center text-background md:py-28">
          <p className="mb-3 text-[11px] uppercase tracking-[0.3em] text-[var(--color-gold)]">
            Come closer
          </p>

          <h2 className="font-display text-3xl md:text-5xl">
            Wear a story, not a trend.
          </h2>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/shop"
              className="bg-[var(--color-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-ink transition-opacity hover:opacity-90"
            >
              Shop the collection
            </Link>

            <Link
              to="/contact"
              className="border border-background/60 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-background hover:text-foreground"
            >
              Speak to a stylist
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}