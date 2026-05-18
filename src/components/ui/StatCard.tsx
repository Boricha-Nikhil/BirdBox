import { Flex, Typography } from 'antd'
import type { ReactNode } from 'react'
import { Card } from './Card'

type Tone = 'primary' | 'success' | 'warning' | 'info'

const TONE: Record<Tone, { bg: string; color: string }> = {
  primary: { bg: '#EFE5FF', color: '#8B5CF6' },
  success: { bg: '#dcfce7', color: '#16a34a' },
  warning: { bg: '#fef3c7', color: '#d97706' },
  info: { bg: '#dbeafe', color: '#2563eb' },
}

type StatCardProps = {
  icon: ReactNode
  label: string
  value: string | number
  /** Optional secondary line (e.g. "12 active") */
  meta?: string
  tone?: Tone
}

export function StatCard({
  icon,
  label,
  value,
  meta,
  tone = 'primary',
}: StatCardProps) {
  const t = TONE[tone]
  return (
    <Card padding="md" className="stat-card">
      <Flex align="center" gap={14}>
        <div
          className="stat-card__icon"
          style={{ background: t.bg, color: t.color }}
        >
          {icon}
        </div>
        <Flex vertical gap={2} style={{ minWidth: 0 }}>
          <Typography.Text type="secondary" style={{ fontSize: 12 }}>
            {label}
          </Typography.Text>
          <Typography.Title
            level={4}
            style={{ margin: 0, fontWeight: 600, lineHeight: 1.1 }}
          >
            {value}
          </Typography.Title>
          {meta && (
            <Typography.Text type="secondary" style={{ fontSize: 11 }}>
              {meta}
            </Typography.Text>
          )}
        </Flex>
      </Flex>
    </Card>
  )
}
