interface SwissJourneyLogoProps {
  readonly size?: number;
  readonly className?: string;
}

/** Bespoke wordmark glyph — a rounded peak inside a solid disc, not a Lucide icon. */
export function SwissJourneyLogo({ size = 40, className }: SwissJourneyLogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Swiss Journey"
    >
      <defs>
        <linearGradient id="journey-logo-blue" x1="5" y1="4" x2="35" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0ba7e8" />
          <stop offset="1" stopColor="#376fe0" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="20" fill="url(#journey-logo-blue)" />
      <path
        d="M7 28 14.5 19.5 19.2 24 24.5 15.5 33 28z"
        fill="white"
        opacity="0.97"
      />
      <path d="M14.5 19.5 17.1 22 19.2 24l-2.8 1.4L13.3 23zM24.5 15.5l3.1 5.3-2.3-1-2.1 1.7z" fill="#bce8fb" />
      <path d="M7 28c5.2-1.2 9.3-.7 13 0 4.8.9 8.5 1 13 0-4 2-8.3 3-13 3S10.7 30 7 28Z" fill="#d9f2fb" opacity=".78" />
    </svg>
  );
}
