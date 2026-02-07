import { Routes, Route } from 'react-router-dom'
import ProtectedRoute from '../components/layout/ProtectedRoute'

// Pages
import Login from '../pages/auth/Login'
import Dashboard from '../pages/dashboard/Dashboard'
import ProductList from '../pages/products/ProductList'
import CategoryList from '../pages/categories/CategoryList'
import Inventory from '../pages/inventory/Inventory'
import OrderList from '../pages/orders/OrderList'
import NewOrder from '../pages/orders/NewOrder'
import CustomerList from '../pages/customers/CustomerList'
import Reports from '../pages/reports/Reports'
import Settings from '../pages/settings/Settings'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      <Route path="/" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      <Route path="/products" element={
        <ProtectedRoute requiredPermission="products">
          <ProductList />
        </ProtectedRoute>
      } />
      
      <Route path="/categories" element={
        <ProtectedRoute requiredPermission="products">
          <CategoryList />
        </ProtectedRoute>
      } />
      
      <Route path="/inventory" element={
        <ProtectedRoute requiredPermission="inventory">
          <Inventory />
        </ProtectedRoute>
      } />
      
      <Route path="/orders" element={
        <ProtectedRoute requiredPermission="orders">
          <OrderList />
        </ProtectedRoute>
      } />
      
      <Route path="/orders/new" element={
        <ProtectedRoute requiredPermission="orders">
          <NewOrder />
        </ProtectedRoute>
      } />
      
      <Route path="/customers" element={
        <ProtectedRoute requiredPermission="customers">
          <CustomerList />
        </ProtectedRoute>
      } />
      
      <Route path="/reports" element={
        <ProtectedRoute requiredPermission="reports">
          <Reports />
        </ProtectedRoute>
      } />
      
      <Route path="/settings" element={
        <ProtectedRoute>
          <Settings />
        </ProtectedRoute>
      } />
    </Routes>
  )
}

export default AppRoutes
