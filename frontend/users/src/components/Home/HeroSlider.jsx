import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SLIDES } from "../../data/heroSlides";
const HeroSlider = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % SLIDES.length), 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[i];

  return (
    <section className="relative overflow-hidden bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center px-4 md:px-6 pt-10 pb-16 md:py-20 min-h-[80vh]">
        {/* Text column */}
        <div className="relative z-10 order-2 md:order-1 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#D4AF37] mb-5">
                {slide.eyebrow}
              </p>
              <h1
                className="text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-[#2A2420]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {slide.title}
              </h1>
              <p className="mt-6 text-lg text-[#8C8577] max-w-md">{slide.subtitle}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={slide.url}
                  className="inline-flex items-center gap-2 bg-[#8B1E3F] text-white px-7 py-4
                    text-sm font-semibold uppercase tracking-wider hover:bg-[#6E1731] transition-all group"
                >
                  {slide.cta}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 border border-[#2A2420]/25 text-[#2A2420] px-7 py-4
                    text-sm font-semibold uppercase tracking-wider hover:border-[#2A2420] transition-colors"
                >
                  Shop All
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress dashes */}
          <div className="flex gap-2 mt-10">
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setI(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-[2px] transition-all duration-500 ${
                  idx === i ? "w-12 bg-[#8B1E3F]" : "w-6 bg-[#E7DFD1]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Image column */}
        <div className="relative order-1 md:order-2 aspect-[4/5] md:aspect-[3/4] overflow-hidden rounded-lg bg-[#EFE8DA]">
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          <div className="absolute -bottom-8 -left-8 hidden md:flex items-center gap-4
            bg-white border border-[#EFE8DA] px-6 py-4 rounded-md shadow-md">
            <div
              className="grid h-10 w-10 place-items-center rounded-full bg-[#D4AF37]/15 text-[#8A6D1F] text-lg"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              V
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[#8C8577]">Since 2018</p>
              <p className="text-sm font-semibold text-[#2A2420]">50,000+ women adorned</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;