import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react'
import { useProducts } from '../../hooks/useProducts'
import { useOrders } from '../../hooks/useOrders'
import { CustomerContext } from '../../context/CustomerContext'
import { InventoryContext } from '../../context/InventoryContext'
import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import Input from '../../components/ui/Input'
import { formatCurrency } from '../../utils/helpers'
import { calculateOrderTotals } from '../../utils/calculations'

const NewOrder = () => {
  const navigate = useNavigate()
  const { products, updateStock } = useProducts()
  const { createOrder } = useOrders()
  const { customers, updateCustomerStats } = useContext(CustomerContext)
  const { settings, recordSale } = useContext(InventoryContext)
  
  const [customerId, setCustomerId] = useState('')
  const [cart, setCart] = useState([])
  const [selectedProductId, setSelectedProductId] = useState('')
  const [quantity, setQuantity] = useState(1)

  const activeProducts = products.filter(p => p.status === 'active' && p.stock > 0)

  const addToCart = () => {
    if (!selectedProductId || quantity <= 0) return
    
    const product = products.find(p => p.id == selectedProductId)
    if (!product || product.stock < quantity) {
      alert('Insufficient stock')
      return
    }

    const existingItem = cart.find(item => item.productId == selectedProductId)
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.productId == selectedProductId
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ))
    } else {
      setCart([...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: quantity
      }])
    }
    
    setSelectedProductId('')
    setQuantity(1)
  }

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(cart.map(item =>
      item.productId === productId ? { ...item, quantity: newQuantity } : item
    ))
  }

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.productId !== productId))
  }

  const { subtotal, tax, total } = calculateOrderTotals(cart, settings.taxPercentage)

  const handleSubmit = () => {
    if (cart.length === 0) {
      alert('Cart is empty')
      return
    }

    const order = {
      customerId: customerId ? parseInt(customerId) : null,
      items: cart,
      subtotal,
      tax,
      total
    }

    const newOrder = createOrder(order)

    // Update stock
    cart.forEach(item => {
      updateStock(item.productId, -item.quantity)
      recordSale(item.productId, item.quantity, newOrder.id)
    })

    // Update customer stats
    if (customerId) {
      updateCustomerStats(parseInt(customerId), total)
    }

    alert('Order created successfully!')
    navigate('/orders')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">New Order</h1>
        <Button variant="secondary" onClick={() => navigate('/orders')}>
          Cancel
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Product Selection */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Products</h2>
            <div className="flex gap-4">
              <Select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                options={activeProducts.map(p => ({
                  value: p.id,
                  label: `${p.name} - ${formatCurrency(p.price)} (Stock: ${p.stock})`
                }))}
                placeholder="Select product"
                className="flex-1"
              />
              <Input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-24"
              />
              <Button onClick={addToCart} icon={<Plus className="w-5 h-5" />}>
                Add
              </Button>
            </div>
          </div>

          {/* Cart Items */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Cart Items</h2>
            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No items in cart</p>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.productId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">{formatCurrency(item.price)} each</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Minus className="w-4 h-4" />}
                          onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                        />
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<Plus className="w-4 h-4" />}
                          onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                        />
                      </div>
                      <div className="w-24 text-right font-semibold">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<Trash2 className="w-4 h-4 text-red-500" />}
                        onClick={() => removeFromCart(item.productId)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer</h2>
            <Select
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              options={customers.map(c => ({ value: c.id, label: c.name }))}
              placeholder="Select customer (optional)"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal:</span>
                <span className="font-medium">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax ({settings.taxPercentage}%):</span>
                <span className="font-medium">{formatCurrency(tax)}</span>
              </div>
              <div className="border-t border-gray-200 pt-2 flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <Button
              variant="primary"
              className="w-full mt-6"
              icon={<ShoppingCart className="w-5 h-5" />}
              onClick={handleSubmit}
              disabled={cart.length === 0}
            >
              Complete Order
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewOrder
