import type { CSSProperties, ReactNode } from 'react'

type CardPadding = 'none' | 'sm' | 'md' | 'lg'

const PADDING_MAP: Record<CardPadding, string> = {
  none: '0',
  sm: '12px',
  md: '16px',
  lg: '20px',
}

export type CardProps = {
  children: ReactNode
  /** Inner padding preset; default `md` */
  padding?: CardPadding
  /** Show a soft border (default true) */
  bordered?: boolean
  /** Show a subtle shadow that intensifies on hover */
  hoverable?: boolean
  /** Override background color. Defaults to the theme-aware card surface. */
  background?: string
  className?: string
  style?: CSSProperties
  onClick?: () => void
}

/**
 * Generic surface used across the app to render rounded, bordered content
 * blocks. Background and border colours come from CSS custom properties so
 * the card flips automatically in dark mode (see `:root` / `[data-theme=
 * "dark"]` definitions in `src/index.css`).
 */
export function Card({
  children,
  padding = 'md',
  bordered = true,
  hoverable = false,
  background,
  className,
  style,
  onClick,
}: CardProps) {
  const classes = [
    'app-card',
    hoverable ? 'app-card--hoverable' : '',
    onClick ? 'app-card--clickable' : '',
    bordered ? 'app-card--bordered' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={classes}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      style={{
        padding: PADDING_MAP[padding],
        ...(background ? { background } : null),
        ...style,
      }}
    >
      {children}
    </div>
  )
}
