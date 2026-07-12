import { X, Home, Package, Info, HelpCircle, ShoppingCart, List, Phone, LogOut } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleSidebar, toggleAuthPopup } from "../../store/slices/popupSlice";
import { logout } from "../../store/slices/authSlice";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const Sidebar = () => {
  const dispatch = useDispatch();
  const { authUser } = useSelector((state) => state.auth);
  const { isSidebarOpen } = useSelector((state) => state.popup);

  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Products", icon: Package, path: "/products" },
    { name: "About", icon: Info, path: "/about" },
    { name: "FAQ", icon: HelpCircle, path: "/faq" },
    { name: "Contact", icon: Phone, path: "/contact" },
    { name: "Cart", icon: ShoppingCart, path: "/cart" },
    ...(authUser ? [{ name: "My Orders", icon: List, path: "/orders" }] : []),
  ];

  const close = () => dispatch(toggleSidebar());

  const handleLogout = () => {
    dispatch(logout());
    close();
  };

  if (!isSidebarOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40"
        onClick={close}
      />

      {/* Drawer */}
      <aside className="fixed top-0 left-0 h-full w-72 max-w-[85vw] bg-[#FBF8F3] z-50 flex flex-col shadow-xl">
        {/* Header */}
        <div className="px-5 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <div>
              <div
                className="text-xl tracking-[0.1em] text-[#2A2420]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                VASTRAMAYA
              </div>
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#D4AF37] mt-0.5">
                Weaves of Elegance
              </p>
            </div>
            <button
              onClick={close}
              className="text-[#5B564E] hover:text-[#8B1E3F] transition"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          <div
            className="h-2 mt-4"
            style={{
              backgroundImage: `url("${ZARI_PATTERN}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left center",
            }}
          />
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={close}
              className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-[#5B564E]
                hover:bg-[#8B1E3F]/6 hover:text-[#8B1E3F] transition-colors"
            >
              <item.icon size={18} />
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Footer: auth action */}
        <div className="px-3 pb-6 pt-3 border-t border-[#EFE8DA]">
          {authUser ? (
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm
                text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition-colors"
            >
              <LogOut size={18} />
              Log out
            </button>
          ) : (
            <button
              onClick={() => {
                dispatch(toggleAuthPopup());
                close();
              }}
              className="w-full rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-3
                hover:bg-[#6E1731] transition-colors"
            >
              Log in / Sign up
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;