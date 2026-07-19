import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { Search, Star, Filter, X } from "lucide-react";
import ProductCard from "../components/Products/ProductCard";
import Pagination from "../components/Products/Pagination";
import { fetchAllProducts } from "../store/slices/productSlice";

const CATEGORIES = ["Banarasi", "Kanjivaram", "Chiffon", "Organza", "Chanderi", "Velvet"];
const RATINGS = [4, 3, 2, 1];

const useQuery = () => new URLSearchParams(useLocation().search);

const Products = () => {
  const dispatch = useDispatch();
  const { products, totalProducts, loading } = useSelector((state) => state.product);

  const query = useQuery();
  const searchTerm = query.get("search");
  const searchedCategory = query.get("category");

  const [searchQuery, setSearchQuery] = useState(searchTerm || "");
  const [selectedCategory, setSelectedCategory] = useState(searchedCategory || "");
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [availability, setAvailability] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    dispatch(
      fetchAllProducts({
        category: selectedCategory,
        price: `${priceRange[0]}-${priceRange[1]}`,
        search: searchQuery,
        ratings: selectedRating,
        availability,
        page: currentPage,
      })
    );
  }, [dispatch, availability, currentPage, priceRange, searchQuery, selectedRating, selectedCategory]);

  // Reset to page 1 whenever a filter changes (not on page change itself)
  useEffect(() => {
    setCurrentPage(1);
  }, [availability, priceRange, searchQuery, selectedRating, selectedCategory]);

  const totalPages = Math.ceil((totalProducts || 0) / 10);

  const clearFilters = () => {
    setSelectedCategory("");
    setPriceRange([0, 10000]);
    setSelectedRating(0);
    setAvailability("");
    setSearchQuery("");
  };

  const hasActiveFilters =
    selectedCategory || selectedRating > 0 || availability || priceRange[0] > 0 || priceRange[1] < 10000;

  const FiltersPanel = () => (
    <div className="space-y-7">
      {/* Category */}
      <div>
        <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === cat}
                onChange={() => setSelectedCategory(selectedCategory === cat ? "" : cat)}
                className="accent-[#8B1E3F]"
              />
              <span className="text-sm text-[#5B564E] group-hover:text-[#2A2420] transition">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Price Range</h3>
        <div className="flex items-center gap-2 text-sm text-[#5B564E] mb-2">
          <span>₹{priceRange[0].toLocaleString("en-IN")}</span>
          <span>–</span>
          <span>₹{priceRange[1].toLocaleString("en-IN")}</span>
        </div>
        <input
          type="range"
          min={0}
          max={30000}
          step={500}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-[#8B1E3F]"
        />
      </div>

      {/* Rating */}
      <div>
        <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Minimum Rating</h3>
        <div className="space-y-2">
          {RATINGS.map((r) => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="rating"
                checked={selectedRating === r}
                onChange={() => setSelectedRating(selectedRating === r ? 0 : r)}
                className="accent-[#8B1E3F]"
              />
              <span className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < r ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#E7DFD1]"}
                  />
                ))}
                <span className="text-xs text-[#8C8577] ml-1">& up</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div>
        <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Availability</h3>
        <div className="space-y-2">
          {[
            { value: "in-stock", label: "In Stock" },
            { value: "limited", label: "Limited Stock" },
            { value: "out-of-stock", label: "Out of Stock" },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="radio"
                name="availability"
                checked={availability === opt.value}
                onChange={() => setAvailability(availability === opt.value ? "" : opt.value)}
                className="accent-[#8B1E3F]"
              />
              <span className="text-sm text-[#5B564E] group-hover:text-[#2A2420] transition">
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="text-sm text-[#8B1E3F] font-medium hover:underline"
        >
          Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h1
              className="text-3xl text-[#2A2420]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {searchTerm ? `Results for "${searchTerm}"` : "All Sarees"}
            </h1>
            <p className="text-sm text-[#8C8577] mt-1">
              {loading ? "Loading…" : `${totalProducts || 0} styles found`}
            </p>
          </div>

          <button
            onClick={() => setIsMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-1.5 rounded-lg border border-[#E7DFD1]
              text-[#5B564E] text-sm font-medium px-4 py-2.5 hover:border-[#8B1E3F]/40 transition"
          >
            <Filter size={15} />
            Filters
          </button>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-8">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <FiltersPanel />
          </aside>

          {/* Grid */}
          <div>
            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="aspect-[3/4] rounded-2xl bg-[#EFE8DA] animate-pulse" />
                ))}
              </div>
            ) : !products || products.length === 0 ? (
              <div className="text-center py-24">
                <Search size={28} className="text-[#D4AF37] mx-auto mb-3" />
                <p className="text-base font-medium text-[#2A2420]">No sarees found</p>
                <p className="text-sm text-[#8C8577] mt-1">
                  Try adjusting your filters or search terms.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <div className="mt-10">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {isMobileFilterOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40 lg:hidden"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <aside className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-[#FBF8F3] z-50 flex flex-col lg:hidden shadow-xl">
            <div className="flex items-center justify-between px-5 py-5 border-b border-[#EFE8DA]">
              <h2 className="text-lg font-semibold text-[#2A2420]">Filters</h2>
              <button onClick={() => setIsMobileFilterOpen(false)} aria-label="Close filters">
                <X size={20} className="text-[#5B564E]" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-6">
              <FiltersPanel />
            </div>
            <div className="px-5 py-4 border-t border-[#EFE8DA]">
              <button
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-3"
              >
                Show Results
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
};

export default Products;

//13:52:25