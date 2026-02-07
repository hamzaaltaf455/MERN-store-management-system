import { Package, DollarSign, ShoppingCart, AlertTriangle } from 'lucide-react'
import { useProducts } from '../../hooks/useProducts'
import { useOrders } from '../../hooks/useOrders'
import { useContext } from 'react'
import { CategoryContext } from '../../context/CategoryContext'
import { formatCurrency, calculatePercentage } from '../../utils/helpers'
import { calculateCategoryRevenue } from '../../utils/calculations'
import StatCard from './components/StatCard'
import SalesChart from './components/SalesChart'
import ActivityFeed from './components/ActivityFeed'

const Dashboard = () => {
  const { products, getLowStockProducts } = useProducts()
  const { orders, getTodayOrders } = useOrders()
  const { categories } = useContext(CategoryContext)

  const lowStockProducts = getLowStockProducts()
  const todayOrders = getTodayOrders()
  const todayRevenue = todayOrders
    .filter(o => o.status === 'completed')
    .reduce((sum, order) => sum + order.total, 0)

  const categoryRevenue = calculateCategoryRevenue(orders, products, categories)
    .filter(cr => cr.revenue > 0)
    .map(cr => ({
      name: cr.category.name,
      value: cr.revenue
    }))

  const recentActivities = orders
    .slice(0, 5)
    .map(order => ({
      title: `Order #${String(order.id).substring(0, 8)}`,
      description: `${order.items.length} items - ${order.status}`,
      amount: order.total,
      createdAt: order.createdAt
    }))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Products"
          value={products.length}
          subtitle={`${products.filter(p => p.status === 'active').length} active`}
          icon={Package}
          color="primary"
        />
        <StatCard
          title="Low Stock Items"
          value={lowStockProducts.length}
          subtitle="Need restocking"
          icon={AlertTriangle}
          color="warning"
        />
        <StatCard
          title="Today's Orders"
          value={todayOrders.length}
          subtitle={`${todayOrders.filter(o => o.status === 'completed').length} completed`}
          icon={ShoppingCart}
          color="success"
        />
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(todayRevenue)}
          subtitle={`${todayOrders.length} transactions`}
          icon={DollarSign}
          color="info"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categoryRevenue.length > 0 ? (
          <SalesChart data={categoryRevenue} type="pie" />
        ) : (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales by Category</h3>
            <p className="text-gray-500 text-center py-12">No sales data yet</p>
          </div>
        )}
        <ActivityFeed activities={recentActivities} />
      </div>

      {/* Low Stock Alert */}
      {lowStockProducts.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-900">Low Stock Alert</h4>
              <p className="text-sm text-yellow-700 mt-1">
                {lowStockProducts.length} product(s) are running low on stock:
                <span className="font-medium"> {lowStockProducts.map(p => p.name).join(', ')}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Dashboard
