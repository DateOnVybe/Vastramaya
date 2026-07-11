import { Link } from "react-router-dom";
import { products } from "../../data/products";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

// Derive one card per unique category from the product list itself,
// since data/product.js doesn't export a separate categories array.
const buildCategories = () => {
  const map = new Map();

  products.forEach((product) => {
    if (!map.has(product.categorySlug)) {
      map.set(product.categorySlug, {
        slug: product.categorySlug,
        name: product.category,
        image: product.images[0],
        count: 1,
      });
    } else {
      map.get(product.categorySlug).count += 1;
    }
  });

  return Array.from(map.values());
};

const categories = buildCategories();

const CategoryGrid = () => {
  return (
    <section className="py-16 md:py-20 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
            Curated For You
          </p>
          <h2
            className="text-3xl md:text-4xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shop by Category
          </h2>
          <p className="text-base text-[#8C8577] max-w-xl mx-auto mt-3">
            Discover our collection of handwoven sarees, from timeless silks to festive drapes.
          </p>
          <div
            className="h-2 mt-5 mx-auto max-w-[180px]"
            style={{
              backgroundImage: `url("${ZARI_PATTERN}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "center",
            }}
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${encodeURIComponent(category.slug)}`}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] block"
            >
              <img
                src={category.image}
                alt={category.name}
                className="absolute inset-0 w-full h-full object-cover
                  transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2A2420]/75 via-[#2A2420]/10 to-transparent" />

              {/* Gold corner accent, appears on hover */}
              <div
                className="absolute top-3 right-3 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  backgroundImage: `url("${ZARI_PATTERN}")`,
                  backgroundSize: "16px 8px",
                  backgroundRepeat: "no-repeat",
                }}
              />

              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <h3 className="text-white text-base md:text-lg font-medium tracking-wide">
                  {category.name}
                </h3>
                <div className="flex items-center justify-between mt-1">
                  <span
                    className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37]
                      opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
                      transition-all duration-300"
                  >
                    Shop Now
                  </span>
                  <span className="text-[11px] text-white/70">
                    {category.count} style{category.count === 1 ? "" : "s"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;