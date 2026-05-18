import { AdminDashboard } from '../features/dashboard/AdminDashboard'
import { VendorDashboard } from '../features/dashboard/VendorDashboard'
import { useAppSelector } from '../store/hooks'
import { selectIsAdmin } from '../store/auth/authSlice'

/**
 * Picks the right dashboard variant for the signed-in user's role.
 */
export function DashboardPage() {
  const isAdmin = useAppSelector(selectIsAdmin)
  return (
    <div className="dashboard-page">
      {isAdmin ? <AdminDashboard /> : <VendorDashboard />}
    </div>
  )
}
