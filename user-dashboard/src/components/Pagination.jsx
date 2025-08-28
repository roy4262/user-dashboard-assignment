import React from "react";

/**
 * Pagination
 * Renders simple pagination controls with Prev/Next and numbered buttons.
 */
export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;
  const canPrev = page > 1;
  const canNext = page < totalPages;

  const go = (p) => () => onChange?.(p);

  const pages = [];
  for (let i = 1; i <= totalPages; i++) pages.push(i);

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 16,
      }}
    >
      <button disabled={!canPrev} onClick={go(page - 1)}>
        Prev
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={go(p)}
          style={{ fontWeight: p === page ? 700 : 400 }}
        >
          {p}
        </button>
      ))}
      <button disabled={!canNext} onClick={go(page + 1)}>
        Next
      </button>
    </div>
  );
}
