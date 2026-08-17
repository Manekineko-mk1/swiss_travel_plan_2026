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
      <circle cx="20" cy="20" r="20" fill="var(--flight-blue)" />
      <path
        d="M8 27.5 16 15l4.4 6.2L23.5 17 32 27.5z"
        fill="white"
        opacity="0.95"
      />
      <path d="M16 15 20.4 21.2 18.6 23.6 13 27.5H8z" fill="white" opacity="0.65" />
      <circle cx="27" cy="12.5" r="2.4" fill="white" />
    </svg>
  );
}
