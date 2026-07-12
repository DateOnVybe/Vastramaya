import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSearchBar } from "../../store/slices/popupSlice";

const TRENDING = ["Banarasi silk", "Bridal Kanjivaram", "Pastel chiffon", "Organza floral", "Under ₹10,000"];
const RECENT = ["Emerald silk", "Wedding sarees"];
const SUGGESTIONS = ["Bridal Collection", "Festival Silks", "Everyday Chiffon"];

const SearchOverlay = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isSearchBarOpen } = useSelector((state) => state.popup);

  const close = () => {
    dispatch(toggleSearchBar());
    setQuery("");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      navigate(`/products?search=${encodeURIComponent(query)}`);
      close();
    }
  };

  const goTo = (term) => {
    navigate(`/products?search=${encodeURIComponent(term)}`);
    close();
  };

  return (
    <AnimatePresence>
      {isSearchBarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#FBF8F3]"
        >
          {/* Close */}
          <button
            onClick={close}
            aria-label="Close search"
            className="absolute top-5 right-5 md:top-8 md:right-8 text-[#5B564E] hover:text-[#8B1E3F] transition"
          >
            <X size={24} />
          </button>

          <div className="max-w-3xl mx-auto px-4 md:px-6 py-16 md:py-24 min-h-[70vh] overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF37] mb-3">
                Find your weave
              </p>
              <h1
                className="text-4xl md:text-6xl leading-tight text-[#2A2420]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                What are you looking for?
              </h1>
            </motion.div>

            <form onSubmit={handleSearch} className="mt-10">
              <div className="relative">
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A79E8E]"
                  size={18}
                />
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try 'Banarasi', 'Emerald', 'Bridal'…"
                  className="w-full bg-white border border-[#E7DFD1] rounded-full pl-14 pr-14 py-5
                    text-lg font-medium text-[#2A2420] placeholder:text-[#A79E8E]
                    focus:outline-none focus:border-[#8B1E3F] transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear"
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#A79E8E] hover:text-[#2A2420]"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </form>

            {!query && (
              <div className="mt-10 grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C8577] mb-4">
                    Trending Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TRENDING.map((t) => (
                      <button
                        key={t}
                        onClick={() => goTo(t)}
                        className="px-4 py-2 text-sm border border-[#E7DFD1] rounded-full
                          text-[#5B564E] hover:border-[#8B1E3F] hover:text-[#8B1E3F] transition-colors"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C8577] mb-4">
                    Recent Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {RECENT.map((t) => (
                      <button
                        key={t}
                        onClick={() => goTo(t)}
                        className="px-4 py-2 text-sm border border-[#E7DFD1] rounded-full
                          text-[#5B564E] hover:border-[#8B1E3F] hover:text-[#8B1E3F] transition-colors"
                      >
                        {t}
                      </button>
                    ))}
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C8577] mb-4 mt-8">
                    Suggestions
                  </p>
                  <ul className="space-y-2 text-sm">
                    {SUGGESTIONS.map((s) => (
                      <li key={s}>
                        <Link
                          to={`/shop?collection=${encodeURIComponent(s.toLowerCase().replace(/\s+/g, "-"))}`}
                          onClick={close}
                          className="text-[#5B564E] hover:text-[#8B1E3F] transition-colors"
                        >
                          → {s}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchOverlay;