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

// Wherever your Express server actually runs — swap for an env var in production
const API_BASE_URL = "http://localhost:5000";

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.9c1.7-1.57 2.7-3.88 2.7-6.62Z"
    />
    <path
      fill="#34A853"
      d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.9-2.26c-.8.54-1.84.86-3.06.86-2.35 0-4.34-1.59-5.05-3.72H.95v2.33A9 9 0 0 0 9 18Z"
    />
    <path
      fill="#FBBC05"
      d="M3.95 10.7A5.4 5.4 0 0 1 3.67 9c0-.59.1-1.17.28-1.7V4.97H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.03l3-2.33Z"
    />
    <path
      fill="#EA4335"
      d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.97l3 2.33C4.66 5.17 6.65 3.58 9 3.58Z"
    />
  </svg>
);

const LoginModal = () => {
  const dispatch = useDispatch();
  const location = useLocation();

  const { authUser, isSigningUp, isLoggingIn, isRequestingForToken } = useSelector(
    (state) => state.auth
  );
  const { isAuthPopupOpen } = useSelector((state) => state.popup);

  const [mode, setMode] = useState("signin");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [formError, setFormError] = useState("");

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

  const handleGoogleAuth = () => {
    // Full page redirect — Google OAuth cannot happen inside an XHR/fetch call.
    // Preserve the current path so the backend can send the user back here after auth.
    const redirectTo = encodeURIComponent(window.location.pathname);
    window.location.href = `${API_BASE_URL}/api/v1/auth/google?redirect=${redirectTo}`;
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

    dispatch(login({ email: formData.email, password: formData.password })).then((res) => {
      if (res.meta.requestStatus === "fulfilled") resetAndClose();
    });
  };

  if (!isAuthPopupOpen || authUser) return null;

  const isLoading = isSigningUp || isLoggingIn || isRequestingForToken;
  const showOAuth = mode === "signin" || mode === "signup";

  return (
    <>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] z-40" onClick={close} />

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

          {showOAuth && (
            <>
              <button
                type="button"
                onClick={handleGoogleAuth}
                className="w-full flex items-center justify-center gap-2.5 rounded-lg border border-[#E7DFD1]
                  bg-white text-sm font-medium text-[#2A2420] py-2.5 hover:bg-[#F5F1E8] transition-colors"
              >
                <GoogleIcon />
                Continue with Google
              </button>

              <div className="flex items-center gap-3 my-5">
                <div className="flex-1 h-px bg-[#E7DFD1]" />
                <span className="text-[11px] uppercase tracking-wide text-[#A79E8E]">or</span>
                <div className="flex-1 h-px bg-[#E7DFD1]" />
              </div>
            </>
          )}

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