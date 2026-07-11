import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const KEY = "vastramaya-intro-seen";

export function IntroAnimation() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const seen = sessionStorage.getItem(KEY);
    if (!seen) {
      setShow(true);
      const t = setTimeout(() => dismiss(), 3800);
      return () => clearTimeout(t);
    }
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, "1");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] overflow-hidden"
          style={{ background: "radial-gradient(ellipse at center, #fff9f5 0%, #f5ead9 100%)" }}
        >
          {/* Silk waves */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "100%", opacity: [0, 0.5, 0.5, 0] }}
              transition={{ duration: 3.5, delay: i * 0.4, ease: "easeInOut" }}
              className="absolute inset-y-0 w-[180%] silk-wave"
              style={{
                background: `linear-gradient(120deg, transparent, ${
                  ["#7B1E3A", "#D4AF37", "#B78A5A"][i]
                }cc, transparent)`,
                filter: "blur(40px)",
                top: `${i * 15}%`,
                height: "70%",
              }}
            />
          ))}

          {/* Golden particles */}
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.span
              key={`p${i}`}
              className="absolute rounded-full"
              style={{
                width: 3 + Math.random() * 4,
                height: 3 + Math.random() * 4,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                background: "radial-gradient(circle, #D4AF37, transparent 70%)",
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], y: [0, -30] }}
              transition={{ duration: 3, delay: Math.random() * 2, repeat: Infinity }}
            />
          ))}

          {/* Center content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
            <motion.div
              initial={{ scale: 0.6, opacity: 0, rotateY: -90 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
              className="relative mb-6"
            >
              <div className="absolute inset-0 blur-2xl bg-[var(--color-gold)]/40 rounded-full" />
              <div className="relative font-display text-6xl md:text-8xl tracking-[0.15em] gold-text drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">
                V
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, y: 0, letterSpacing: "0.25em" }}
              transition={{ duration: 1.4, delay: 1.2 }}
              className="font-display text-3xl sm:text-5xl md:text-6xl text-foreground"
            >
              VASTRAMAYA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="mt-4 text-[11px] md:text-sm uppercase tracking-[0.4em] text-secondary"
            >
              Weaves Of Elegance
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 1, delay: 2.4 }}
              className="mt-8 h-[1px] w-32 origin-center"
              style={{ background: "linear-gradient(90deg, transparent, #D4AF37, transparent)" }}
            />
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            onClick={dismiss}
            className="absolute top-6 right-6 z-20 text-xs uppercase tracking-[0.24em] text-foreground/60 hover:text-foreground transition-colors"
          >
            Skip Intro →
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
