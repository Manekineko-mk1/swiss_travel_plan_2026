interface GlyphProps {
  readonly className?: string;
  readonly size?: number;
}

/** Solid teardrop map pin (filled, not Lucide's stroked outline — the mock wants a solid badge). */
export function PinGlyph({ className, size = 22 }: GlyphProps) {
  return (
    <svg
      viewBox="0 0 24 32"
      width={size}
      height={(size * 32) / 24}
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M12 0C5.373 0 0 5.373 0 12c0 9 12 20 12 20s12-11 12-20C24 5.373 18.627 0 12 0z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="4.5" fill="white" />
    </svg>
  );
}

/** Filled rail/station node — a simple ringed dot, smaller and quieter than a flight pin. */
export function StationGlyph({ className, size = 16 }: GlyphProps) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} className={className} aria-hidden="true" focusable="false">
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <circle cx="8" cy="8" r="3" fill="white" />
    </svg>
  );
}
