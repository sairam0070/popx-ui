export default function BottomNav({ page, total, onBack, onNext, onHome }) {
  return (
    <div className="bottom-nav">
      <button className="icon-btn" onClick={onBack} disabled={page === 0}>
        ‹
      </button>

      <button className="icon-btn" onClick={onHome}>
        ⌂
      </button>

      <span className="page-text">
        {page + 1} of {total}
      </span>

      <button
        className="icon-btn"
        onClick={onNext}
        disabled={page === total - 1}
      >
        ›
      </button>
    </div>
  );
}
