import { useState, useContext } from 'react'
import { Plus, Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useOrders } from '../../hooks/useOrders'
import { CustomerContext } from '../../context/CustomerContext'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Table from '../../components/ui/Table'
import Badge from '../../components/ui/Badge'
import { formatDate, formatCurrency } from '../../utils/helpers'

const OrderList = () => {
  const navigate = useNavigate()
  const { orders } = useOrders()
  const { customers } = useContext(CustomerContext)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredOrders = orders.filter(order =>
    String(order.id).includes(searchQuery)
  )

  const columns = [
    {
      header: 'Order ID',
      render: (row) => `#${String(row.id).substring(0, 8)}`
    },
    {
      header: 'Customer',
      render: (row) => {
        const customer = customers.find(c => c.id === row.customerId)
        return customer?.name || 'Walk-in'
      }
    },
    {
      header: 'Items',
      render: (row) => `${row.items.length} items`
    },
    {
      header: 'Total',
      render: (row) => formatCurrency(row.total)
    },
    {
      header: 'Status',
      render: (row) => (
        <Badge variant={row.status === 'completed' ? 'success' : row.status === 'pending' ? 'warning' : 'danger'}>
          {row.status}
        </Badge>
      )
    },
    {
      header: 'Date',
      render: (row) => formatDate(row.createdAt, 'MMM dd, yyyy HH:mm')
    }
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Orders</h1>
        <Button
          variant="primary"
          icon={<Plus className="w-5 h-5" />}
          onClick={() => navigate('/orders/new')}
        >
          New Order
        </Button>
      </div>

      <Input
        placeholder="Search by order ID..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        icon={<Search className="w-5 h-5" />}
      />

      <Table columns={columns} data={filteredOrders} />
    </div>
  )
}

export default OrderList
