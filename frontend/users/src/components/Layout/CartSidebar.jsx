import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateCartQuantity } from "../../store/slices/cartSlice";
import { toggleCart } from "../../store/slices/popupSlice";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

const CartSidebar = () => {
  const dispatch = useDispatch();
  const { isCartOpen } = useSelector((state) => state.popup);
  const { cart } = useSelector((state) => state.cart);

  const close = () => dispatch(toggleCart());

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateCartQuantity({ id, quantity }));
    }
  };

  const items = cart?.items || [];
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40"
        onClick={close}
      />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#FBF8F3] z-50 flex flex-col shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#EFE8DA]">
          <div>
            <h2
              className="text-xl text-[#2A2420]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Your Bag
            </h2>
            <p className="text-xs text-[#8C8577] mt-0.5">
              {itemCount} item{itemCount === 1 ? "" : "s"}
            </p>
          </div>
          <button
            onClick={close}
            className="text-[#5B564E] hover:text-[#8B1E3F] transition"
            aria-label="Close cart"
          >
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-6">
            <ShoppingBag size={32} className="text-[#D4AF37] mb-3" />
            <p className="text-sm font-medium text-[#2A2420]">Your bag is empty</p>
            <p className="text-xs text-[#8C8577] mt-1">
              Explore our collection and find your next drape.
            </p>
            <Link
              to={"/products"}
              onClick={close}
              className="mt-5 inline-block rounded-lg bg-[#8B1E3F] text-white text-sm font-medium
                px-6 py-2.5 hover:bg-[#6E1731] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <Link
                  to={`/products/${item.product.slug}`}
                  onClick={close}
                  className="shrink-0"
                >
                  <img
                    src={item.product.images?.[0]}
                    alt={item.product.name}
                    className="w-20 h-24 rounded-lg object-cover border border-[#EFE8DA]"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/products/${item.product.slug}`}
                      onClick={close}
                      className="text-sm font-medium text-[#2A2420] hover:text-[#8B1E3F] transition-colors truncate"
                    >
                      {item.product.name}
                    </Link>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-[#A79E8E] hover:text-[#8B1E3F] transition shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {(item.color || item.size) && (
                    <p className="text-xs text-[#8C8577] mt-0.5">
                      {[item.color, item.size].filter(Boolean).join(" · ")}
                    </p>
                  )}

                  <p className="text-sm font-medium text-[#2A2420] mt-1">
                    {money(item.product.price)}
                  </p>

                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center border border-[#E7DFD1] rounded-full">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-sm text-[#2A2420]">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-[#5B564E] hover:text-[#8B1E3F] transition"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer / checkout */}
        {items.length > 0 && (
          <div className="border-t border-[#EFE8DA] px-5 py-5">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-[#5B564E]">Subtotal</span>
              <span className="font-medium text-[#2A2420]">{money(total)}</span>
            </div>
            <p className="text-xs text-[#8C8577] mb-4">Shipping and taxes calculated at checkout.</p>

            <Link
              to="/checkout"
              onClick={close}
              className="block w-full text-center rounded-lg bg-[#8B1E3F] text-white text-sm font-medium
                py-3.5 hover:bg-[#6E1731] transition-colors"
            >
              Checkout
            </Link>
            <Link
              to="/cart"
              onClick={close}
              className="block w-full text-center rounded-lg border border-[#E7DFD1] text-[#5B564E] text-sm font-medium
                py-3.5 mt-2.5 hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition-colors"
            >
              View Bag
            </Link>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;