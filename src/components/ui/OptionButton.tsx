type OptionButtonProps = {
  label: string
  selected: boolean
  onClick: () => void
}

/**
 * Selectable pill used for product options (colors, sizes, etc.).
 * Renders a bordered button that shows a primary-colored ring when selected.
 */
export function OptionButton({ label, selected, onClick }: OptionButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={
        selected ? 'option-button option-button--selected' : 'option-button'
      }
    >
      {label}
    </button>
  )
}
