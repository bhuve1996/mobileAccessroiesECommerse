export function BrandLogo({ slug, className = "w-7 h-7" }: { slug: string; className?: string }) {
  switch (slug) {
    case "apple":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-label="Apple">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.35z" />
        </svg>
      );
    case "samsung":
      return (
        <svg viewBox="0 0 88 28" fill="none" className={className} aria-label="Samsung">
          <ellipse cx="44" cy="14" rx="41" ry="12" transform="rotate(-7 44 14)" fill="#1428A0" />
          <text
            x="44"
            y="17.8"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="11.2"
            letterSpacing="1.1"
          >
            SAMSUNG
          </text>
        </svg>
      );
    case "oneplus":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={className} aria-label="OnePlus">
          <path d="M14.5 5H5.5A1.5 1.5 0 0 0 4 6.5v14A1.5 1.5 0 0 0 5.5 22h14a1.5 1.5 0 0 0 1.5-1.5v-8.5" stroke="#F50514" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M12.5 18V9.5l-2.6 1.8" stroke="#F50514" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 2.5v6M17.5 5.5h6" stroke="#F50514" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "xiaomi":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={className} aria-label="Xiaomi">
          <rect x="2" y="2" width="22" height="22" rx="6.5" fill="#FF6900" />
          <path
            d="M7 17.5v-7A1.5 1.5 0 0 1 8.5 9H12a1.5 1.5 0 0 1 1.5 1.5v7M10.25 12v5.5M18 9v8.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "vivo-iqoo":
      return (
        <svg viewBox="0 0 72 28" fill="none" className={className} aria-label="Vivo">
          <text
            x="36"
            y="20.5"
            textAnchor="middle"
            fill="#415FFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="22"
            letterSpacing="-0.8"
          >
            vivo
          </text>
        </svg>
      );
    case "realme":
      return (
        <svg viewBox="0 0 82 26" fill="none" className={className} aria-label="Realme">
          <rect x="1" y="2" width="80" height="22" rx="4" fill="#FFC915" />
          <text
            x="41"
            y="17.2"
            textAnchor="middle"
            fill="#0A0A0A"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="13.5"
            letterSpacing="-0.3"
          >
            realme
          </text>
        </svg>
      );
    case "nothing":
      return (
        <svg viewBox="0 0 26 26" fill="none" className={className} aria-label="Nothing">
          <rect x="2" y="2" width="22" height="22" rx="5.5" fill="#111111" stroke="#3F3F46" strokeWidth="1.2" />
          <circle cx="8.5" cy="17" r="1.4" fill="#FFFFFF" />
          <circle cx="8.5" cy="13" r="1.4" fill="#FFFFFF" />
          <circle cx="8.5" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="11.5" cy="11.5" r="1.4" fill="#FFFFFF" />
          <circle cx="14.5" cy="14.5" r="1.4" fill="#FFFFFF" />
          <circle cx="17.5" cy="17" r="1.4" fill="#FFFFFF" />
          <circle cx="17.5" cy="13" r="1.4" fill="#FFFFFF" />
          <circle cx="17.5" cy="9" r="1.5" fill="#D71921" />
        </svg>
      );
    case "pixel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Google Pixel">
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="6" y="2" width="12" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}
