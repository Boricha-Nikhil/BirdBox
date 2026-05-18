import { CheckCircleFilled } from '@ant-design/icons'
import { Modal, Typography } from 'antd'
import { useEffect } from 'react'

type SuccessConfirmModalProps = {
  open: boolean
  title: string
  description?: string
  onClose: () => void
  /** Auto-dismiss after this many ms. Set to 0 to disable. Default 1800. */
  autoCloseMs?: number
}

/**
 * Minimal centered success dialog with a green check icon, used to confirm
 * the result of a successful action (e.g. "Product added Successfully").
 */
export function SuccessConfirmModal({
  open,
  title,
  description,
  onClose,
  autoCloseMs = 1800,
}: SuccessConfirmModalProps) {
  useEffect(() => {
    if (!open || autoCloseMs <= 0) return
    const id = window.setTimeout(onClose, autoCloseMs)
    return () => window.clearTimeout(id)
  }, [open, autoCloseMs, onClose])

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      closable={false}
      mask={{ closable: true }}
      centered
      width={360}
      className="success-confirm-modal"
    >
      <div className="success-confirm-modal__body">
        <CheckCircleFilled className="success-confirm-modal__icon" />
        <Typography.Title level={4} style={{ margin: 0, fontWeight: 600 }}>
          {title}
        </Typography.Title>
        {description && (
          <Typography.Text type="secondary" style={{ fontSize: 13 }}>
            {description}
          </Typography.Text>
        )}
      </div>
    </Modal>
  )
}
