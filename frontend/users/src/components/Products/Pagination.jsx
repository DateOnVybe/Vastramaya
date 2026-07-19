import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else if (currentPage <= 3) {
      for (let i = 1; i <= 5; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(totalPages);
    } else if (currentPage >= totalPages - 2) {
      pages.push(1);
      pages.push("...");
      for (let i = totalPages - 4; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      pages.push("...");
      for (let i = currentPage - 2; i <= currentPage + 2; i++) {
        pages.push(i);
      }
      pages.push("...");
      pages.push(totalPages);
    }

    return pages;
  };

  if (totalPages <= 1) return null;

  const pages = getPageNumbers();

  return (
    <nav className="flex items-center justify-center gap-1.5" aria-label="Pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="Previous page"
        className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E7DFD1]
          text-[#5B564E] hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#E7DFD1] disabled:hover:text-[#5B564E]"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="w-9 h-9 flex items-center justify-center text-sm text-[#A79E8E]"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-medium transition
              ${
                page === currentPage
                  ? "bg-[#8B1E3F] text-white"
                  : "text-[#5B564E] hover:bg-[#8B1E3F]/8 hover:text-[#8B1E3F]"
              }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        aria-label="Next page"
        className="w-9 h-9 flex items-center justify-center rounded-full border border-[#E7DFD1]
          text-[#5B564E] hover:border-[#8B1E3F]/40 hover:text-[#8B1E3F] transition
          disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-[#E7DFD1] disabled:hover:text-[#5B564E]"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
};

export default Pagination;