import { useState } from "react";
import { Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { updateCartQuantity, removeFromCart } from "../store/slices/cartSlice";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { cart } = useSelector((state) => state.cart);
  const { authUser } = useSelector((state) => state.auth);

  const [removingId, setRemovingId] = useState(null);

  // slice adds a delta to the existing quantity, so pass +1/-1, not an absolute value
  const increaseQuantity = (productId) => {
    dispatch(updateCartQuantity({ id: productId, quantity: 1 }));
  };

  const decreaseQuantity = (productId, currentQuantity) => {
    if (currentQuantity <= 1) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(updateCartQuantity({ id: productId, quantity: -1 }));
    }
  };

  const handleRemove = (productId) => {
    setRemovingId(productId);
    dispatch(removeFromCart(productId));
  };

  const items = cart || [];
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemsCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = total > 1999 ? 0 : 99;

  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#FBF8F3] flex flex-col items-center justify-center px-4 text-center">
        <ShoppingBag size={36} className="text-[#D4AF37] mb-4" />
        <h1
          className="text-2xl text-[#2A2420] mb-2"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Your cart is empty
        </h1>
        <p className="text-sm text-[#8C8577] mb-6 max-w-sm">
          Looks like you haven't added any sarees yet. Explore our collection to find your next drape.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E3F] text-white text-sm font-medium
            px-6 py-3 hover:bg-[#6E1731] transition-colors"
        >
          Browse Collection
          <ArrowRight size={15} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF8F3]">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-12">
        {/* Header */}
        <div className="mb-8">
          <h1
            className="text-3xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shopping Cart
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">
            {cartItemsCount} item{cartItemsCount !== 1 ? "s" : ""} in your cart
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_360px] gap-10">
          {/* Line items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 bg-white border border-[#EFE8DA] rounded-2xl p-4 md:p-5"
              >
                <Link to={`/product/${item.product.slug || item.product.id}`} className="shrink-0">
                  <img
                    src={item.product.images?.[0]?.url}
                    alt={item.product.name}
                    className="w-24 h-28 md:w-28 md:h-32 rounded-lg object-cover border border-[#EFE8DA]"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.product.slug || item.product.id}`}
                      className="text-sm md:text-base font-medium text-[#2A2420] hover:text-[#8B1E3F] transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => handleRemove(item.product.id)}
                      aria-label="Remove item"
                      className="text-[#A79E8E] hover:text-[#8B1E3F] transition shrink-0"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {(item.color || item.size) && (
                    <p className="text-xs text-[#8C8577] mt-0.5">
                      {[item.color, item.size].filter(Boolean).join(" · ")}
                    </p>
                  )}

                  <p className="text-sm font-semibold text-[#2A2420] mt-1">
                    {money(item.product.discount_price || item.product.price)}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="flex items-center border border-[#E7DFD1] rounded-full">
                      <button
                        onClick={() => decreaseQuantity(item.product.id, item.quantity)}
                        className="w-8 h-8 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-8 text-center text-sm text-[#2A2420]">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.product.id)}
                        className="w-8 h-8 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-[#2A2420]">
                      {money((item.product.discount_price || item.product.price) * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order summary */}
          <div className="bg-white border border-[#EFE8DA] rounded-2xl p-6 h-fit sticky top-24">
            <h2 className="text-lg font-semibold text-[#2A2420] mb-5">Order Summary</h2>

            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-[#5B564E]">
                <span>Subtotal ({cartItemsCount} items)</span>
                <span>{money(total)}</span>
              </div>
              <div className="flex justify-between text-[#5B564E]">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : money(shipping)}</span>
              </div>
            </div>

            <div className="border-t border-[#EFE8DA] mt-4 pt-4 flex justify-between">
              <span className="text-base font-semibold text-[#2A2420]">Total</span>
              <span className="text-base font-semibold text-[#2A2420]">{money(total + shipping)}</span>
            </div>

            <button
              onClick={() => navigate(authUser ? "/payment" : "/login")}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#8B1E3F] text-white
                text-sm font-medium py-3.5 mt-6 hover:bg-[#6E1731] transition-colors"
            >
              {authUser ? "Proceed to Payment" : "Sign In to Payment"}
              <ArrowRight size={16} />
            </button>

            <Link
              to="/products"
              className="block text-center text-sm text-[#8C8577] hover:text-[#8B1E3F] mt-4 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;