import { BrowserRouter, useLocation } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { ProductProvider } from '../context/ProductContext'
import { CategoryProvider } from '../context/CategoryContext'
import { OrderProvider } from '../context/OrderContext'
import { CustomerProvider } from '../context/CustomerContext'
import { InventoryProvider } from '../context/InventoryContext'
import Sidebar from '../components/layout/Sidebar'
import Navbar from '../components/layout/Navbar'
import AppRoutes from './routes'

const AppLayout = () => {
  const location = useLocation()
  const isLoginPage = location.pathname === '/login'

  if (isLoginPage) {
    return <AppRoutes />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Navbar />
      <main className="ml-64 mt-16 p-6">
        <AppRoutes />
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CategoryProvider>
          <ProductProvider>
            <CustomerProvider>
              <OrderProvider>
                <InventoryProvider>
                  <AppLayout />
                </InventoryProvider>
              </OrderProvider>
            </CustomerProvider>
          </ProductProvider>
        </CategoryProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
