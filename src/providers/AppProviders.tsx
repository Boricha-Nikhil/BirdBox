import { App as AntdApp, ConfigProvider, theme } from 'antd'
import { useEffect, useState, type ReactNode } from 'react'
import { Provider as ReduxProvider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { store } from '../store'
import { antdTheme } from '../theme/antdTheme'
import { ThemeModeContext } from './ThemeModeContext'

type AppProvidersProps = {
  children: ReactNode
}

const THEME_STORAGE_KEY = 'birdbox.theme'

function readStoredTheme(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark'
  } catch {
    return false
  }
}

export function AppProviders({ children }: AppProvidersProps) {
  const [isDark, setIsDark] = useState<boolean>(readStoredTheme)

  // Reflect current theme on <html> so plain CSS rules (custom properties
  // gated by `[data-theme="dark"]`) flip automatically.
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      isDark ? 'dark' : 'light',
    )
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light')
    } catch {
      // ignore quota / unavailable storage
    }
  }, [isDark])

  return (
    <ReduxProvider store={store}>
      <BrowserRouter>
        <ThemeModeContext.Provider value={{ isDark, setIsDark }}>
          <ConfigProvider
            theme={{
              ...antdTheme,
              algorithm: isDark
                ? theme.darkAlgorithm
                : theme.defaultAlgorithm,
            }}
          >
            <AntdApp>{children}</AntdApp>
          </ConfigProvider>
        </ThemeModeContext.Provider>
      </BrowserRouter>
    </ReduxProvider>
  )
}
