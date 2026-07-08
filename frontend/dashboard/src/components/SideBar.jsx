import React, { useState } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  Package,
  Users,
  User,
  LogOut,
  MoveLeft,
  ChevronsLeft,
  ChevronsRight,
  Menu,
  Bell,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { toggleComponent, toggleNavbar } from "../store/slices/extraSlice";
import { logout } from "../store/slices/authSlice";

const links = [
  { icon: LayoutDashboard, title: "Dashboard" },
  { icon: ListOrdered, title: "Orders" },
  { icon: Package, title: "Products" },
  { icon: Users, title: "Users" },
  { icon: User, title: "Profile" },
];

// Repeating zari-border motif (gold diamonds) — the signature detail.
// Rendered once as a background image so it costs nothing at runtime.
const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const SideBar = () => {
  const [activeLink, setActiveLink] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  const { isNavbarOpened } = useSelector((state) => state.extra);
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => dispatch(logout());
  const handleSelect = (index, title) => {
    setActiveLink(index);
    dispatch(toggleComponent(title));
  };

  if (!isAuthenticated) return <Navigate to="/login" />;

  const railWidth = collapsed ? "md:w-20" : "md:w-72";

  return (
    <>
      {/* Mobile backdrop */}
      {isNavbarOpened && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-[2px] z-10 md:hidden"
          onClick={() => dispatch(toggleNavbar())}
        />
      )}

      <aside
        className={`fixed md:static top-0 left-0 z-20 h-screen w-72 ${railWidth}
          bg-[#FBF8F3] border-r border-[#E7DFD1]
          flex flex-col justify-between
          transform transition-all duration-300 ease-in-out
          ${isNavbarOpened ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        <div>
          {/* Brand header */}
          <div className="relative px-5 pt-6 pb-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center gap-3 group"
              >
                <span
                  className="w-10 h-10 flex items-center justify-center rounded-full
                    bg-[#8B1E3F] text-[#D4AF37] shrink-0
                    ring-1 ring-[#D4AF37]/40 group-hover:ring-[#D4AF37] transition"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  <span className="text-lg font-semibold">V</span>
                </span>
                {!collapsed && (
                  <span className="text-left">
                    <span
                      className="block text-xl leading-tight text-[#2A2420] tracking-wide"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Vastralyam
                    </span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#8C8577]">
                      Admin Studio
                    </span>
                  </span>
                )}
              </button>

              <MoveLeft
                className="block md:hidden text-[#8C8577] hover:text-[#8B1E3F] cursor-pointer transition"
                size={20}
                onClick={() => dispatch(toggleNavbar())}
              />

              <button
                onClick={() => setCollapsed((c) => !c)}
                className="hidden md:flex items-center justify-center w-7 h-7 rounded-full
                  text-[#8C8577] hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/5 transition"
                aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              >
                {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
              </button>
            </div>

            {/* Zari border divider */}
            <div
              className="h-2 mt-5 -mx-5"
              style={{
                backgroundImage: `url("${ZARI_PATTERN}")`,
                backgroundRepeat: "repeat-x",
                backgroundPosition: "center",
              }}
            />
          </div>

          {/* Nav */}
          <nav className="px-3 mt-2 space-y-1">
            {links.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeLink === index;
              return (
                <button
                  key={item.title}
                  onClick={() => handleSelect(index, item.title)}
                  title={collapsed ? item.title : undefined}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                    text-sm font-medium transition-all duration-200 relative
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E3F]/40
                    ${
                      isActive
                        ? "bg-[#8B1E3F]/8 text-[#8B1E3F]"
                        : "text-[#5B564E] hover:bg-[#8B1E3F]/5 hover:text-[#8B1E3F]"
                    }`}
                >
                  {isActive && (
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-full"
                      style={{
                        backgroundImage: `url("${ZARI_PATTERN}")`,
                        backgroundSize: "auto 8px",
                        backgroundColor: "#D4AF37",
                      }}
                    />
                  )}
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span>{item.title}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer / profile */}
        <div className="px-3 pb-5 pt-3 border-t border-[#E7DFD1]">
          <div
            className={`flex items-center gap-3 px-2 py-2 rounded-lg mb-2
              ${collapsed ? "justify-center" : ""}`}
          >
            <span className="w-9 h-9 rounded-full bg-[#2A2420] text-[#FBF8F3] flex items-center justify-center text-sm font-semibold shrink-0">
              {(user?.name || "Admin").charAt(0).toUpperCase()}
            </span>
            {!collapsed && (
              <span className="min-w-0">
                <span className="block text-sm font-medium text-[#2A2420] truncate">
                  {user?.name || "Admin"}
                </span>
                <span className="block text-xs text-[#8C8577]">Administrator</span>
              </span>
            )}
          </div>

          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium
              text-[#8B1E3F] hover:bg-[#8B1E3F] hover:text-white transition-colors duration-200
              focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E3F]/40
              ${collapsed ? "justify-center" : ""}`}
          >
            <LogOut size={17} />
            {!collapsed && "Log out"}
          </button>
        </div>
      </aside>
    </>
  );
};

export default SideBar;