import React from "react";

export default function Pagination({ pageInfo, onPageChange, loading }) {
  if (loading) {
    return (
      <div className="pagination-loader">
        <div className="skeleton-btn"></div>
        <div className="skeleton-pages">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="skeleton-page"></div>
          ))}
        </div>
        <div className="skeleton-btn"></div>
      </div>
    );
  }

  if (!pageInfo || pageInfo.totalPages <= 1) return null;

  const { page, totalPages } = pageInfo;
  const handlePrev = () => page > 1 && onPageChange(page - 1);
  const handleNext = () => page < totalPages && onPageChange(page + 1);

  const blockSize = 10;
  const currentBlock = Math.floor((page - 1) / blockSize);
  const startPage = currentBlock * blockSize + 1;
  const endPage = Math.min(startPage + blockSize - 1, totalPages);

  const pagesArray = [];
  for (let i = startPage; i <= endPage; i++) pagesArray.push(i);

  return (
    <div className="pagination-wrapper">
      <button disabled={page === 1} className="pagination-btn" onClick={handlePrev}>
        Prev
      </button>

      <div className="pagination-pages">
        {pagesArray.map((num) => (
          <button
            key={num}
            onClick={() => onPageChange(num)}
            className={`pagination-page-btn ${num === page ? "active" : ""}`}
          >
            {num}
          </button>
        ))}
      </div>

      <button disabled={page === totalPages} className="pagination-btn" onClick={handleNext}>
        Next
      </button>
    </div>
  );
}
