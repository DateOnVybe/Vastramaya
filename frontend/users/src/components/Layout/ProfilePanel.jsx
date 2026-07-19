import { useEffect, useRef, useState } from "react";
import { X, LogOut, Pencil, Loader2, Eye, EyeOff } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { toggleAuthPopup } from "../../store/slices/popupSlice";
import { logout, updateProfile, updatePassword } from "../../store/slices/authSlice";

const inputClasses =
  "w-full rounded-lg border border-[#E7DFD1] bg-white px-3.5 py-2.5 text-sm text-[#2A2420] " +
  "placeholder:text-[#A79E8E] outline-none transition " +
  "focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15";

const labelClasses = "block text-xs font-medium text-[#5B564E] mb-1.5";

const ProfilePanel = () => {
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const { isAuthPopupOpen } = useSelector((state) => state.popup);
  const { authUser, isUpdatingProfile, isUpdatingPassword } = useSelector((state) => state.auth);

  const [name, setName] = useState(authUser?.name || "");
  const [email, setEmail] = useState(authUser?.email || "");
  const [avatar, setAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);

  const [showPassword, setShowPassword] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (authUser) {
      setName(authUser.name);
      setEmail(authUser.email);
    }
  }, [authUser]);

  const close = () => dispatch(toggleAuthPopup());

  const handleLogout = () => {
    dispatch(logout());
    close();
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setAvatar(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleProfileUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    if (avatar) formData.append("avatar", avatar);

    dispatch(updateProfile(formData)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Profile updated successfully");
      } else {
        toast.error("Failed to update profile");
      }
    });
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();

    if (newPassword !== confirmNewPassword) {
      setPasswordError("New password and confirmation don't match.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("New password must be at least 8 characters.");
      return;
    }
    setPasswordError("");

    const formData = new FormData();
    formData.append("currentPassword", currentPassword);
    formData.append("newPassword", newPassword);
    formData.append("confirmNewPassword", confirmNewPassword);

    dispatch(updatePassword(formData)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        toast.success("Password updated successfully");
        setCurrentPassword("");
        setNewPassword("");
        setConfirmNewPassword("");
      } else {
        toast.error("Failed to update password");
      }
    });
  };

  if (!isAuthPopupOpen || !authUser) return null;

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40" onClick={close} />

      {/* Drawer */}
      <aside className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#FBF8F3] z-50 flex flex-col shadow-xl overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-[#EFE8DA]">
          <h2
            className="text-xl text-[#2A2420]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            My Account
          </h2>
          <button
            onClick={close}
            className="text-[#5B564E] hover:text-[#8B1E3F] transition"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        <div className="px-5 py-6 space-y-8">
          {/* Avatar + identity */}
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <img
                src={avatarPreview || authUser?.avatar?.url || "/avatar-holder.avif"}
                alt={authUser?.name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-[#D4AF37]/40"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-[#8B1E3F] text-white
                  flex items-center justify-center ring-2 ring-[#FBF8F3] hover:bg-[#6E1731] transition"
                aria-label="Change avatar"
              >
                <Pencil size={11} />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#2A2420] truncate">{authUser?.name}</p>
              <p className="text-xs text-[#8C8577] truncate">{authUser?.email}</p>
            </div>
          </div>

          {/* Profile form */}
          <form onSubmit={handleProfileUpdate}>
            <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Profile Details</h3>
            <div className="space-y-3.5">
              <div>
                <label className={labelClasses}>Full name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={inputClasses}
                />
              </div>
              <div>
                <label className={labelClasses}>Email address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputClasses}
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={isUpdatingProfile}
              className="w-full mt-4 rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-2.5
                hover:bg-[#6E1731] transition-colors disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2"
            >
              {isUpdatingProfile && <Loader2 size={15} className="animate-spin" />}
              {isUpdatingProfile ? "Saving…" : "Save Changes"}
            </button>
          </form>

          {/* Password form */}
          <form onSubmit={handlePasswordUpdate} className="pt-6 border-t border-[#EFE8DA]">
            <h3 className="text-sm font-semibold text-[#2A2420] mb-3">Change Password</h3>
            <div className="space-y-3.5">
              <div className="relative">
                <label className={labelClasses}>Current password</label>
                <input
                  type={showPassword.current ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className={`${inputClasses} pr-11`}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("current")}
                  className="absolute right-3 top-[34px] text-[#A79E8E] hover:text-[#8B1E3F] transition"
                  aria-label={showPassword.current ? "Hide password" : "Show password"}
                >
                  {showPassword.current ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <div className="relative">
                <label className={labelClasses}>New password</label>
                <input
                  type={showPassword.new ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={`${inputClasses} pr-11`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new")}
                  className="absolute right-3 top-[34px] text-[#A79E8E] hover:text-[#8B1E3F] transition"
                  aria-label={showPassword.new ? "Hide password" : "Show password"}
                >
                  {showPassword.new ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <div className="relative">
                <label className={labelClasses}>Confirm new password</label>
                <input
                  type={showPassword.confirm ? "text" : "password"}
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  className={`${inputClasses} pr-11`}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm")}
                  className="absolute right-3 top-[34px] text-[#A79E8E] hover:text-[#8B1E3F] transition"
                  aria-label={showPassword.confirm ? "Hide password" : "Show password"}
                >
                  {showPassword.confirm ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            {passwordError && <p className="text-xs text-[#8B1E3F] mt-2">{passwordError}</p>}

            <button
              type="submit"
              disabled={isUpdatingPassword}
              className="w-full mt-4 rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-2.5
                hover:bg-[#6E1731] transition-colors disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2"
            >
              {isUpdatingPassword && <Loader2 size={15} className="animate-spin" />}
              {isUpdatingPassword ? "Updating…" : "Update Password"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-auto px-5 py-5 border-t border-[#EFE8DA]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#E7DFD1]
              text-[#8B1E3F] text-sm font-medium py-2.5 hover:bg-[#8B1E3F]/6 transition-colors"
          >
            <LogOut size={16} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default ProfilePanel;