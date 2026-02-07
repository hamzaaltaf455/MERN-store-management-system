import { useState, useContext } from 'react'
import { Plus, ArrowUp, ArrowDown } from 'lucide-react'
import { useProducts } from '../../hooks/useProducts'
import { InventoryContext } from '../../context/InventoryContext'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Modal from '../../components/ui/Modal'
import Table from '../../components/ui/Table'
import Select from '../../components/ui/Select'
import { formatDate } from '../../utils/helpers'

const Inventory = () => {
  const { products, updateStock } = useProducts()
  const { transactions, stockIn, stockOut } = useContext(InventoryContext)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [transactionType, setTransactionType] = useState('stock_in')
  const [formData, setFormData] = useState({
    productId: '',
    quantity: '',
    notes: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    const quantity = parseInt(formData.quantity)
    
    if (transactionType === 'stock_in') {
      stockIn(parseInt(formData.productId), quantity, formData.notes)
      updateStock(parseInt(formData.productId), quantity)
    } else {
      stockOut(parseInt(formData.productId), quantity, formData.notes)
      updateStock(parseInt(formData.productId), -quantity)
    }
    
    setIsModalOpen(false)
    setFormData({ productId: '', quantity: '', notes: '' })
  }

  const transactionColumns = [
    {
      header: 'Product',
      render: (row) => products.find(p => p.id === row.productId)?.name || 'N/A'
    },
    {
      header: 'Type',
      render: (row) => (
        <span className={`font-medium ${
          row.type === 'stock_in' ? 'text-green-600' : 'text-red-600'
        }`}>
          {row.type === 'stock_in' ? 'Stock In' : row.type.replace('_', ' ')}
        </span>
      )
    },
    {
      header: 'Quantity',
      render: (row) => (
        <span className={`font-medium ${
          row.quantity > 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {row.quantity > 0 ? '+' : ''}{row.quantity}
        </span>
      )
    },
    { header: 'Notes', accessor: 'notes' },
    {
      header: 'Date',
      render: (row) => formatDate(row.createdAt, 'MMM dd, yyyy HH:mm')
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
        <Button
          variant="primary"
          icon={<Plus className="w-5 h-5" />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Transaction
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Products</h3>
          <p className="text-3xl font-bold text-gray-900">{products.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Stock</h3>
          <p className="text-3xl font-bold text-gray-900">
            {products.reduce((sum, p) => sum + p.stock, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Low Stock Items</h3>
          <p className="text-3xl font-bold text-yellow-600">
            {products.filter(p => p.stock <= p.lowStockThreshold).length}
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Transaction History</h2>
        <Table columns={transactionColumns} data={transactions} />
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Inventory Transaction"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-4">
            <Button
              type="button"
              variant={transactionType === 'stock_in' ? 'primary' : 'outline'}
              icon={<ArrowUp className="w-5 h-5" />}
              onClick={() => setTransactionType('stock_in')}
              className="flex-1"
            >
              Stock In
            </Button>
            <Button
              type="button"
              variant={transactionType === 'stock_out' ? 'danger' : 'outline'}
              icon={<ArrowDown className="w-5 h-5" />}
              onClick={() => setTransactionType('stock_out')}
              className="flex-1"
            >
              Stock Out
            </Button>
          </div>
          
          <Select
            label="Product"
            value={formData.productId}
            onChange={(e) => setFormData(prev => ({ ...prev, productId: e.target.value }))}
            options={products.map(p => ({ value: p.id, label: `${p.name} (Current: ${p.stock})` }))}
            required
          />
          
          <Input
            label="Quantity"
            type="number"
            min="1"
            value={formData.quantity}
            onChange={(e) => setFormData(prev => ({ ...prev, quantity: e.target.value }))}
            required
          />
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Add Transaction
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default Inventory
