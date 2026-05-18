import { Typography } from 'antd'
import { useState } from 'react'
import { Checkbox } from '../../components/ui/Checkbox'

export type CheckboxListOption = {
  value: string
  label: string
  count?: number
}

type CheckboxListProps = {
  options: CheckboxListOption[]
  selected: string[]
  onToggle: (value: string) => void
  /** When set, only the first N options are shown; rest are revealed via "+N More" */
  visibleCount?: number
}

export function CheckboxList({
  options,
  selected,
  onToggle,
  visibleCount,
}: CheckboxListProps) {
  const [expanded, setExpanded] = useState(false)
  const limit = visibleCount && !expanded ? visibleCount : options.length
  const visible = options.slice(0, limit)
  const hiddenCount = options.length - visible.length

  return (
    <ul className="checkbox-list">
      {visible.map((opt) => {
        const isChecked = selected.includes(opt.value)
        return (
          <li
            key={opt.value}
            className="checkbox-list__row"
            onClick={() => onToggle(opt.value)}
          >
            <div className="checkbox-list__checkbox">
              <Checkbox
                checked={isChecked}
                onChange={() => onToggle(opt.value)}
                ariaLabel={opt.label}
              />
              <span className="checkbox-list__label">{opt.label}</span>
            </div>
            {typeof opt.count === 'number' && (
              <span
                className={
                  isChecked
                    ? 'checkbox-list__count checkbox-list__count--active'
                    : 'checkbox-list__count'
                }
              >
                {opt.count}
              </span>
            )}
          </li>
        )
      })}
      {hiddenCount > 0 && (
        <li>
          <Typography.Link
            onClick={() => setExpanded(true)}
            style={{ fontSize: 13 }}
          >
            +{hiddenCount} More
          </Typography.Link>
        </li>
      )}
      {expanded && visibleCount && options.length > visibleCount && (
        <li>
          <Typography.Link
            onClick={() => setExpanded(false)}
            style={{ fontSize: 13 }}
          >
            Show less
          </Typography.Link>
        </li>
      )}
    </ul>
  )
}
