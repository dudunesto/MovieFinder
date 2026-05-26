import './Pagination.css';

function buildPages(current, total) {
  const pages = new Set([1, total, current, current - 1, current + 1]);
  return [...pages]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
}

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;
  const capped = Math.min(totalPages, 500); // TMDB limita a 500 páginas
  const pages = buildPages(page, capped);

  return (
    <nav className="pagination" aria-label="Paginación">
      <button
        type="button"
        className="pagination__btn"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Página anterior"
      >
        ‹
      </button>

      {pages.map((p, i) => {
        const prev = pages[i - 1];
        const showGap = prev && p - prev > 1;
        return (
          <span key={p} className="pagination__group">
            {showGap && <span className="pagination__gap">…</span>}
            <button
              type="button"
              className={`pagination__btn ${
                p === page ? 'pagination__btn--active' : ''
              }`}
              onClick={() => onChange(p)}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </button>
          </span>
        );
      })}

      <button
        type="button"
        className="pagination__btn"
        onClick={() => onChange(page + 1)}
        disabled={page >= capped}
        aria-label="Página siguiente"
      >
        ›
      </button>
    </nav>
  );
}
