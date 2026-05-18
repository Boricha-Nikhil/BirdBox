import { Flex, Typography } from 'antd'
import { OptionButton } from './OptionButton'

type OptionGroupProps = {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}

export function OptionGroup({
  label,
  options,
  value,
  onChange,
}: OptionGroupProps) {
  return (
    <Flex vertical gap={8}>
      <Typography.Text strong style={{ fontSize: 13 }}>
        {label}
      </Typography.Text>
      <div className="option-group">
        {options.map((opt) => (
          <OptionButton
            key={opt}
            label={opt}
            selected={value === opt}
            onClick={() => onChange(opt)}
          />
        ))}
      </div>
    </Flex>
  )
}
