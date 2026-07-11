import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube, ArrowUp } from "lucide-react";

const FOOTER_LINKS = {
  shop: [
    { name: "New Arrivals", path: "/new-arrivals" },
    { name: "Best Sellers", path: "/best-sellers" },
    { name: "Bridal", path: "/bridal" },
    { name: "Festival", path: "/festival" },
    { name: "Track Order", path: "/track-order" },
  ],
  company: [
    { name: "Our Story", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    { name: "Journal", path: "/journal" },
    { name: "Careers", path: "/careers" },
    { name: "Press", path: "/press" },
  ],
  support: [
    { name: "FAQs", path: "/faq" },
    { name: "Shipping Policy", path: "/shipping" },
    { name: "Returns & Refunds", path: "/returns" },
    { name: "Size & Care Guide", path: "/size-guide" },
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms & Conditions", path: "/terms" },
  ],
};

const SOCIAL_LINKS = [
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const PAYMENT_BADGES = ["VISA", "MC", "UPI", "RZP"];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#2A1F1E] text-[#E8E1D6]">
      <div className="h-[3px] bg-[#8B1E3F]" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-14 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div
              className="text-2xl tracking-[0.1em] text-[#F5F1E8]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              VASTRAMAYA
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mt-1">
              Weaves of Elegance
            </p>
            <p className="text-sm text-[#B8AFA0] mt-4 max-w-xs leading-relaxed">
              A house of couture sarees, celebrating the timeless craftsmanship of India's finest
              weavers.
            </p>

            <div className="flex items-center gap-3 mt-5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-[#4A3E3B]
                    text-[#E8E1D6] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#D4AF37] mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#B8AFA0] hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#D4AF37] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#B8AFA0] hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#D4AF37] mb-4">
              Support
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm text-[#B8AFA0] hover:text-[#F5F1E8] transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#4A3E3B] mt-10 pt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#B8AFA0]">
            <span className="flex items-center gap-1.5">
              <Mail size={13} /> care@vastramaya.com
            </span>
            <span className="flex items-center gap-1.5">
              <Phone size={13} /> +91 98765 43210
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> Mumbai, India
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C8577]">
              Secure Payments
            </span>
            <div className="flex items-center gap-1.5">
              {PAYMENT_BADGES.map((badge) => (
                <span
                  key={badge}
                  className="text-[10px] font-semibold px-2 py-1 rounded bg-[#3A2E2B] text-[#E8E1D6] border border-[#4A3E3B]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#8C8577] mt-4">
          © {new Date().getFullYear()} Vastramaya. All rights reserved. · Woven with love in
          India.
        </p>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-[#8B1E3F] text-white
          flex items-center justify-center shadow-lg hover:bg-[#6E1731] transition-colors z-30"
      >
        <ArrowUp size={18} />
      </button>
    </footer>
  );
};

export default Footer;