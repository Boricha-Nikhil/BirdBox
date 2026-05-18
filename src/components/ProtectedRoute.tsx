import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAppSelector } from '../store/hooks'
import {
  selectIsAuthenticated,
  selectRole,
  type AppRole,
} from '../store/auth/authSlice'

type ProtectedRouteProps = {
  children: ReactNode
  /** When set, only users with one of these roles may render the route. */
  roles?: AppRole[]
}

/**
 * Guards routes that require an authenticated user (optionally with a
 * specific role). Unauthenticated visitors are sent to `/login` and we
 * remember the requested path so they can be sent back after sign-in.
 * Authenticated users without the required role are sent to `/dashboard`.
 */
export function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const role = useAppSelector(selectRole)
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to='/login'
        replace
        state={{ from: `${location.pathname}${location.search}` }}
      />
    )
  }

  if (roles && (!role || !roles.includes(role))) {
    return <Navigate to='/dashboard' replace />
  }

  return <>{children}</>
}
