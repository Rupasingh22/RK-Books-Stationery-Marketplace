import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const renderPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, '...', totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
      }
    }

    return pages;
  };

  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2 my-8 font-sans">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="p-2 rounded border border-warm-parchment bg-paper text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:bg-warm-parchment/60 transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {renderPageNumbers().map((item, idx) => {
        if (typeof item === 'string') {
          return (
            <span key={idx} className="px-2 py-1 text-ink-muted text-xs">
              ...
            </span>
          );
        }

        const isCurrent = item === currentPage;
        return (
          <button
            key={idx}
            type="button"
            onClick={() => onPageChange(item)}
            className={`min-w-[36px] h-9 px-3 rounded text-xs font-semibold transition-colors ${
              isCurrent
                ? 'bg-ink text-paper border border-ink shadow-sm'
                : 'border border-warm-parchment bg-paper text-ink hover:bg-warm-parchment/60'
            }`}
          >
            {item}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="p-2 rounded border border-warm-parchment bg-paper text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:bg-warm-parchment/60 transition-colors"
        aria-label="Next page"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};
