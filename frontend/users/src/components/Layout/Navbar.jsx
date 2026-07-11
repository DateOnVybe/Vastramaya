import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, User, ShoppingCart, Sun, Moon, Search, Heart, ChevronDown } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleAuthPopup,
  toggleCart,
  toggleSearchBar,
  toggleSidebar,
} from "../../store/slices/popupSlice";
import { AnnouncementBar } from "./AnnouncementBar";

const NAV_LINKS = [
  { label: "Shop", to: "/shop", hasDropdown: true },
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Bridal", to: "/bridal" },
  { label: "Festival", to: "/festival" },
  { label: "Heritage", to: "/heritage" },
];

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const dispatch = useDispatch();
  const { cart } = useSelector((state) => state.cart);
  const { wishlist } = useSelector((state) => state.wishlist) || {};

  const cartItemsCount = cart ? cart.reduce((total, item) => total + item.quantity, 0) : 0;
  const wishlistCount = wishlist?.length || 0;

  return (
    <header className="sticky top-0 z-40">
      <AnnouncementBar />

      <nav className="bg-[#FBF8F3] border-b border-[#EFE8DA]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Left: mobile menu + nav links */}
            <div className="flex items-center gap-6">
              <button
                onClick={() => dispatch(toggleSidebar())}
                className="lg:hidden text-[#2A2420] hover:text-[#8B1E3F] transition"
                aria-label="Open menu"
              >
                <Menu size={22} />
              </button>

              <div className="hidden lg:flex items-center gap-6">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    to={link.to}
                    className="flex items-center gap-1 text-sm text-[#5B564E] hover:text-[#8B1E3F] transition"
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown size={14} />}
                  </Link>
                ))}
              </div>
            </div>

            {/* Center: brand */}
            <Link to="/" className="absolute left-1/2 -translate-x-1/2 text-center">
              <div
                className="text-2xl md:text-3xl tracking-[0.15em] text-[#2A2420] leading-none"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                VASTRAMAYA
              </div>
              <div className="text-[9px] md:text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] mt-1">
                Weaves of Elegance
              </div>
            </Link>

            {/* Right: actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={toggleTheme}
                className="w-9 h-9 flex items-center justify-center rounded-full text-[#5B564E]
                  hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <button
                onClick={() => dispatch(toggleSearchBar())}
                className="w-9 h-9 flex items-center justify-center rounded-full text-[#5B564E]
                  hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
                aria-label="Search"
              >
                <Search size={18} />
              </button>

              <button
                onClick={() => dispatch(toggleAuthPopup())}
                className="w-9 h-9 flex items-center justify-center rounded-full text-[#5B564E]
                  hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
                aria-label="Account"
              >
                <User size={18} />
              </button>

              <Link
                to="/wishlist"
                className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#5B564E]
                  hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
                aria-label="Wishlist"
              >
                <Heart size={18} />
                {wishlistCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center
                    rounded-full bg-[#D4AF37] text-[#2A2420] text-[10px] font-semibold">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => dispatch(toggleCart())}
                className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#5B564E]
                  hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
                aria-label="Cart"
              >
                <ShoppingCart size={18} />
                {cartItemsCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-4 h-4 flex items-center justify-center
                    rounded-full bg-[#8B1E3F] text-white text-[10px] font-semibold">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;