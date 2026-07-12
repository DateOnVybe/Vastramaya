import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow = "Vastramaya",
  title,
  subtitle,
  crumbs = [],
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-[0.06]" aria-hidden>
        <div className="silk-wave absolute -top-40 -left-40 h-[400px] w-[900px] rounded-full bg-primary blur-3xl" />
        <div className="silk-wave absolute -bottom-40 -right-40 h-[400px] w-[900px] rounded-full bg-[var(--color-gold)] blur-3xl" />
      </div>

      <div className="container-luxe py-14 md:py-24 text-center">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex justify-center">
            <ol className="flex items-center gap-1.5 text-xs text-muted-foreground">
              {crumbs.map((crumb, index) => (
                <li
                  key={`${crumb.label}-${index}`}
                  className="flex items-center gap-1.5"
                >
                  {crumb.href ? (
                    <Link
                      to={crumb.href}
                      className="transition-colors hover:text-primary"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-foreground">{crumb.label}</span>
                  )}

                  {index < crumbs.length - 1 && (
                    <ChevronRight
                      size={12}
                      className="text-muted-foreground/60"
                    />
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-3 text-[11px] uppercase tracking-[0.3em] gold-text"
        >
          {eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl md:text-6xl leading-[1.05] text-foreground"
        >
          {title}
        </motion.h1>

        <div className="gold-divider mx-auto mt-6" />

        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground"
          >
            {subtitle}
          </motion.p>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}