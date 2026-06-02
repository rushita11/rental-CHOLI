import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

export const Pagination = ({
  currentPage,
  setCurrentPage,
  pages = [],
  handleNext,
  handlePrivious,
  total = 0,
  lastIndex = 0,
  startIndex = 0,
}) => {
  const startItem = total === 0 ? 0 : startIndex + 1;
  const endItem = Math.min(lastIndex, total);

  return (
    <div className="flex flex-col gap-3 border-t border-[#ead6cb]  p-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-500">
        Showing{" "}
        <span className="font-semibold text-[#97002f]">
          {startItem}
        </span>{" "}
        to{" "}
        <span className="font-semibold text-[#97002f]">
          {endItem}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-[#97002f]">
          {total}
        </span>{" "}
        results
      </p>

      {pages.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handlePrivious}
            disabled={currentPage === 1}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#ead6cb] bg-white px-3 text-sm font-semibold text-slate-600 transition hover:bg-[#fff4ec] hover:text-[#97002f] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ChevronLeft size={16} />
            Prev
          </button>

          {pages.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`h-9 w-9 cursor-pointer rounded-lg text-sm font-semibold transition ${
                currentPage === page
                  ? "bg-[#97002f] text-white shadow-sm"
                  : "border border-[#ead6cb] bg-white text-slate-700 hover:bg-[#fff4ec] hover:text-[#97002f]"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={handleNext}
            disabled={currentPage === pages.length}
            className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#ead6cb] bg-white px-3 text-sm font-semibold text-slate-600 transition hover:bg-[#fff4ec] hover:text-[#97002f] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
};