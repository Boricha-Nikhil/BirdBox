import {
  ArrowRightOutlined,
  CheckCircleFilled,
  LockOutlined,
  MailOutlined,
} from '@ant-design/icons'
import { Alert, Button, Checkbox, Flex, Form, Typography } from 'antd'
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import protocolIcon from '../assets/protocol-icon.svg'
import { FormInput } from '../components/ui/form/FormInput'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  clearAuthError,
  DEMO_ACCOUNTS,
  login,
  selectAuthError,
  selectIsAuthenticated,
} from '../store/auth/authSlice'

type LoginFormValues = {
  email: string
  password: string
  remember?: boolean
}

const FEATURES = [
  'Manage your product catalog from one place',
  'Send curated items as gifts in just a few clicks',
  'Track orders and recipients without spreadsheets',
]

export function LoginPage() {
  const dispatch = useAppDispatch()
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const error = useAppSelector(selectAuthError)
  const navigate = useNavigate()
  const location = useLocation()
  const [form] = Form.useForm<LoginFormValues>()

  const redirectTo =
    (location.state as { from?: string } | null)?.from ?? '/products'

  // Clear any leftover error when this page unmounts.
  useEffect(() => () => void dispatch(clearAuthError()), [dispatch])

  // Navigate away once the auth slice flips to authenticated (covers both
  // a successful login *and* visiting /login while already signed-in).
  useEffect(() => {
    if (isAuthenticated) navigate(redirectTo, { replace: true })
  }, [isAuthenticated, navigate, redirectTo])

  const handleSubmit = async (values: LoginFormValues) => {
    dispatch(login({ email: values.email, password: values.password }))
  }

  const fillDemo = (i: number) => {
    const demo = DEMO_ACCOUNTS[i]
    form.setFieldsValue({ email: demo.email, password: demo.password })
  }

  return (
    <div className="login-page">
      {/* ── Left: brand panel ── */}
      <aside className="login-page__brand">
        <div className="login-page__brand-content">
          <Flex align="center" gap={12} style={{ marginBottom: 28 }}>
            <img src={protocolIcon} alt="" width={40} height={40} />
            <Typography.Title
              level={3}
              style={{ margin: 0, color: '#fff', letterSpacing: 0.5 }}
            >
              BIRDBOX
            </Typography.Title>
          </Flex>
          <Typography.Title
            level={2}
            style={{ color: '#fff', fontWeight: 600, marginBottom: 12 }}
          >
            Send products that feel personal.
          </Typography.Title>
          <Typography.Paragraph
            style={{
              color: 'rgba(255, 255, 255, 0.85)',
              fontSize: 15,
              maxWidth: 420,
            }}
          >
            BIRDBOX helps vendors curate their catalog and ship thoughtful
            gifts to clients, employees, and partners — without the
            spreadsheet chaos.
          </Typography.Paragraph>
          <ul className="login-page__features">
            {FEATURES.map((line) => (
              <li key={line}>
                <CheckCircleFilled
                  style={{ color: '#fff', fontSize: 16, marginInlineEnd: 10 }}
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* ── Right: login form ── */}
      <main className="login-page__form-wrap">
        <div className="login-page__form-card">
          <Flex vertical gap={6} style={{ marginBottom: 24 }}>
            <Typography.Title level={3} style={{ margin: 0, fontWeight: 600 }}>
              Welcome back
            </Typography.Title>
            <Typography.Text type="secondary">
              Sign in to your BIRDBOX account to continue.
            </Typography.Text>
          </Flex>

          {error && (
            <Alert
              type="error"
              showIcon
              message={error}
              style={{ marginBottom: 16 }}
              closable
              onClose={() => dispatch(clearAuthError())}
            />
          )}

          <Form<LoginFormValues>
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
            initialValues={{ email: '', password: '', remember: true }}
          >
            <FormInput
              name="email"
              label="Email"
              required
              type="email"
              placeholder="you@example.com"
              prefix={<MailOutlined style={{ color: 'rgba(0,0,0,0.35)' }} />}
              rules={[
                {
                  type: 'email',
                  message: 'Enter a valid email address',
                },
              ]}
            />
            <FormInput
              name="password"
              label="Password"
              required
              type="password"
              placeholder="Your password"
              prefix={<LockOutlined style={{ color: 'rgba(0,0,0,0.35)' }} />}
              autoComplete="current-password"
            />

            <Flex justify="space-between" align="center" style={{ marginBottom: 18 }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox>Remember me</Checkbox>
              </Form.Item>
              <Typography.Link>Forgot password?</Typography.Link>
            </Flex>

            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              icon={<ArrowRightOutlined />}
              iconPlacement="end"
              className="login-page__submit"
            >
              Sign in
            </Button>
          </Form>

          <div className="login-page__demo">
            <Typography.Text strong style={{ fontSize: 13 }}>
              Demo accounts
            </Typography.Text>
            <Typography.Paragraph
              type="secondary"
              style={{ fontSize: 12, marginTop: 4, marginBottom: 8 }}
            >
              Click an account to autofill the form.
            </Typography.Paragraph>
            <Flex vertical gap={6}>
              {DEMO_ACCOUNTS.map((acc, i) => (
                <button
                  key={acc.email}
                  type="button"
                  className="login-page__demo-row"
                  onClick={() => fillDemo(i)}
                >
                  <Flex justify="space-between" align="center">
                    <div>
                      <Typography.Text strong style={{ fontSize: 13 }}>
                        {acc.email}
                      </Typography.Text>
                      <Typography.Text
                        type="secondary"
                        style={{ display: 'block', fontSize: 12 }}
                      >
                        {acc.role}
                      </Typography.Text>
                    </div>
                    <Typography.Text
                      code
                      style={{ fontSize: 12 }}
                    >
                      {acc.password}
                    </Typography.Text>
                  </Flex>
                </button>
              ))}
            </Flex>
          </div>
        </div>
      </main>
    </div>
  )
}
