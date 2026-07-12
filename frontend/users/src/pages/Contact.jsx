import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Instagram,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { PageHero } from "../components/Layout/PageHero";

export default function ContactPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Backend integration here
    setTimeout(() => {
      navigate("/contact/success");
    }, 700);
  };

  return (
    <>
      <PageHero
        eyebrow="Say Namaste"
        title="We would love to hear from you"
        subtitle="Whether it's a bespoke commission or a question about a weave, our atelier team responds within one working day."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <section className="container-luxe py-16 md:py-24 grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="luxe-card p-6 md:p-10 space-y-5"
        >
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] gold-text">
              Write to us
            </p>

            <h2 className="font-display text-2xl md:text-3xl mt-2">
              Send a message
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Full name" name="name" required />
            <Field
              label="Email address"
              name="email"
              type="email"
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Phone (optional)" name="phone" />
            <Field label="Subject" name="subject" required />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
              Message
            </label>

            <textarea
              required
              rows={6}
              name="message"
              placeholder="Tell us how we may help you…"
              className="w-full bg-background border border-input px-4 py-3 text-sm resize-none focus:border-primary focus:outline-none transition-colors"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="bg-primary text-primary-foreground px-8 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-60"
          >
            {submitting ? "Sending..." : "Send message"}
          </button>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="space-y-6"
        >
          <div className="luxe-card p-6">
            <p className="text-[11px] uppercase tracking-[0.3em] gold-text mb-4">
              Atelier
            </p>

            <ContactRow
              icon={MapPin}
              title="Visit us"
              body="Vastramaya Atelier, Kala Ghoda, Mumbai 400001, India"
            />

            <ContactRow
              icon={Phone}
              title="Call"
              body="+91 98765 43210"
              href="tel:+919876543210"
            />

            <ContactRow
              icon={Mail}
              title="Email"
              body="care@vastramaya.com"
              href="mailto:care@vastramaya.com"
            />

            <ContactRow
              icon={Clock}
              title="Hours"
              body="Mon – Sat · 10:30 am – 8:00 pm IST"
            />
          </div>

          <div className="luxe-card p-6">
            <p className="text-[11px] uppercase tracking-[0.3em] gold-text mb-4">
              Elsewhere
            </p>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 border border-border p-3 hover:border-primary transition-colors text-sm"
              >
                <MessageCircle size={16} className="text-primary" />
                WhatsApp
              </a>

              <a
                href="#"
                className="flex items-center gap-2.5 border border-border p-3 hover:border-primary transition-colors text-sm"
              >
                <Instagram size={16} className="text-primary" />
                Instagram
              </a>
            </div>
          </div>

          <div className="luxe-card p-6">
            <p className="text-sm text-muted-foreground">
              For quicker help, browse our{" "}
              <Link to="/faq" className="text-primary underline">
                FAQs
              </Link>
              ,{" "}
              <Link to="/shipping" className="text-primary underline">
                Shipping
              </Link>{" "}
              or{" "}
              <Link to="/returns" className="text-primary underline">
                Returns
              </Link>{" "}
              policies.
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">
        {label}
        {required && " *"}
      </label>

      <input
        required={required}
        type={type}
        name={name}
        className="w-full bg-background border border-input px-4 py-3 text-sm focus:border-primary focus:outline-none transition-colors"
      />
    </div>
  );
}

function ContactRow({ icon: Icon, title, body, href }) {
  const content = (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
        <Icon size={15} />
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
          {title}
        </p>

        <p className="text-sm text-foreground mt-0.5">{body}</p>
      </div>
    </div>
  );

  return href ? (
    <a
      href={href}
      className="block hover:opacity-80 transition-opacity"
    >
      {content}
    </a>
  ) : (
    content
  );
}