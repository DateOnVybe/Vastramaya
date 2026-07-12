import { motion } from "framer-motion";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`mb-10 md:mb-14 max-w-2xl ${
        align === "center"
          ? "mx-auto text-center"
          : "text-left"
      }`}
    >
      {eyebrow && (
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-secondary">
          {eyebrow}
        </p>
      )}

      <h2 className="font-display text-3xl leading-[1.1] text-foreground md:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      )}

      <div
        className={`gold-divider mt-6 ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}