import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";

const Login = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("email", formData.email);
    data.append("password", formData.password);
    dispatch(login(data));
  };

  if (isAuthenticated && user?.role === "Admin") {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen w-full flex bg-[#FBF6EE]">
      {/* Left panel — brand / signature motif */}
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-[#5B1A24]">
        {/* Ambient silk sheen */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 20% 15%, rgba(201,162,39,0.25), transparent 45%), radial-gradient(circle at 85% 80%, rgba(201,162,39,0.18), transparent 50%)",
          }}
        />

        {/* Paisley border motif, top */}
        <svg
          className="absolute top-0 left-0 w-full h-24 opacity-90"
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="paisleyTop" width="40" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M20 8 C30 8 34 18 28 26 C24 31 16 31 12 26 C7 20 10 12 20 8 Z"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.2"
              />
              <circle cx="20" cy="18" r="1.4" fill="#C9A227" />
            </pattern>
          </defs>
          <rect width="400" height="60" fill="url(#paisleyTop)" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between w-full px-12 py-14">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span
              className="text-3xl tracking-wide text-[#F3E3B3]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Vastra
            </span>
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D9C08A]">
              Maya
            </span>
          </Link>

          <div className="max-w-sm">
            <p
              className="text-[13px] uppercase tracking-[0.3em] text-[#D9C08A] mb-4"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Since the loom, to you
            </p>
            <h1
              className="text-[2.6rem] leading-[1.15] text-[#F8EFDD]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Every saree carries a story woven by hand.
            </h1>
            <p className="mt-6 text-[15px] leading-relaxed text-[#E4CFA8]/80" style={{ fontFamily: "Inter, sans-serif" }}>
              Sign in to track your orders, save your favourite weaves,
              and continue where you left off.
            </p>
          </div>

          {/* Paisley border motif, bottom, mirrored */}
          <svg
            className="w-40 h-10 opacity-80"
            viewBox="0 0 200 40"
            preserveAspectRatio="none"
          >
            <path
              d="M0 20 C20 4 40 4 60 20 C80 36 100 36 120 20 C140 4 160 4 180 20"
              fill="none"
              stroke="#C9A227"
              strokeWidth="1.4"
            />
          </svg>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 sm:px-10">
        <div className="w-full max-w-[400px]">
          {/* Mobile-only brand mark */}
          <div className="lg:hidden mb-10 text-center">
            <span
              className="text-2xl text-[#5B1A24]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              VastraMaya
            </span>
          </div>

          <p
            className="text-[12px] uppercase tracking-[0.3em] text-[#C9A227] mb-3"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            Welcome back
          </p>
          <h2
            className="text-3xl text-[#2A1A14] mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Sign in to your account
          </h2>
          <p className="text-sm text-[#7A6A5E] mb-9" style={{ fontFamily: "Inter, sans-serif" }}>
            New here?{" "}
            <Link to="/register" className="text-[#8A2A3A] font-medium hover:underline">
              Create an account
            </Link>
          </p>

          <form onSubmit={handleLogin} className="space-y-5" style={{ fontFamily: "Inter, sans-serif" }}>
            <div>
              <label
                htmlFor="email"
                className="block text-xs uppercase tracking-wider text-[#5B1A24] mb-2"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full rounded-md border border-[#E3D6C4] bg-white px-4 py-3 text-[15px] text-[#2A1A14] placeholder:text-[#B8A98F] outline-none transition focus:border-[#8A2A3A] focus:ring-2 focus:ring-[#8A2A3A]/15"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-xs uppercase tracking-wider text-[#5B1A24]">
                  Password
                </label>
                <Link to="/password/forgot" className="text-xs text-[#8A2A3A] hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-[#E3D6C4] bg-white px-4 py-3 pr-11 text-[15px] text-[#2A1A14] placeholder:text-[#B8A98F] outline-none transition focus:border-[#8A2A3A] focus:ring-2 focus:ring-[#8A2A3A]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#7A6A5E] hover:text-[#5B1A24]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

        <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-[#5B1A24] py-3 text-[15px] font-medium tracking-wide text-[#F8EFDD] transition hover:bg-[#4A141C] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ?
                 (<>
                 <div className="flex items-center justify-center gap-2 w-5 h-5 mx-auto ">
                  <span>Signing in…</span>
                  </div></>):("Sign in")}
              </button>
          </form>

          <div className="mt-8 flex items-center gap-3 text-[#B8A98F]">
            <div className="h-px flex-1 bg-[#E3D6C4]" />
            <span className="text-[11px] uppercase tracking-widest">or</span>
            <div className="h-px flex-1 bg-[#E3D6C4]" />
          </div>

          <Link
            to="/"
            className="mt-6 block text-center text-sm text-[#7A6A5E] hover:text-[#5B1A24]"
          >
            Continue browsing without signing in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;