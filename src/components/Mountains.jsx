/** Layered night-time mountain silhouettes used at section edges. */
export default function Mountains({ id = "m", className = "" }) {
  return (
    <svg
      className={`mountains ${className}`}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16204a" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#080c1c" />
        </linearGradient>
        <linearGradient id={`${id}-near`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1330" />
          <stop offset="100%" stopColor="#04060f" />
        </linearGradient>
      </defs>

      <path
        d="M0 250 150 148l96 62 116-104 118 96 130-132 112 108 128-88 120 96 116-74 154 104v104H0Z"
        fill={`url(#${id}-far)`}
      />
      <path
        d="M0 292 120 224l110 48 132-96 108 84 120-64 128 72 140-92 120 78 152-54 190 88v32H0Z"
        fill={`url(#${id}-near)`}
      />
    </svg>
  );
}
