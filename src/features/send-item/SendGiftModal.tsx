import { ArrowLeftOutlined } from '@ant-design/icons'
import {
  Button,
  Col,
  Flex,
  Form,
  Modal,
  Row,
  Switch,
  Typography,
  theme,
} from 'antd'
import { Card } from '../../components/ui/Card'
import { SafeImage } from '../../components/ui/SafeImage'
import { FormInput } from '../../components/ui/form/FormInput'
import { FormSelect } from '../../components/ui/form/FormSelect'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { placeOrder } from '../../store/orders/ordersSlice'
import {
  backToDetails,
  closeSendGift,
  confirmSendGift,
  selectSendGiftDraft,
  selectSendGiftProduct,
} from '../../store/send-item/sendItemSlice'

const COUNTRY_OPTIONS = [
  { value: 'US', label: 'United States' },
  { value: 'CA', label: 'Canada' },
  { value: 'GB', label: 'United Kingdom' },
  { value: 'IN', label: 'India' },
  { value: 'AU', label: 'Australia' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
]

type SendGiftFormValues = {
  sendAsGift: boolean
  recipientEmail?: string
  recipientName?: string
  recipientCompany?: string
  addressLine1: string
  addressLine2?: string
  country: string
  zipCode: string
  city: string
  state: string
}

export function SendGiftModal() {
  const dispatch = useAppDispatch()
  const product = useAppSelector(selectSendGiftProduct)
  const draft = useAppSelector(selectSendGiftDraft)
  const { token } = theme.useToken()
  const [form] = Form.useForm<SendGiftFormValues>()
  /** Watch the toggle so recipient fields update their required state live. */
  const sendAsGift = Form.useWatch('sendAsGift', form) ?? false

  /** X / mask click → exit the whole flow. */
  const handleClose = () => {
    form.resetFields()
    dispatch(closeSendGift())
  }

  /** Back → return to the previous Item Details modal. */
  const handleBack = () => {
    form.resetFields()
    dispatch(backToDetails())
  }

  const handleSubmit = async () => {
    const values = await form.validateFields()
    if (!product || !draft) return

    dispatch(
      placeOrder({
        productId: product.id,
        productName: product.name,
        productPrice: product.price,
        productImage: product.images[0],
        color: draft.color,
        size: draft.size,
        sendAsGift: values.sendAsGift,
        recipient: values.sendAsGift
          ? {
              email: values.recipientEmail ?? '',
              name: values.recipientName ?? '',
              company: values.recipientCompany ?? '',
            }
          : undefined,
        address: {
          line1: values.addressLine1,
          line2: values.addressLine2,
          country: values.country,
          zipCode: values.zipCode,
          city: values.city,
          state: values.state,
        },
      }),
    )

    form.resetFields()
    dispatch(confirmSendGift())
  }

  return (
    <Modal
      open={product !== null}
      onCancel={handleClose}
      width={1080}
      centered
      destroyOnHidden
      title={
        <Flex vertical gap={2}>
          <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
            Send Item
          </Typography.Title>
          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
            Confirm shipping details to place your order. Toggle “Send as a
            gift” to add a recipient.
          </Typography.Text>
        </Flex>
      }
      className="send-gift-modal"
      footer={
        <Flex justify="flex-end" gap={10}>
          <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>
            Back
          </Button>
          <Button type="primary" onClick={() => form.submit()}>
            Confirm Order
          </Button>
        </Flex>
      }
    >
      {product && draft && (
        <Row gutter={20}>
          {/* ── Left: selected item summary ── */}
          <Col xs={24} md={8}>
            <Card padding="md" className="send-gift-modal__item">
              <Typography.Title
                level={5}
                style={{ marginTop: 0, fontWeight: 600 }}
              >
                Selected Item
              </Typography.Title>
              <div className="send-gift-modal__media">
                <SafeImage
                  src={product.images[0]}
                  alt={product.name}
                  className="send-gift-modal__image"
                />
              </div>
              <Flex vertical gap={2} style={{ marginTop: 10 }}>
                <Typography.Text strong style={{ fontSize: 14 }}>
                  {product.name}
                </Typography.Text>
                <Typography.Text
                  style={{ color: token.colorSuccess, fontWeight: 600 }}
                >
                  {`$${product.price}`}
                </Typography.Text>
                <Flex gap={12} style={{ marginTop: 6 }}>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {`Color: ${draft.color || '—'}`}
                  </Typography.Text>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    {`Size: ${draft.size || '—'}`}
                  </Typography.Text>
                </Flex>
              </Flex>
            </Card>
          </Col>

          {/* ── Right: gift toggle + recipient + address forms ── */}
          <Col xs={24} md={16}>
            <Form<SendGiftFormValues>
              form={form}
              layout="vertical"
              requiredMark
              initialValues={{ sendAsGift: false }}
              onFinish={handleSubmit}
            >
              <Card padding="md" className="send-gift-modal__form-card">
                <Form.Item
                  name="sendAsGift"
                  valuePropName="checked"
                  style={{ marginBottom: 0 }}
                >
                  <SendAsGiftToggle />
                </Form.Item>
              </Card>

              {sendAsGift && (
                <Card
                  padding="md"
                  className="send-gift-modal__form-card"
                  style={{ marginTop: 16 }}
                >
                  <Typography.Title
                    level={5}
                    style={{ marginTop: 0, fontWeight: 600 }}
                  >
                    Recipient Details
                  </Typography.Title>
                  <FormInput
                    name="recipientEmail"
                    label="Recipient Email"
                    required
                    type="email"
                    placeholder="Enter Email"
                  />
                  <FormInput
                    name="recipientName"
                    label="Recipient Name"
                    required
                    placeholder="Enter Name"
                  />
                  <FormInput
                    name="recipientCompany"
                    label="Recipient Company"
                    required
                    placeholder="Enter Name"
                  />
                </Card>
              )}

              <Card
                padding="md"
                className="send-gift-modal__form-card"
                style={{ marginTop: 16 }}
              >
                <Typography.Title
                  level={5}
                  style={{ marginTop: 0, fontWeight: 600 }}
                >
                  Address Details
                </Typography.Title>
                <Row gutter={12}>
                  <Col span={12}>
                    <FormInput
                      name="addressLine1"
                      label="Address Line 1"
                      required
                      placeholder="Enter Address"
                    />
                  </Col>
                  <Col span={12}>
                    <FormInput
                      name="addressLine2"
                      label="Address Line 2"
                      placeholder="Enter Address"
                    />
                  </Col>
                  <Col span={12}>
                    <FormSelect
                      name="country"
                      label="Country"
                      required
                      options={COUNTRY_OPTIONS}
                      placeholder="Country Name"
                      showSearch
                      optionFilterProp="label"
                    />
                  </Col>
                  <Col span={12}>
                    <FormInput
                      name="zipCode"
                      label="Zip Code"
                      required
                      placeholder="Enter Code"
                    />
                  </Col>
                  <Col span={12}>
                    <FormInput
                      name="city"
                      label="City"
                      required
                      placeholder="City Name"
                    />
                  </Col>
                  <Col span={12}>
                    <FormInput
                      name="state"
                      label="State"
                      required
                      placeholder="State Name"
                    />
                  </Col>
                </Row>
              </Card>
            </Form>
          </Col>
        </Row>
      )}
    </Modal>
  )
}

/**
 * Renders a labelled switch that integrates with antd Form via the `checked`
 * / `onChange` interface (no need to manually wire the controlled value).
 */
function SendAsGiftToggle(props: {
  checked?: boolean
  onChange?: (value: boolean) => void
}) {
  return (
    <Flex justify="space-between" align="center">
      <Flex vertical gap={2}>
        <Typography.Text strong style={{ fontSize: 14 }}>
          Send as a gift
        </Typography.Text>
        <Typography.Text type="secondary" style={{ fontSize: 12 }}>
          Add recipient details so we can ship it on your behalf.
        </Typography.Text>
      </Flex>
      <Switch
        checked={props.checked}
        onChange={(v) => props.onChange?.(v)}
      />
    </Flex>
  )
}
