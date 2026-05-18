import {
  BellOutlined,
  DashboardOutlined,
  LeftOutlined,
  LogoutOutlined,
  MenuOutlined,
  RightOutlined,
  SendOutlined,
  ShoppingOutlined,
  TeamOutlined,
  UnorderedListOutlined,
} from '@ant-design/icons'
import {
  Avatar,
  Button,
  Drawer,
  Flex,
  Layout,
  Menu,
  Select,
  Switch,
  Typography,
  theme,
} from 'antd'
import type { MenuProps } from 'antd'
import { useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import protocolIcon from '../assets/protocol-icon.svg'
import { BREAKPOINTS, useMediaQuery } from '../hooks/useMediaQuery'
import { useThemeMode } from '../providers/ThemeModeContext'
import { logout, selectAuthUser, selectIsAdmin } from '../store/auth/authSlice'
import { useAppDispatch, useAppSelector } from '../store/hooks'

const { Sider, Content, Footer } = Layout

type DashboardLayoutProps = {
  children: ReactNode
}

const ROUTE_BY_KEY: Record<string, string> = {
  dashboard: '/dashboard',
  'product-list': '/products',
  'order-list': '/orders',
  'send-item': '/send-item',
  vendors: '/vendors',
  notifications: '/notifications',
}

const KEY_BY_PATH: Record<string, string> = {
  '/products': 'product-list',
  '/orders': 'order-list',
  '/send-item': 'send-item',
  '/dashboard': 'dashboard',
  '/vendors': 'vendors',
  '/notifications': 'notifications',
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { token } = theme.useToken()
  const { isDark, setIsDark } = useThemeMode()
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const user = useAppSelector(selectAuthUser)
  const isAdmin = useAppSelector(selectIsAdmin)
  const isMobile = useMediaQuery(BREAKPOINTS.mobile)

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login', { replace: true })
  }

  const selectedKey = KEY_BY_PATH[location.pathname] ?? 'dashboard'

  /** Role-aware menu: vendors see catalog + send-item; admins see vendors. */
  const menuItems: MenuProps['items'] = [
    { key: 'dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { type: 'divider' },
    isAdmin
      ? {
          type: 'group',
          label: 'MARKETPLACE',
          children: [
            { key: 'vendors', icon: <TeamOutlined />, label: 'Vendors' },
            {
              key: 'product-list',
              icon: <ShoppingOutlined />,
              label: 'All Products',
            },
            {
              key: 'order-list',
              icon: <UnorderedListOutlined />,
              label: 'All Orders',
            },
          ],
        }
      : {
          type: 'group',
          label: 'ORDER',
          children: [
            {
              key: 'product-list',
              icon: <ShoppingOutlined />,
              label: 'Product List',
            },
            {
              key: 'order-list',
              icon: <UnorderedListOutlined />,
              label: 'Order List',
            },
            { key: 'send-item', icon: <SendOutlined />, label: 'Send Item' },
          ],
        },
    {
      type: 'group',
      label: 'SYSTEM',
      children: [
        {
          key: 'notifications',
          icon: <BellOutlined />,
          label: 'Notifications',
        },
      ],
    },
  ]

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    const path = ROUTE_BY_KEY[key]
    if (path) navigate(path)
    // Auto-close the mobile drawer after a menu tap so it doesn't hang over the new page.
    if (isMobile) setDrawerOpen(false)
  }

  /** Sidebar body — shared between desktop `Sider` and mobile `Drawer`. */
  const sidebarBody = (
    <Flex
      vertical
      style={{ height: '100%', background: 'var(--app-bg-sidebar)' }}
    >
      <Flex
        align="center"
        justify={collapsed && !isMobile ? 'center' : 'space-between'}
        style={{
          padding:
            collapsed && !isMobile
              ? '16px 8px'
              : '16px 12px 16px 16px',
          flexShrink: 0,
        }}
      >
        <Flex align="center" gap={10} style={{ overflow: 'hidden' }}>
          <img
            src={protocolIcon}
            alt=""
            width={32}
            height={32}
            style={{ flexShrink: 0, display: 'block' }}
          />
          {(!collapsed || isMobile) && (
            <Typography.Text strong style={{ fontSize: 15, letterSpacing: 0.5 }}>
              BIRDBOX
            </Typography.Text>
          )}
        </Flex>
        {!isMobile && (
          <Button
            type="text"
            size="small"
            icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ flexShrink: 0, fontSize: 12 }}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          />
        )}
      </Flex>

      <div style={{ overflow: 'auto', padding: '6px 0', flexShrink: 0 }}>
        <Menu
          mode="inline"
          theme={isDark ? 'dark' : 'light'}
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={handleMenuClick}
          inlineCollapsed={collapsed && !isMobile}
          style={{ borderInlineEnd: 0, background: 'transparent' }}
        />
        {(!collapsed || isMobile) && (
          <Flex
            align="center"
            justify="space-between"
            style={{ padding: '10px 20px 4px' }}
          >
            <Typography.Text type="secondary" style={{ fontSize: 13 }}>
              Dark Mode
            </Typography.Text>
            <Switch size="small" checked={isDark} onChange={setIsDark} />
          </Flex>
        )}
      </div>

      <div style={{ flex: 1 }} />

      <Flex
        vertical
        gap={10}
        style={{
          padding: collapsed && !isMobile ? '12px 8px' : '12px 16px',
          borderTop: `1px solid ${token.colorSplit}`,
          flexShrink: 0,
        }}
      >
        <Flex
          align="center"
          gap={10}
          justify={collapsed && !isMobile ? 'center' : 'flex-start'}
        >
          <Avatar
            size={collapsed && !isMobile ? 32 : 36}
            style={{ background: token.colorPrimary, flexShrink: 0 }}
          >
            {user?.initials ?? 'MS'}
          </Avatar>
          {(!collapsed || isMobile) && (
            <Flex vertical gap={0}>
              <Typography.Text strong style={{ fontSize: 13 }}>
                {user?.name ?? 'Guest'}
              </Typography.Text>
              <Typography.Text type="secondary" style={{ fontSize: 11 }}>
                {user?.role ?? '—'}
              </Typography.Text>
            </Flex>
          )}
        </Flex>
        <Button
          type="text"
          icon={<LogoutOutlined />}
          block
          onClick={handleLogout}
          style={{
            justifyContent: collapsed && !isMobile ? 'center' : 'flex-start',
          }}
        >
          {(!collapsed || isMobile) && 'Log Out'}
        </Button>
      </Flex>
    </Flex>
  )

  return (
    <Layout style={{ height: '100vh' }}>
      {/* Desktop sidebar */}
      {!isMobile && (
        <Sider
          className="dashboard-sider"
          collapsible
          collapsed={collapsed}
          onCollapse={setCollapsed}
          trigger={null}
          width={220}
          collapsedWidth={64}
          theme={isDark ? 'dark' : 'light'}
          style={{ borderInlineEnd: `1px solid ${token.colorSplit}` }}
        >
          {sidebarBody}
        </Sider>
      )}

      {/* Mobile drawer */}
      {isMobile && (
        <Drawer
          placement="left"
          width={260}
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          closeIcon={null}
          styles={{
            body: { padding: 0 },
            header: { display: 'none' },
            content: { background: 'var(--app-bg-sidebar)' },
          }}
        >
          {sidebarBody}
        </Drawer>
      )}

      <Layout
        style={{
          background: token.colorBgLayout,
          height: '100%',
          overflow: 'hidden',
        }}
      >
        {/* Mobile top bar with hamburger */}
        {isMobile && (
          <div className="mobile-topbar">
            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            />
            <Flex align="center" gap={8}>
              <img src={protocolIcon} alt="" width={26} height={26} />
              <Typography.Text strong style={{ letterSpacing: 0.5 }}>
                BIRDBOX
              </Typography.Text>
            </Flex>
            <Avatar
              size={30}
              style={{ background: token.colorPrimary }}
            >
              {user?.initials ?? 'MS'}
            </Avatar>
          </div>
        )}

        <Content
          style={{
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            minHeight: 0,
          }}
        >
          {children}
        </Content>
        <Footer
          style={{
            borderTop: `1px solid ${token.colorSplit}`,
            padding: '10px 24px',
            fontSize: 12,
            background: token.colorBgContainer,
          }}
        >
          <Flex justify="space-between" align="center" wrap="wrap" gap={8}>
            <Flex align="center" wrap="wrap" gap={12}>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                @2025 Send365. All Right Reserved
              </Typography.Text>
              <Typography.Link style={{ fontSize: 12, color: token.colorPrimary }}>
                Privacy Policy
              </Typography.Link>
              <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                Version 2.8.1
              </Typography.Text>
            </Flex>
            <Select
              defaultValue="en"
              variant="borderless"
              style={{ minWidth: 112 }}
              options={[{ value: 'en', label: '🇬🇧 English' }]}
            />
          </Flex>
        </Footer>
      </Layout>
    </Layout>
  )
}
