export function GanapathyMark({ size = 16, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Sri Ganapathy"
    >
      <circle cx="12" cy="4.2" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10.5" r="4.6" />
      <circle cx="5.8" cy="9.6" r="2.6" />
      <circle cx="18.2" cy="9.6" r="2.6" />
      <path d="M10.8 14.5c0 2.6-1.7 3.2-1.7 5 0 1.2 1.6 1.2 1.6 0" />
    </svg>
  );
}
