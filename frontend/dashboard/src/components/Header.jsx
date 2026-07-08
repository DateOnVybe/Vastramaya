import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Menu, Bell } from "lucide-react";
import defaultAvatar from "../assets/avatar.jpg";
import { toggleNavbar } from "../store/slices/extraSlice";

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const { openedComponent } = useSelector((state) => state.extra);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-[5] bg-[#F5F1E8]/90 backdrop-blur-sm border-b border-[#EFE8DA] px-4 md:px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Menu
          size={20}
          className="block md:hidden text-[#5B564E] hover:text-[#8B1E3F] cursor-pointer transition"
          onClick={() => dispatch(toggleNavbar())}
        />

        <p className="flex items-center gap-2 text-sm">
          <span className="text-[#8C8577]">{user?.name || "Admin"}</span>
          <span className="text-[#D4AF37]">/</span>
          <span className="text-[#2A2420] font-medium capitalize">
            {openedComponent || "Dashboard"}
          </span>
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative w-9 h-9 flex items-center justify-center rounded-full
            text-[#5B564E] hover:text-[#8B1E3F] hover:bg-[#8B1E3F]/6 transition"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
        </button>

        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="flex items-center gap-2 rounded-full pr-1 hover:ring-2 hover:ring-[#D4AF37]/40 transition"
          aria-label="Go to profile"
        >
          <img
            src={user?.avatar?.url || defaultAvatar}
            alt={user?.name ? `${user.name}'s avatar` : "Admin avatar"}
            className="w-9 h-9 rounded-full object-cover ring-1 ring-[#D4AF37]/40"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;