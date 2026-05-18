import { Form, Select } from 'antd'
import type { SelectProps } from 'antd'
import type { Rule } from 'antd/es/form'

export type SelectOption = { value: string | number; label: string }

export type FormSelectProps = Omit<SelectProps, 'options'> & {
  name: string
  label: string
  options: SelectOption[]
  required?: boolean
  rules?: Rule[]
}

export function FormSelect({
  name,
  label,
  options,
  required,
  rules,
  placeholder = 'Select',
  ...selectProps
}: FormSelectProps) {
  const composedRules: Rule[] = [
    ...(required
      ? [{ required: true, message: `${label} is required` } satisfies Rule]
      : []),
    ...(rules ?? []),
  ]

  return (
    <Form.Item
      name={name}
      label={label}
      required={required}
      rules={composedRules}
    >
      <Select
        placeholder={placeholder}
        options={options}
        {...selectProps}
      />
    </Form.Item>
  )
}
