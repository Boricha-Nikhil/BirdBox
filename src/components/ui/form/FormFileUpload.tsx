import { ShoppingOutlined } from '@ant-design/icons'
import { Form, Typography, Upload } from 'antd'
import type { UploadProps } from 'antd'
import type { Rule } from 'antd/es/form'

const { Dragger } = Upload

export type FormFileUploadProps = {
  name: string
  label: string
  required?: boolean
  rules?: Rule[]
  /** Description text shown below the primary CTA, e.g. dimension hints. */
  hint?: string
  /** Allow multiple file selection. Defaults to true. */
  multiple?: boolean
  accept?: string
}

/**
 * Drag-and-drop image upload zone integrated with antd `Form`. Stores the
 * file list under `name` so callers can read it from `Form` values.
 */
export function FormFileUpload({
  name,
  label,
  required,
  rules,
  hint,
  multiple = true,
  accept = 'image/*',
}: FormFileUploadProps) {
  const composedRules: Rule[] = [
    ...(required
      ? [
          {
            required: true,
            message: `${label} is required`,
            validator: (_, value) =>
              Array.isArray(value) && value.length > 0
                ? Promise.resolve()
                : Promise.reject(new Error(`${label} is required`)),
          } satisfies Rule,
        ]
      : []),
    ...(rules ?? []),
  ]

  // Map between Upload's onChange payload and the form value (a file list).
  const normalize: UploadProps['beforeUpload'] = () => false // prevent auto-upload

  return (
    <Form.Item
      name={name}
      label={label}
      required={required}
      valuePropName="fileList"
      getValueFromEvent={(e) => (Array.isArray(e) ? e : e?.fileList)}
      rules={composedRules}
    >
      <Dragger
        multiple={multiple}
        accept={accept}
        beforeUpload={normalize}
        showUploadList={{ showPreviewIcon: false }}
        className="form-file-upload"
      >
        <div className="form-file-upload__icon" aria-hidden>
          <ShoppingOutlined />
        </div>
        <Typography.Text style={{ display: 'block' }}>
          Drop your Images, or{' '}
          <Typography.Link style={{ fontWeight: 500 }}>
            Click to Browse
          </Typography.Link>
        </Typography.Text>
        {hint && (
          <Typography.Text
            type="secondary"
            style={{ fontSize: 12, display: 'block', marginTop: 4 }}
          >
            {hint}
          </Typography.Text>
        )}
      </Dragger>
    </Form.Item>
  )
}
