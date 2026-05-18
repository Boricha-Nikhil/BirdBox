import { useState, type CSSProperties, type ImgHTMLAttributes } from 'react'

/** Inline SVG placeholder used when an image fails to load or is missing. */
export const FALLBACK_IMAGE =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#f3f4f6"/>
          <stop offset="100%" stop-color="#e5e7eb"/>
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill="url(#bg)"/>
      <g transform="translate(60 60)" fill="none" stroke="#9ca3af" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <rect x="0" y="0" width="80" height="80" rx="6"/>
        <circle cx="22" cy="22" r="7"/>
        <path d="M0 60 L24 38 L46 56 L62 44 L80 60 L80 80 L0 80 Z"/>
      </g>
      <text x="100" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#9ca3af">Image unavailable</text>
    </svg>`,
  )

type SafeImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'onError'> & {
  src?: string
  /** Override the default placeholder for this image. */
  fallback?: string
  /** Style applied while showing the fallback (e.g. dim it). */
  fallbackStyle?: CSSProperties
}

/**
 * `<img>` that falls back to a placeholder SVG if the source fails to load.
 * Resets when `src` changes so a working URL can recover after a failure.
 */
export function SafeImage({
  src,
  fallback = FALLBACK_IMAGE,
  fallbackStyle,
  alt = '',
  style,
  ...rest
}: SafeImageProps) {
  // Track which `src` failed so a new `src` automatically retries (no effect needed).
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = !src || failedSrc === src
  const finalSrc = failed ? fallback : src

  return (
    <img
      {...rest}
      src={finalSrc}
      alt={alt}
      onError={() => {
        if (src) setFailedSrc(src)
      }}
      style={{ ...style, ...(failed ? fallbackStyle : undefined) }}
    />
  )
}
