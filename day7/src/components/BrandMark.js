export default function BrandMark({ className = 'w-6 h-6', stroke = 'currentColor' }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="14" cy="14" r="11.5" stroke={stroke} strokeWidth="1.5" />
      <path
        d="M14 5.5L16.8 11.2L22.5 14L16.8 16.8L14 22.5L11.2 16.8L5.5 14L11.2 11.2L14 5.5Z"
        stroke={stroke}
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="1.75" fill={stroke} />
    </svg>
  );
}
