/**
 * Reusable abstract SVG waves, halftone dot matrices, cloud-node topologies,
 * and geometric decorations driven by centralized CSS color tokens.
 */

export function HalftoneWaveGraphic({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 600 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <defs>
        <pattern id="cg-halftone-dots" x="0" y="0" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.8" fill="var(--brand-400)" opacity="0.45" />
        </pattern>
        <linearGradient id="cg-wave-grad-1" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stopColor="var(--brand-500)" stopOpacity="0.65" />
          <stop offset="55%" stopColor="var(--brand-400)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--brand-200)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="cg-wave-grad-2" x1="0" y1="0.2" x2="1" y2="0.8">
          <stop offset="0%" stopColor="var(--brand-600)" stopOpacity="0.45" />
          <stop offset="70%" stopColor="var(--brand-300)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--brand-100)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Halftone dot cluster */}
      <ellipse cx="140" cy="175" rx="140" ry="110" fill="url(#cg-halftone-dots)" />

      {/* Flowing multi-strand cloud wave lines */}
      <path
        d="M-20 220 C 90 120, 210 290, 340 190 C 440 110, 520 180, 610 130"
        stroke="url(#cg-wave-grad-1)"
        strokeWidth="2.5"
      />
      <path
        d="M-20 235 C 100 135, 220 305, 350 205 C 450 125, 530 195, 610 145"
        stroke="url(#cg-wave-grad-1)"
        strokeWidth="2"
      />
      <path
        d="M-20 250 C 110 150, 230 320, 360 220 C 460 140, 540 210, 610 160"
        stroke="url(#cg-wave-grad-2)"
        strokeWidth="1.75"
      />
      <path
        d="M-20 205 C 85 105, 200 275, 330 175 C 430 95, 510 165, 610 115"
        stroke="url(#cg-wave-grad-2)"
        strokeWidth="1.5"
      />
      <path
        d="M-20 268 C 120 168, 240 335, 370 235 C 470 155, 550 225, 610 178"
        stroke="url(#cg-wave-grad-1)"
        strokeWidth="1.2"
      />
    </svg>
  );
}

export function DotGridPattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <pattern id="cg-dot-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.8" fill="var(--brand-300)" opacity="0.65" />
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#cg-dot-grid)" />
    </svg>
  );
}

export function CloudTopologyGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Orbital rings representing cloud connectivity */}
      <circle
        cx="160"
        cy="160"
        r="140"
        stroke="var(--brand-200)"
        strokeWidth="1.5"
        strokeDasharray="6 6"
      />
      <circle
        cx="160"
        cy="160"
        r="102"
        stroke="var(--brand-300)"
        strokeWidth="1.2"
      />
      <circle
        cx="160"
        cy="160"
        r="64"
        fill="var(--brand-50)"
        stroke="var(--brand-400)"
        strokeWidth="1.5"
      />

      {/* Network nodes */}
      <circle cx="160" cy="20" r="6" fill="var(--brand-500)" />
      <circle cx="292" cy="115" r="5" fill="var(--brand-400)" />
      <circle cx="260" cy="260" r="6" fill="var(--brand-600)" />
      <circle cx="48" cy="235" r="5" fill="var(--brand-400)" />
      <circle cx="32" cy="100" r="4" fill="var(--brand-300)" />

      {/* Center Cloud Emblem */}
      <path
        d="M179 175H142a15 15 0 1 1 14.4-19.3h3.8a9.6 9.6 0 1 1 0 19.3Z"
        stroke="var(--brand-600)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="var(--background)"
      />
    </svg>
  );
}

export function ProcessConnectorLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 60"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M 40 30 Q 170 4, 300 30 T 560 30 T 860 30"
        stroke="var(--brand-300)"
        strokeWidth="2"
        strokeDasharray="6 6"
      />
      <circle cx="300" cy="30" r="4" fill="var(--brand-500)" />
      <circle cx="560" cy="30" r="4" fill="var(--brand-500)" />
    </svg>
  );
}
