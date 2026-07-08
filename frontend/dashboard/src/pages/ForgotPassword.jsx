import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Navigate } from "react-router-dom";
import { forgotPassword } from "../store/slices/authSlice";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(forgotPassword({ email }));
    setSubmitted(true);
    setEmail("");
  };

  if (isAuthenticated && user?.role === "Admin") {
    return <Navigate to="/" />;
  }

  return (
    <div className="min-h-screen w-full flex bg-[#FBF6EE]">
      {/* Left panel — brand / signature motif (matches Login) */}
      <div className="hidden lg:flex lg:w-[46%] relative overflow-hidden bg-[#5B1A24]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(circle at 20% 15%, rgba(201,162,39,0.25), transparent 45%), radial-gradient(circle at 85% 80%, rgba(201,162,39,0.18), transparent 50%)",
          }}
        />

        <svg
          className="absolute top-0 left-0 w-full h-24 opacity-90"
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id="paisleyTopFP" width="40" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M20 8 C30 8 34 18 28 26 C24 31 16 31 12 26 C7 20 10 12 20 8 Z"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.2"
              />
              <circle cx="20" cy="18" r="1.4" fill="#C9A227" />
            </pattern>
          </defs>
          <rect width="400" height="60" fill="url(#paisleyTopFP)" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between w-full px-12 py-14">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span
              className="text-3xl tracking-wide text-[#F3E3B3]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Vastraa
            </span>
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D9C08A]">
              Sarees
            </span>
          </Link>

          <div className="max-w-sm">
            <p
              className="text-[13px] uppercase tracking-[0.3em] text-[#D9C08A] mb-4"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              A small step, no rush
            </p>
            <h1
              className="text-[2.6rem] leading-[1.15] text-[#F8EFDD]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Locked out happens. Let's get you back in.
            </h1>
            <p
              className="mt-6 text-[15px] leading-relaxed text-[#E4CFA8]/80"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              Enter the email on your account and we'll send a link
              to reset your password.
            </p>
          </div>

          <svg className="w-40 h-10 opacity-80" viewBox="0 0 200 40" preserveAspectRatio="none">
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
            Forgot password
          </p>
          <h2
            className="text-3xl text-[#2A1A14] mb-1"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Reset your password
          </h2>
          <p className="text-sm text-[#7A6A5E] mb-9" style={{ fontFamily: "Inter, sans-serif" }}>
            Remembered it after all?{" "}
            <Link to="/login" className="text-[#8A2A3A] font-medium hover:underline">
              Back to sign in
            </Link>
          </p>

          {submitted ? (
            <div
              className="rounded-md border border-[#E3D6C4] bg-white px-5 py-6 text-sm text-[#3D2B1F]"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              <p className="mb-1 font-medium text-[#2A1A14]">Check your inbox</p>
              <p className="text-[#7A6A5E]">
                If an account exists for that email, a reset link is on its way.
                It can take a few minutes to arrive.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 text-[#8A2A3A] hover:underline"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" style={{ fontFamily: "Inter, sans-serif" }}>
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-md border border-[#E3D6C4] bg-white px-4 py-3 text-[15px] text-[#2A1A14] placeholder:text-[#B8A98F] outline-none transition focus:border-[#8A2A3A] focus:ring-2 focus:ring-[#8A2A3A]/15"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-md bg-[#5B1A24] py-3 text-[15px] font-medium tracking-wide text-[#F8EFDD] transition hover:bg-[#4A141C] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ?
                 (<>
                 <div className="flex items-center justify-center gap-2 w-5 h-5 mx-auto ">
                  <span>Requesting for email</span>
                  </div></>):("Send reset link")}
              </button>
            </form>
          )}

          <Link
            to="/"
            className="mt-8 block text-center text-sm text-[#7A6A5E] hover:text-[#5B1A24]"
          >
            Continue browsing without signing in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;