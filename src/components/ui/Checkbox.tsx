import type { ChangeEvent, KeyboardEvent, MouseEvent } from 'react'

type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  ariaLabel?: string
}

/**
 * Lightweight checkbox built from scratch so its rendering is fully
 * deterministic — no dependency on antd's internal Checkbox markup.
 *
 * Renders a 18px rounded square that fills purple with a white tick SVG
 * when `checked`. Keyboard accessible (`role="checkbox"`, Space toggles).
 */
export function Checkbox({
  checked,
  onChange,
  disabled,
  ariaLabel,
}: CheckboxProps) {
  // Stop propagation so wrapper rows that also toggle on click (e.g.
  // `CheckboxList`) don't double-fire and cancel out the toggle.
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    if (!disabled) onChange(!checked)
  }

  const handleKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      e.stopPropagation()
      onChange(!checked)
    }
  }

  const classes = [
    'app-checkbox',
    checked ? 'app-checkbox--checked' : '',
    disabled ? 'app-checkbox--disabled' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      onClick={handleClick}
      onKeyDown={handleKey}
      className={classes}
    >
      {checked && (
        <svg
          className="app-checkbox__tick"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden
        >
          <path
            d="M3.5 8.5L6.5 11.5L12.5 5"
            stroke="white"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}

/**
 * Adapter for cases where the consumer expects a `change` event with
 * a `target.checked` boolean (e.g. inside an antd Form.Item that hands
 * us `onChange`).
 */
export function CheckboxInput(props: {
  checked?: boolean
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void
  disabled?: boolean
  ariaLabel?: string
}) {
  return (
    <Checkbox
      checked={!!props.checked}
      disabled={props.disabled}
      ariaLabel={props.ariaLabel}
      onChange={(nextChecked) => {
        const fakeEvent = {
          target: { checked: nextChecked },
        } as ChangeEvent<HTMLInputElement>
        props.onChange?.(fakeEvent)
      }}
    />
  )
}
