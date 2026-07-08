import React, { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2, Pencil, ShieldCheck } from "lucide-react";
import defaultAvatar from "../assets/avatar.jpg";
import Header from "./Header";
import {
  updateAdminPassword,
  updateAdminProfile,
} from "../store/slices/authSlice";

// Same zari motif used in the sidebar, kept as the one shared signature
const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const inputClasses =
  "w-full rounded-lg border border-[#E7DFD1] bg-white px-3.5 py-2.5 text-sm text-[#2A2420] " +
  "placeholder:text-[#A79E8E] outline-none transition " +
  "focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15";

const labelClasses = "block text-xs font-medium text-[#5B564E] mb-1.5";

const Profile = () => {
  const { user, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const [editData, setEditData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [updatingSection, setUpdatingSection] = useState("");

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleProfileChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    if (passwordError) setPasswordError("");
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", editData.name);
    formData.append("email", editData.email);
    if (avatarFile) formData.append("avatar", avatarFile);

    setUpdatingSection("Profile");
    dispatch(updateAdminProfile(formData));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordError("New password and confirmation don't match.");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }

    const formData = new FormData();
    formData.append("currentPassword", passwordData.currentPassword);
    formData.append("newPassword", passwordData.newPassword);
    formData.append("confirmNewPassword", passwordData.confirmNewPassword);

    setUpdatingSection("Password");
    dispatch(updateAdminPassword(formData));
  };

  const isProfileLoading = loading && updatingSection === "Profile";
  const isPasswordLoading = loading && updatingSection === "Password";

  return (
    <main className="min-h-screen bg-[#F5F1E8] pl-[10px] md:pl-72 w-full">
      <Header />

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-8">
        {/* Page title */}
        <div>
          <h1
            className="text-2xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Profile
          </h1>
          <p className="text-sm text-[#8C8577] mt-1">
            Manage your account details and security.
          </p>
          <div
            className="h-2 mt-4 mb-2 max-w-[220px]"
            style={{
              backgroundImage: `url("${ZARI_PATTERN}")`,
              backgroundRepeat: "repeat-x",
              backgroundPosition: "left center",
            }}
          />
        </div>

        {/* Profile card */}
        <form
          onSubmit={handleProfileSubmit}
          className="bg-white shadow-sm border border-[#EFE8DA] rounded-2xl p-6 mt-6"
        >
          <div className="flex items-center gap-5">
            <div className="relative shrink-0">
              <img
                src={avatarPreview || user?.avatar?.url || defaultAvatar}
                alt={user?.name || "Admin avatar"}
                className="w-24 h-24 rounded-full object-cover ring-2 ring-[#D4AF37]/40"
                loading="lazy"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#8B1E3F] text-white
                  flex items-center justify-center ring-2 ring-white hover:bg-[#6E1731] transition"
                aria-label="Change avatar"
              >
                <Pencil size={13} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                name="avatar"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <div className="min-w-0">
              <p className="text-base font-medium text-[#2A2420] truncate">
                {user?.name || "—"}
              </p>
              <p className="text-sm text-[#8C8577] truncate">{user?.email || "—"}</p>
              <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-[#8B1E3F] bg-[#8B1E3F]/8 px-2 py-0.5 rounded-full">
                <ShieldCheck size={12} />
                {user?.role || "Admin"}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold text-[#2A2420] mb-4">
              Update profile
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClasses}>Full name</label>
                <input
                  type="text"
                  name="name"
                  value={editData.name}
                  onChange={handleProfileChange}
                  placeholder="Your name"
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Email address</label>
                <input
                  type="email"
                  name="email"
                  value={editData.email}
                  onChange={handleProfileChange}
                  placeholder="you@vastralyam.com"
                  className={inputClasses}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto mt-6 rounded-lg bg-[#8B1E3F] px-6 py-2.5 text-sm font-medium
              tracking-wide text-[#FBF8F3] transition hover:bg-[#6E1731]
              disabled:opacity-60 disabled:cursor-not-allowed
              flex items-center justify-center gap-2"
          >
            {isProfileLoading && <Loader2 size={16} className="animate-spin" />}
            {isProfileLoading ? "Updating profile…" : "Update profile"}
          </button>
        </form>

        {/* Password card */}
        <form
          onSubmit={handlePasswordSubmit}
          className="bg-white shadow-sm border border-[#EFE8DA] rounded-2xl p-6 mt-6"
        >
          <h3 className="text-sm font-semibold text-[#2A2420] mb-4">
            Change password
          </h3>

          <div className="space-y-4">
            <div>
              <label className={labelClasses}>Current password</label>
              <input
                type="password"
                name="currentPassword"
                value={passwordData.currentPassword}
                onChange={handlePasswordChange}
                placeholder="••••••••"
                className={inputClasses}
                autoComplete="current-password"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClasses}>New password</label>
                <input
                  type="password"
                  name="newPassword"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className={inputClasses}
                  autoComplete="new-password"
                />
              </div>
              <div>
                <label className={labelClasses}>Confirm new password</label>
                <input
                  type="password"
                  name="confirmNewPassword"
                  value={passwordData.confirmNewPassword}
                  onChange={handlePasswordChange}
                  placeholder="••••••••"
                  className={inputClasses}
                  autoComplete="new-password"
                />
              </div>
            </div>
          </div>

          {passwordError && (
            <p className="text-xs text-[#8B1E3F] mt-3">{passwordError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto mt-6 rounded-lg bg-[#8B1E3F] px-6 py-2.5 text-sm font-medium
              tracking-wide text-[#FBF8F3] transition hover:bg-[#6E1731]
              disabled:opacity-60 disabled:cursor-not-allowed
              flex items-center justify-center gap-2"
          >
            {isPasswordLoading && <Loader2 size={16} className="animate-spin" />}
            {isPasswordLoading ? "Updating password…" : "Update password"}
          </button>
        </form>
      </div>
    </main>
  );
};

export default Profile;