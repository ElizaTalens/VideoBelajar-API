import React from "react";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="mt-4 flex items-center justify-end gap-1">
      <button
        className="rounded-md border border-brand-border bg-white px-3 py-2 text-sm text-slate-600 disabled:opacity-40"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page === 1}
      >‹</button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={
            "min-w-[36px] rounded-md border border-brand-border px-3 py-2 text-sm " +
            (p === page ? "bg-brand-amber text-white" : "bg-white hover:bg-slate-50")
          }
        >
          {p}
        </button>
      ))}
      <button
        className="rounded-md border border-brand-border bg-white px-3 py-2 text-sm text-slate-600 disabled:opacity-40"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page === totalPages}
      >›</button>
    </div>
  );
}
