import { Form, Input } from 'antd'
import type { TextAreaProps } from 'antd/es/input'
import type { Rule } from 'antd/es/form'

const { TextArea } = Input

export type FormTextAreaProps = TextAreaProps & {
  name: string
  label: string
  required?: boolean
  rules?: Rule[]
}

export function FormTextArea({
  name,
  label,
  required,
  rules,
  placeholder,
  rows = 4,
  ...textAreaProps
}: FormTextAreaProps) {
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
      <TextArea
        placeholder={placeholder}
        rows={rows}
        autoSize={{ minRows: rows, maxRows: 8 }}
        {...textAreaProps}
      />
    </Form.Item>
  )
}
