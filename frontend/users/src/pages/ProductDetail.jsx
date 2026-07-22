import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Star, ShoppingCart, Heart, Share2, Plus, Minus, ZoomIn, ShoppingBag } from "lucide-react";
import ReviewsContainer from "../components/Products/ReviewsContainer";
import { fetchProductDetails } from "../store/slices/productSlice";
import { addToCart } from "../store/slices/cartSlice";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const product = useSelector((state) => state.product?.productDetails);
  const { loading, productReviews } = useSelector((state) => state.product);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");

  // Zoom state
  const [isZooming, setIsZooming] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  useEffect(() => {
    dispatch(fetchProductDetails(id));
    setSelectedImage(0);
    setSelectedColor(0);
    setQuantity(1);
  }, [dispatch, id]);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity }));
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigate("/payment");
  };

  const handleCopyURL = () => {
    const currentURL = window.location.href;
    navigator.clipboard
      .writeText(currentURL)
      .then(() => {
        toast.success("Link copied to clipboard!");
      })
      .catch((error) => {
        console.error("Failed to copy URL:", error);
        toast.error("Couldn't copy the link. Please try again.");
      });
  };

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  // Loading state
  if (loading && !product) {
    return (
      <div className="min-h-screen bg-[#FBF8F3] max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10 animate-pulse">
          <div className="aspect-[3/4] rounded-2xl bg-[#EFE8DA]" />
          <div className="space-y-4">
            <div className="h-8 w-2/3 rounded bg-[#EFE8DA]" />
            <div className="h-4 w-1/3 rounded bg-[#EFE8DA]" />
            <div className="h-24 w-full rounded bg-[#EFE8DA]" />
          </div>
        </div>
      </div>
    );
  }

  // Not found state
  if (!loading && !product?.id) {
    return (
      <div className="min-h-screen bg-[#FBF8F3] flex items-center justify-center text-center px-4">
        <div>
          <h1
            className="text-3xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Product not found
          </h1>
          <p className="text-sm text-[#8C8577] mt-2">
            The saree you're looking for doesn't exist, or may have been removed.
          </p>
        </div>
      </div>
    );
  }

  const images = product.images || [];
  const colors = product.colors || [];
  const activeImage = images[selectedImage]?.url || images[0]?.url;

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {/* Gallery */}
          <div>
            <div
              ref={imageRef}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFE8DA] cursor-zoom-in"
              onMouseEnter={() => setIsZooming(true)}
              onMouseLeave={() => setIsZooming(false)}
              onMouseMove={handleMouseMove}
            >
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover"
                style={
                  isZooming
                    ? {
                        transform: "scale(2)",
                        transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        transition: "transform 0.05s ease-out",
                      }
                    : { transition: "transform 0.3s ease-out" }
                }
              />
              {!isZooming && (
                <span className="absolute bottom-3 right-3 flex items-center gap-1.5 text-xs
                  bg-white/90 text-[#5B564E] px-2.5 py-1.5 rounded-full pointer-events-none">
                  <ZoomIn size={13} />
                  Hover to zoom
                </span>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-2.5 mt-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-16 h-20 rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === i ? "border-[#8B1E3F]" : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            {product.category && (
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] mb-2">
                {product.category}
              </p>
            )}
            <h1
              className="text-3xl md:text-4xl text-[#2A2420]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={i < Math.round(product.ratings || 0) ? "text-[#D4AF37] fill-[#D4AF37]" : "text-[#E7DFD1]"}
                  />
                ))}
              </div>
              <span className="text-xs text-[#8C8577]">
                {product.ratings || 0} ({product.review_count || 0} reviews)
              </span>
            </div>

            <p className="text-2xl font-semibold text-[#2A2420] mt-5">{money(product.price)}</p>

            {/* Color variants */}
            {colors.length > 0 && (
              <div className="mt-6">
                <p className="text-sm font-medium text-[#2A2420] mb-2.5">
                  Color: <span className="text-[#8C8577]">{colors[selectedColor]?.name}</span>
                </p>
                <div className="flex items-center gap-2.5">
                  {colors.map((color, i) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(i)}
                      aria-label={color.name}
                      className={`w-9 h-9 rounded-full transition ring-offset-2 ${
                        selectedColor === i ? "ring-2 ring-[#8B1E3F]" : "hover:ring-2 hover:ring-[#E7DFD1]"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-3 mt-7">
              <div className="flex items-center border border-[#E7DFD1] rounded-full">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-9 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                >
                  <Minus size={14} />
                </button>
                <span className="w-8 text-center text-sm text-[#2A2420]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-9 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                aria-label="Add to wishlist"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-[#E7DFD1]
                  text-[#5B564E] hover:text-[#8B1E3F] hover:border-[#8B1E3F]/40 transition"
              >
                <Heart size={17} />
              </button>
              <button
                onClick={handleCopyURL}
                aria-label="Share"
                className="w-11 h-11 flex items-center justify-center rounded-full border border-[#E7DFD1]
                  text-[#5B564E] hover:text-[#8B1E3F] hover:border-[#8B1E3F]/40 transition"
              >
                <Share2 size={17} />
              </button>
            </div>

            {/* Add to Cart / Buy Now */}
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 rounded-full border border-[#8B1E3F]
                  text-[#8B1E3F] text-sm font-medium py-3 hover:bg-[#8B1E3F]/6 transition
                  disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#8B1E3F] text-white
                  text-sm font-medium py-3 hover:bg-[#6E1731] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={16} />
                {product.stock === 0 ? "Out of Stock" : "Buy Now"}
              </button>
            </div>

            {/* Tabs */}
            <div className="mt-10 border-t border-[#EFE8DA]">
              <div className="flex gap-6 border-b border-[#EFE8DA]">
                {["description", "specifications", "care"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-3 text-sm font-medium capitalize border-b-2 -mb-px transition ${
                      activeTab === tab
                        ? "border-[#8B1E3F] text-[#8B1E3F]"
                        : "border-transparent text-[#8C8577] hover:text-[#2A2420]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="py-5 text-sm text-[#5B564E] leading-relaxed">
                {activeTab === "description" && <p>{product.description}</p>}

                {activeTab === "specifications" && (
                  <ul className="space-y-1.5">
                    {(product.specifications || []).map((spec) => (
                      <li key={spec.label} className="flex justify-between max-w-sm">
                        <span className="text-[#8C8577]">{spec.label}</span>
                        <span className="text-[#2A2420]">{spec.value}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === "care" && (
                  <ul className="list-disc list-inside space-y-1.5">
                    {(product.care || []).map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-16 border-t border-[#EFE8DA]">
          <ReviewsContainer product={product} productReviews={productReviews} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;