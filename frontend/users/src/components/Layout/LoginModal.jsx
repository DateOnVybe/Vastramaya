import { useState, useEffect } from "react";
import { X, Mail, Lock, User, Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { toggleAuthPopup } from "../../store/slices/popupSlice";
import { forgotPassword, login, register, resetPassword } from "../../store/slices/authSlice";

const inputWrapClasses = "relative";
const inputClasses =
  "w-full rounded-lg border border-[#E7DFD1] bg-white pl-10 pr-3.5 py-2.5 text-sm text-[#2A2420] " +
  "placeholder:text-[#A79E8E] outline-none transition " +
  "focus:border-[#8B1E3F] focus:ring-2 focus:ring-[#8B1E3F]/15";
const iconClasses = "absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A79E8E]";

const LoginModal = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { authUser, isSigningUp, isLoggingIn, isRequestingForToken } = useSelector(
    (state) => state.auth
  );
  const { isAuthPopupOpen } = useSelector((state) => state.popup);

  const [mode, setMode] = useState("signin"); // signin | signup | forgot | reset
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");

  // Open the popup automatically on /signup or a password-reset link.
  useEffect(() => {
    if (location.pathname === "/signup") {
      setMode("signup");
      if (!isAuthPopupOpen) dispatch(toggleAuthPopup());
    } else if (location.pathname.startsWith("/reset-password/")) {
      setMode("reset");
      if (!isAuthPopupOpen) dispatch(toggleAuthPopup());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const close = () => dispatch(toggleAuthPopup());

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (formError) setFormError("");
  };

  const resetAndClose = () => {
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
    close();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (mode === "forgot") {
      dispatch(forgotPassword({ email: formData.email })).then((res) => {
        if (res.meta.requestStatus === "fulfilled") setMode("signin");
      });
      return;
    }

    if (mode === "reset") {
      if (formData.password !== formData.confirmPassword) {
        setFormError("Passwords don't match.");
        return;
      }
      const token = location.pathname.split("/").pop();
      dispatch(
        resetPassword({
          token,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
        })
      ).then((res) => {
        if (res.meta.requestStatus === "fulfilled") {
          resetAndClose();
          setMode("signin");
        }
      });
      return;
    }

    if (mode === "signup") {
      if (formData.password !== formData.confirmPassword) {
        setFormError("Passwords don't match.");
        return;
      }
      dispatch(
        register({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        })
      ).then((res) => {
        if (res.meta.requestStatus === "fulfilled") resetAndClose();
      });
      return;
    }

    // signin
    dispatch(login({ email: formData.email, password: formData.password })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") resetAndClose();
    });
  };

  if (!isAuthPopupOpen || authUser) return null;

  const isLoading = isSigningUp || isLoggingIn || isRequestingForToken;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40"
        onClick={close}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="bg-[#FBF8F3] rounded-2xl w-full max-w-md p-7 md:p-8 shadow-xl relative">
          <button
            onClick={close}
            className="absolute top-4 right-4 text-[#5B564E] hover:text-[#8B1E3F] transition"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="text-center mb-7">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] mb-2">
              Vastramaya
            </p>
            <h2
              className="text-2xl text-[#2A2420]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {mode === "signin" && "Welcome Back"}
              {mode === "signup" && "Create Account"}
              {mode === "forgot" && "Reset Your Password"}
              {mode === "reset" && "Set a New Password"}
            </h2>
            {mode === "forgot" && (
              <p className="text-xs text-[#8C8577] mt-2">
                We'll email you a link to reset your password.
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === "signup" && (
              <div className={inputWrapClasses}>
                <User size={16} className={iconClasses} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name"
                  required
                  className={inputClasses}
                />
              </div>
            )}

            {(mode === "signin" || mode === "signup" || mode === "forgot") && (
              <div className={inputWrapClasses}>
                <Mail size={16} className={iconClasses} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email address"
                  required
                  className={inputClasses}
                />
              </div>
            )}

            {(mode === "signin" || mode === "signup" || mode === "reset") && (
              <div className={inputWrapClasses}>
                <Lock size={16} className={iconClasses} />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder={mode === "reset" ? "New password" : "Password"}
                  required
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  className={inputClasses}
                />
              </div>
            )}

            {(mode === "signup" || mode === "reset") && (
              <div className={inputWrapClasses}>
                <Lock size={16} className={iconClasses} />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  required
                  autoComplete="new-password"
                  className={inputClasses}
                />
              </div>
            )}

            {mode === "signin" && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-xs text-[#8C8577] hover:text-[#8B1E3F] transition"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {formError && <p className="text-xs text-[#8B1E3F]">{formError}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full rounded-lg bg-[#8B1E3F] text-white text-sm font-medium py-3
                hover:bg-[#6E1731] transition-colors disabled:opacity-60 disabled:cursor-not-allowed
                flex items-center justify-center gap-2"
            >
              {isLoading && <Loader2 size={15} className="animate-spin" />}
              {mode === "signin" && (isLoading ? "Signing in…" : "Sign In")}
              {mode === "signup" && (isLoading ? "Creating account…" : "Create Account")}
              {mode === "forgot" && (isLoading ? "Sending…" : "Send Reset Link")}
              {mode === "reset" && (isLoading ? "Updating…" : "Update Password")}
            </button>
          </form>

          {(mode === "signin" || mode === "signup") && (
            <p className="text-center text-sm text-[#8C8577] mt-5">
              {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
                className="text-[#8B1E3F] font-medium hover:underline"
              >
                {mode === "signin" ? "Sign up" : "Sign in"}
              </button>
            </p>
          )}

          {mode === "forgot" && (
            <p className="text-center text-sm text-[#8C8577] mt-5">
              <button
                onClick={() => setMode("signin")}
                className="text-[#8B1E3F] font-medium hover:underline"
              >
                Back to sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default LoginModal;