import { useContext, useState } from 'react'
import { InventoryContext } from '../../context/InventoryContext'
import { useProducts } from '../../hooks/useProducts'
import { useOrders } from '../../hooks/useOrders'
import { CustomerContext } from '../../context/CustomerContext'
import { CategoryContext } from '../../context/CategoryContext'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Toast from '../../components/ui/Toast'
import { Download, Trash2 } from 'lucide-react'

const Settings = () => {
  const { settings, updateSettings } = useContext(InventoryContext)
  const { products } = useProducts()
  const { orders } = useOrders()
  const { customers } = useContext(CustomerContext)
  const { categories } = useContext(CategoryContext)

  const [formData, setFormData] = useState({
    storeName: settings.storeName,
    currency: settings.currency,
    taxPercentage: settings.taxPercentage,
    lowStockThreshold: settings.lowStockThreshold
  })

  const [toast, setToast] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'taxPercentage' || name === 'lowStockThreshold' ? Number(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    updateSettings(formData)
    setToast({ type: 'success', message: 'Settings saved successfully!' })
  }

  const handleExportData = () => {
    const data = {
      products,
      categories,
      orders,
      customers,
      settings,
      exportDate: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `store-data-${new Date().toISOString().split('T')[0]}.json`
    a.click()
    URL.revokeObjectURL(url)

    setToast({ type: 'success', message: 'Data exported successfully!' })
  }

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This action cannot be undone!')) {
      if (window.confirm('This will delete all products, orders, customers, and categories. Are you absolutely sure?')) {
        localStorage.clear()
        setToast({ type: 'success', message: 'All data cleared. Please refresh the page.' })
        setTimeout(() => window.location.reload(), 2000)
      }
    }
  }

  const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR (€)' },
    { value: 'GBP', label: 'GBP (£)' },
    { value: 'JPY', label: 'JPY (¥)' }
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Settings</h1>

      {/* Store Settings */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Store Configuration</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Store Name"
              name="storeName"
              value={formData.storeName}
              onChange={handleChange}
              required
            />
            <Select
              label="Currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              options={currencyOptions}
              required
            />
            <Input
              label="Tax Percentage (%)"
              name="taxPercentage"
              type="number"
              min="0"
              max="100"
              step="0.1"
              value={formData.taxPercentage}
              onChange={handleChange}
              required
            />
            <Input
              label="Low Stock Threshold"
              name="lowStockThreshold"
              type="number"
              min="0"
              value={formData.lowStockThreshold}
              onChange={handleChange}
              required
            />
          </div>
          <Button type="submit" variant="primary">
            Save Settings
          </Button>
        </form>
      </div>

      {/* Data Management */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h2>
        <div className="space-y-4">
          <div className="border-b pb-4">
            <h3 className="text-sm font-medium text-gray-900 mb-2">Export Data</h3>
            <p className="text-sm text-gray-600 mb-3">
              Download all store data as JSON file for backup or migration
            </p>
            <Button onClick={handleExportData} variant="outline" icon={<Download size={16} />}>
              Export Data
            </Button>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-2">Clear All Data</h3>
            <p className="text-sm text-gray-600 mb-3">
              Permanently delete all products, orders, customers, and categories. This cannot be undone!
            </p>
            <Button onClick={handleClearData} variant="danger" icon={<Trash2 size={16} />}>
              Clear All Data
            </Button>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Database Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-600">Products</p>
            <p className="text-2xl font-bold text-gray-900">{products.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Categories</p>
            <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Orders</p>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Customers</p>
            <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
          </div>
        </div>
      </div>

      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

export default Settings
