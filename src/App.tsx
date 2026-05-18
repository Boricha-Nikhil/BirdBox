import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { DashboardLayout } from './layouts/DashboardLayout'
import { DashboardPage } from './pages/DashboardPage'
import { LoginPage } from './pages/LoginPage'
import { OrderListPage } from './pages/OrderListPage'
import { ProductListPage } from './pages/ProductListPage'
import { SendItemPage } from './pages/SendItemPage'
import { VendorsPage } from './pages/VendorsPage'

function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected app shell */}
      <Route
        path="/*"
        element={
          <ProtectedRoute>
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/products" element={<ProductListPage />} />
                <Route path="/orders" element={<OrderListPage />} />

                {/* Vendor-only */}
                <Route
                  path="/send-item"
                  element={
                    <ProtectedRoute roles={['Vendor']}>
                      <SendItemPage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin-only */}
                <Route
                  path="/vendors"
                  element={
                    <ProtectedRoute roles={['Administrator']}>
                      <VendorsPage />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="*"
                  element={<Navigate to="/dashboard" replace />}
                />
              </Routes>
            </DashboardLayout>
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
