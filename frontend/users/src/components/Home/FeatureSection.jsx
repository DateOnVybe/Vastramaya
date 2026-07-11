import { Truck, RotateCcw, ShieldCheck, Gem } from "lucide-react";

const FEATURES = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary delivery on all orders above ₹999, anywhere in India.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7-day hassle-free returns and exchanges on every purchase.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    description: "100% secure checkout with end-to-end encrypted transactions.",
  },
  {
    icon: Gem,
    title: "Premium Quality",
    description: "Authentic handloom sarees, verified for craft and quality.",
  },
];

const FeatureSection = () => {
  return (
    <section className="py-16 md:py-20 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="group bg-white border border-[#EFE8DA] rounded-2xl p-8 text-center
                shadow-sm hover:shadow-md hover:border-[#D4AF37]/40 hover:-translate-y-1
                transition-all duration-300"
            >
              <div
                className="w-16 h-16 mx-auto mb-5 rounded-full bg-[#8B1E3F]/8 flex items-center
                  justify-center group-hover:bg-[#8B1E3F] transition-colors duration-300"
              >
                <feature.icon
                  size={26}
                  strokeWidth={1.5}
                  className="text-[#8B1E3F] group-hover:text-white transition-colors duration-300"
                />
              </div>

              <h3
                className="text-lg text-[#2A2420] mb-2"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {feature.title}
              </h3>
              <p className="text-sm text-[#8C8577] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;