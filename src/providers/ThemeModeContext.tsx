import { createContext, useContext } from 'react'

export type ThemeModeContextValue = {
  isDark: boolean
  setIsDark: (value: boolean) => void
}

export const ThemeModeContext = createContext<ThemeModeContextValue | null>(
  null,
)

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext)
  if (!ctx) {
    throw new Error('useThemeMode must be used within AppProviders')
  }
  return ctx
}
