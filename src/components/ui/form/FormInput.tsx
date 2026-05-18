import { Form, Input } from 'antd'
import type { InputProps, InputRef } from 'antd'
import type { Rule } from 'antd/es/form'
import type { Ref } from 'react'

export type FormInputProps = Omit<InputProps, 'ref'> & {
  name: string
  label: string
  required?: boolean
  rules?: Rule[]
  inputRef?: Ref<InputRef>
}

/**
 * Labelled text input bound to the surrounding antd `Form`. Adds a red
 * asterisk to the label when `required` and composes any custom `rules`.
 */
export function FormInput({
  name,
  label,
  required,
  rules,
  inputRef,
  placeholder,
  ...inputProps
}: FormInputProps) {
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
      <Input ref={inputRef} placeholder={placeholder} {...inputProps} />
    </Form.Item>
  )
}
