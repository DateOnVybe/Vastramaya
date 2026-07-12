import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PageHero } from "../components/Layout/PageHero";

const CATS = ["Orders", "Shipping", "Returns", "Care", "Bespoke"];

const FAQS = [
  {
    cat: "Orders",
    q: "How do I place an order?",
    a: "Browse our collection, choose your piece and size, and proceed to checkout. We accept UPI, cards, netbanking, and select wallets.",
  },
  {
    cat: "Orders",
    q: "Can I modify or cancel an order?",
    a: "Orders may be modified or cancelled within 12 hours of placement, before they enter the dispatch queue.",
  },
  {
    cat: "Orders",
    q: "Do you offer gift wrapping?",
    a: "Yes — every Vastramaya piece ships in a signature gift box at no extra cost. Add a handwritten note at checkout.",
  },
  {
    cat: "Shipping",
    q: "How long will my order take?",
    a: "Ready-to-ship orders arrive in 3–6 working days across India and 5–9 working days internationally.",
  },
  {
    cat: "Shipping",
    q: "Do you ship internationally?",
    a: "Yes, to over 40 countries via DHL Express, fully tracked and insured.",
  },
  {
    cat: "Returns",
    q: "What is your return window?",
    a: "You have 7 days from delivery to raise a return, provided the piece is unused with original tags.",
  },
  {
    cat: "Returns",
    q: "Are bespoke pieces returnable?",
    a: "Bespoke and custom-blouse pieces are non-returnable unless received damaged.",
  },
  {
    cat: "Care",
    q: "How should I care for a Banarasi silk saree?",
    a: "Dry-clean only for the first few years. Store folded in muslin cloth, refold every 3 months, and keep away from direct sunlight.",
  },
  {
    cat: "Care",
    q: "Will the zari tarnish?",
    a: "Our pure zari is treated for longevity, but avoid contact with perfume and moisture, and store in a cool, dry place.",
  },
  {
    cat: "Bespoke",
    q: "Can I commission a custom saree?",
    a: "Yes — write to bespoke@vastramaya.com with your inspiration. Timelines range from 6 to 16 weeks depending on the weave.",
  },
];

export default function FAQPage() {
  const [cat, setCat] = useState("Orders");
  const [open, setOpen] = useState(0);

  const items = FAQS.filter((f) => f.cat === cat);

  return (
    <>
      <PageHero
        eyebrow="You asked, we answered"
        title="Frequently Asked Questions"
        subtitle="If you can't find what you're looking for, our atelier is always a message away."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
      />

      <section className="container-luxe py-14 md:py-20">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCat(c);
                setOpen(0);
              }}
              className={`border px-5 py-2.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
                cat === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-foreground/70 hover:border-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mx-auto max-w-3xl space-y-3">
          {items.map((f, i) => {
            const isOpen = open === i;

            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.04 }}
                className="overflow-hidden rounded-md border border-border bg-card"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                >
                  <span className="font-display text-lg text-foreground">
                    {f.q}
                  </span>

                  <ChevronDown
                    size={18}
                    className={`text-primary transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground md:px-6">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}