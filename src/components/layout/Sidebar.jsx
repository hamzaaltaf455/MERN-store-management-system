import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Boxes,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Store
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'

const Sidebar = () => {
  const { hasPermission, currentUser } = useAuth()

  const menuItems = [
    {
      name: 'Dashboard',
      path: '/',
      icon: LayoutDashboard,
      permission: null
    },
    {
      name: 'Products',
      path: '/products',
      icon: Package,
      permission: 'products'
    },
    {
      name: 'Categories',
      path: '/categories',
      icon: FolderTree,
      permission: 'products'
    },
    {
      name: 'Inventory',
      path: '/inventory',
      icon: Boxes,
      permission: 'inventory'
    },
    {
      name: 'Orders',
      path: '/orders',
      icon: ShoppingCart,
      permission: 'orders'
    },
    {
      name: 'Customers',
      path: '/customers',
      icon: Users,
      permission: 'customers'
    },
    {
      name: 'Reports',
      path: '/reports',
      icon: BarChart3,
      permission: 'reports'
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
      permission: null
    }
  ]

  const filteredMenu = menuItems.filter(item => 
    !item.permission || hasPermission(item.permission)
  )

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 text-white z-40">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-gray-800">
        <Store className="w-8 h-8 text-primary-500" />
        <div>
          <h1 className="font-bold text-lg">StoreManager</h1>
          <p className="text-xs text-gray-400">Retail System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-1">
        {filteredMenu.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* User info at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-800">
        <div className="text-sm">
          <p className="text-gray-400">Logged in as</p>
          <p className="font-medium truncate">{currentUser?.name}</p>
          <p className="text-xs text-gray-500 capitalize">{currentUser?.role}</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
