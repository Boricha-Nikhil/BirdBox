import type { CSSProperties } from 'react'
import { SafeImage } from './SafeImage'

/** Brand-tinted placeholder used when no product image URL is supplied. */
const PRODUCT_PLACEHOLDER =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><rect width="48" height="48" rx="6" fill="#e8dff5"/><rect x="8" y="12" width="32" height="24" rx="4" fill="#c4b5fd"/><circle cx="18" cy="22" r="4" fill="#a78bfa"/><path d="M8 30l10-6 8 6 6-3 8 5v4a4 4 0 01-4 4H12a4 4 0 01-4-4z" fill="#8B5CF6" opacity=".5"/></svg>`,
  )

type ProductThumbnailProps = {
  src?: string
  alt?: string
  size?: number
  style?: CSSProperties
}

export function ProductThumbnail({
  src,
  alt = '',
  size = 48,
  style,
}: ProductThumbnailProps) {
  return (
    <SafeImage
      src={src ?? PRODUCT_PLACEHOLDER}
      fallback={PRODUCT_PLACEHOLDER}
      width={size}
      height={size}
      alt={alt}
      loading="lazy"
      style={{ borderRadius: 6, flexShrink: 0, ...style }}
    />
  )
}
