import { useState } from "react";
import { motion } from "framer-motion";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#7A1E3A] text-[#F5F1E8] w-100">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #D4AF37, transparent 40%), radial-gradient(circle at 80% 80%, #D4AF37, transparent 40%)",
        }}
      />
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative py-16 md:py-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-4"
        >
          Join the atelier
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl max-w-2xl mx-auto leading-tight"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Private access to new weaves &amp; curated edits
        </motion.h2>

        <p className="mt-4 text-[#F5F1E8]/70 max-w-lg mx-auto">
          Be the first to receive our seasonal drops, artisan stories, and members-only previews.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email) setSent(true);
          }}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="flex-1 rounded-md bg-white/10 border border-[#F5F1E8]/20 px-4 py-3 text-sm
              placeholder:text-[#F5F1E8]/50 text-[#F5F1E8] focus:outline-none focus:border-[#D4AF37]
              transition-colors"
          />
          <button
            type="submit"
            disabled={sent}
            className="rounded-md bg-[#D4AF37] text-[#2A2420] px-6 py-3 text-sm font-semibold
              uppercase tracking-wider hover:bg-[#D4AF37]/90 transition-colors
              disabled:opacity-90 disabled:cursor-default"
          >
            {sent ? "Subscribed ✓" : "Subscribe"}
          </button>
        </form>
      </div>
    </section>
  );
}