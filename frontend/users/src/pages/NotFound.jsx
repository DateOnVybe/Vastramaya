import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const ZARI_PATTERN =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='16' height='8'>
       <path d='M8 0 L14 4 L8 8 L2 4 Z' fill='none' stroke='#D4AF37' stroke-width='0.75' opacity='0.6'/>
     </svg>`
  );

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#FBF8F3] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-md">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#D4AF37] mb-4">
          Vastramaya
        </p>

        <h1
          className="text-8xl md:text-9xl text-[#8B1E3F] leading-none"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          404
        </h1>

        <div
          className="h-2 my-6 mx-auto max-w-[160px]"
          style={{
            backgroundImage: `url("${ZARI_PATTERN}")`,
            backgroundRepeat: "repeat-x",
            backgroundPosition: "center",
          }}
        />

        <h2
          className="text-2xl md:text-3xl text-[#2A2420] mb-3"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          This thread has come undone
        </h2>
        <p className="text-sm text-[#8C8577] mb-9 leading-relaxed">
          The page you're looking for doesn't exist, or has been moved to a new drape.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg
              bg-[#8B1E3F] text-white text-sm font-medium hover:bg-[#6E1731] transition-colors"
          >
            <Home size={16} />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg
              border border-[#E7DFD1] text-[#5B564E] text-sm font-medium
              hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition-colors"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;