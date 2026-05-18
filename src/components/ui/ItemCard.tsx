import { SendOutlined } from '@ant-design/icons'
import { Button, Flex, Typography, theme } from 'antd'
import { useState } from 'react'
import { Card } from './Card'
import { SafeImage } from './SafeImage'

type ItemCardProps = {
  name: string
  price: number
  /** Label for the small grey caption above the value (e.g. "Vendor", "Category") */
  metaLabel?: string
  /** Bold value shown below `metaLabel` */
  metaValue: string
  images: string[]
  onSend?: () => void
}

export function ItemCard({
  name,
  price,
  metaLabel = 'Vendor',
  metaValue,
  images,
  onSend,
}: ItemCardProps) {
  const { token } = theme.useToken()
  const [activeIndex, setActiveIndex] = useState(0)
  const safeImages = images.length > 0 ? images : ['']

  return (
    <Card padding="none" className="item-card">
      <div className="item-card__media">
        <SafeImage
          src={safeImages[activeIndex]}
          alt={name}
          className="item-card__image"
        />
        {safeImages.length > 1 && (
          <div className="item-card__dots" role="tablist">
            {safeImages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Show image ${idx + 1}`}
                aria-selected={idx === activeIndex}
                className={
                  idx === activeIndex
                    ? 'item-card__dot item-card__dot--active'
                    : 'item-card__dot'
                }
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="item-card__body">
        <Flex vertical gap={4}>
          <Typography.Text strong style={{ fontSize: 14 }}>
            {name}
          </Typography.Text>
          <Typography.Text style={{ color: token.colorSuccess, fontWeight: 600 }}>
            {`$${price}`}
          </Typography.Text>
        </Flex>

        {/* Default ⇄ Hover swap area (same position, crossfade) */}
        <div className="item-card__swap">
          <div className="item-card__swap-default">
            <Flex vertical gap={2}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                {metaLabel}
              </Typography.Text>
              <Typography.Text strong style={{ fontSize: 13 }}>
                {metaValue}
              </Typography.Text>
            </Flex>
          </div>

          {onSend && (
            <div className="item-card__swap-hover">
              <Button
                block
                icon={<SendOutlined />}
                onMouseDown={(e) => e.preventDefault()}
                onClick={(e) => {
                  e.currentTarget.blur()
                  onSend()
                }}
              >
                Send Item
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
