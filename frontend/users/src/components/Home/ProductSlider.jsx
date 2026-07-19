import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;
const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const ProductSlider = ({ title, products }) => {
  const scrollRef = useRef(null);
  const dispatch = useDispatch();

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 320;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({product, quantity:1}));
  };

  if (!products || products.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2
            className="text-2xl md:text-3xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            {title}
          </h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E7DFD1]
                text-[#5B564E] hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E7DFD1]
                text-[#5B564E] hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-2"
        >
          {products.map((product) => {
            const isNew = Date.now() - new Date(product.createdAt).getTime() < THIRTY_DAYS_MS;
            const isTopRated = product.ratings >= 4.5;

            return (
              <Link
                to={`/product/${product.id}`}
                key={product.id}
                className="group shrink-0 w-[240px] sm:w-[260px] snap-start"
              >
                <div className="bg-white border border-[#EFE8DA] rounded-2xl overflow-hidden shadow-sm">
                  {/* Image + badges */}
                  <div className="relative aspect-[3/4] bg-[#F5F1E8]">
                    <img
                      src={product.images?.[0]?.url}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute top-2 left-2 flex flex-col gap-1">
                      {isNew && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#D4AF37] text-[#2A2420]">
                          New
                        </span>
                      )}
                      {isTopRated && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#8B1E3F] text-white">
                          Top Rated
                        </span>
                      )}
                    </div>

                    <button
                      onClick={(e) => handleAddToCart(product, e)}
                      disabled={product.stock === 0}
                      aria-label="Add to cart"
                      className="absolute bottom-2 right-2 w-9 h-9 rounded-full bg-white/95 text-[#8B1E3F]
                        flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100
                        transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <ShoppingCart size={15} />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="p-3.5">
                    <h3 className="text-sm font-medium text-[#2A2420] truncate">{product.name}</h3>

                    <div className="flex items-center gap-1 mt-1.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < Math.round(product.ratings) ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#E7DFD1]"}
                        />
                      ))}
                      <span className="text-[11px] text-[#8C8577] ml-1">
                        ({product.review_count || 0})
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-sm font-semibold text-[#2A2420]">{money(product.price)}</span>
                      <span
                        className={`text-[10px] font-medium ${
                          product.stock > 5
                            ? "text-[#3E7A4E]"
                            : product.stock > 0
                            ? "text-[#8A6D1F]"
                            : "text-[#8B1E3F]"
                        }`}
                      >
                        {product.stock > 5 ? "In Stock" : product.stock > 0 ? "Limited Stock" : "Out of Stock"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductSlider;