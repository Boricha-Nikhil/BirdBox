import { ArrowLeftOutlined, ShopOutlined } from '@ant-design/icons'
import { Button, Flex, Modal, Typography, theme } from 'antd'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import { OptionGroup } from '../../components/ui/OptionGroup'
import { SafeImage } from '../../components/ui/SafeImage'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  closeDetails,
  openSendGift,
  selectDetailsProduct,
} from '../../store/send-item/sendItemSlice'

export function ItemDetailsModal() {
  const dispatch = useAppDispatch()
  const product = useAppSelector(selectDetailsProduct)
  const { token } = theme.useToken()

  // Per-product selection state hoisted so the modal footer can access it.
  // Reset values during render when the open product changes — the React-
  // recommended derived-state pattern (no effects, no cascading renders).
  const [trackedId, setTrackedId] = useState<string | null>(null)
  const [activeImage, setActiveImage] = useState(0)
  const [color, setColor] = useState('')
  const [size, setSize] = useState('')

  if (product && trackedId !== product.id) {
    setTrackedId(product.id)
    setActiveImage(0)
    setColor(product.colors[product.colors.length - 1] ?? '')
    setSize(product.sizes[1] ?? product.sizes[0] ?? '')
  }

  const handleClose = () => dispatch(closeDetails())

  const handleSendItem = () => {
    if (product)
      dispatch(openSendGift({ productId: product.id, color, size }))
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
            Item Details
          </Typography.Title>
          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
            Review product information, pricing, and specifications and other
            details below.
          </Typography.Text>
        </Flex>
      }
      className="item-details-modal"
      footer={
        <Flex justify="flex-end" gap={10}>
          <Button icon={<ArrowLeftOutlined />} onClick={handleClose}>
            Back
          </Button>
          <Button type="primary" onClick={handleSendItem}>
            Send Item
          </Button>
        </Flex>
      }
    >
      {product && (
        <div className="item-details-modal__body">
          {/* ── Left column ── */}
          <div className="item-details-modal__left">
            <div className="item-details-modal__main-img">
              {product.images.length > 1 && (
                <div className="item-details-modal__progress">
                  {product.images.map((_, idx) => (
                    <span
                      key={idx}
                      className={
                        idx === activeImage
                          ? 'item-details-modal__progress-bar item-details-modal__progress-bar--active'
                          : 'item-details-modal__progress-bar'
                      }
                    />
                  ))}
                </div>
              )}
              <SafeImage
                src={product.images[activeImage]}
                alt={product.name}
                className="item-details-modal__image"
              />
            </div>

            <div className="item-details-modal__thumbs">
              {product.images.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={
                    idx === activeImage
                      ? 'item-details-modal__thumb item-details-modal__thumb--active'
                      : 'item-details-modal__thumb'
                  }
                  aria-label={`View image ${idx + 1}`}
                >
                  <SafeImage src={src} alt="" />
                </button>
              ))}
            </div>

            <Card padding="sm" className="item-details-modal__vendor">
              <Flex align="center" gap={12}>
                <div className="item-details-modal__vendor-icon">
                  <ShopOutlined />
                </div>
                <Flex vertical gap={2}>
                  <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                    Vendor Name
                  </Typography.Text>
                  <Typography.Text strong style={{ fontSize: 14 }}>
                    {product.vendor}
                  </Typography.Text>
                </Flex>
              </Flex>
            </Card>
          </div>

          {/* ── Right column ── */}
          <div className="item-details-modal__right">
            <Flex vertical gap={6}>
              <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
                {product.name}
              </Typography.Title>
              <Typography.Text
                style={{ color: token.colorSuccess, fontWeight: 600 }}
              >
                {`$${product.price}`}
              </Typography.Text>
            </Flex>

            <Flex vertical gap={6} style={{ marginTop: 16 }}>
              <Typography.Text strong style={{ fontSize: 14 }}>
                Description
              </Typography.Text>
              <Typography.Paragraph
                style={{
                  color: token.colorTextSecondary,
                  fontSize: 13,
                  margin: 0,
                  lineHeight: 1.6,
                }}
              >
                {product.description}
              </Typography.Paragraph>
            </Flex>

            <Card padding="md" style={{ marginTop: 18 }}>
              <Typography.Title level={5} style={{ margin: 0, fontWeight: 600 }}>
                Product Options Available
              </Typography.Title>
              <Flex vertical gap={14} style={{ marginTop: 14 }}>
                <OptionGroup
                  label="Select Colors"
                  options={product.colors}
                  value={color}
                  onChange={setColor}
                />
                <OptionGroup
                  label="Select Size"
                  options={product.sizes}
                  value={size}
                  onChange={setSize}
                />
              </Flex>
            </Card>
          </div>
        </div>
      )}
    </Modal>
  )
}
