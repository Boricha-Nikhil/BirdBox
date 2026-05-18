import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthUser, LoginCredentials } from '../../types/auth'
import type { RootState } from '../index'

const STORAGE_KEY = 'birdbox.auth.v1'

/** Hard-coded demo accounts for the assignment. */
export const DEMO_ACCOUNTS = [
  {
    email: 'mia@birdbox.com',
    password: 'birdbox123',
    name: 'Mia Smith',
    role: 'Vendor',
    initials: 'MS',
  },
  {
    email: 'admin@demo.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'Administrator',
    initials: 'AU',
  },
] as const

export interface AuthState {
  user: AuthUser | null
  error: string | null
}

function loadFromStorage(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

function saveToStorage(user: AuthUser | null) {
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // ignore quota / unavailable storage
  }
}

const initialState: AuthState = {
  user: loadFromStorage(),
  error: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login(state, action: PayloadAction<LoginCredentials>) {
      const { email, password } = action.payload
      const match = DEMO_ACCOUNTS.find(
        (acc) =>
          acc.email.toLowerCase() === email.trim().toLowerCase() &&
          acc.password === password,
      )

      if (!match) {
        state.error = 'Invalid email or password. Try the demo credentials.'
        return
      }

      const user: AuthUser = {
        email: match.email,
        name: match.name,
        role: match.role,
        initials: match.initials,
      }
      state.user = user
      state.error = null
      saveToStorage(user)
    },
    logout(state) {
      state.user = null
      state.error = null
      saveToStorage(null)
    },
    clearAuthError(state) {
      state.error = null
    },
  },
})

export const { login, logout, clearAuthError } = authSlice.actions
export default authSlice.reducer

// ── Selectors ────────────────────────────────────────────────────────────
export const selectAuthUser = (s: RootState) => s.auth.user
export const selectIsAuthenticated = (s: RootState) => s.auth.user !== null
export const selectAuthError = (s: RootState) => s.auth.error

export type AppRole = 'Vendor' | 'Administrator'

export const selectRole = (s: RootState): AppRole | null =>
  (s.auth.user?.role as AppRole | undefined) ?? null

export const selectIsAdmin = (s: RootState) =>
  s.auth.user?.role === 'Administrator'
