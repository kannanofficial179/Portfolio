export default function Loader({ done }) {
  return (
    <div className={`loader${done ? ' done' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 200 80" className="loader-route">
        <path d="M10 62 H58 V24 H118 V52 H190" />
        <circle cx="10" cy="62" r="5" /><circle cx="190" cy="52" r="5" />
      </svg>
      <span>Kannan C</span>
    </div>
  );
}
