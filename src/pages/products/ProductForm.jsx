import { useState, useContext } from 'react'
import { useProducts } from '../../hooks/useProducts'
import { CategoryContext } from '../../context/CategoryContext'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Button from '../../components/ui/Button'

const ProductForm = ({ product, onClose }) => {
  const { createProduct, updateProduct } = useProducts()
  const { categories } = useContext(CategoryContext)
  
  const [formData, setFormData] = useState({
    name: product?.name || '',
    sku: product?.sku || '',
    categoryId: product?.categoryId || '',
    price: product?.price || '',
    cost: product?.cost || '',
    stock: product?.stock || '',
    lowStockThreshold: product?.lowStockThreshold || 10,
    status: product?.status || 'active',
    description: product?.description || ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required'
    if (!formData.categoryId) newErrors.categoryId = 'Category is required'
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required'
    if (!formData.cost || formData.cost <= 0) newErrors.cost = 'Valid cost is required'
    if (formData.stock < 0) newErrors.stock = 'Stock cannot be negative'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      cost: parseFloat(formData.cost),
      stock: parseInt(formData.stock),
      lowStockThreshold: parseInt(formData.lowStockThreshold),
      categoryId: parseInt(formData.categoryId)
    }

    if (product) {
      updateProduct(product.id, productData)
    } else {
      createProduct(productData)
    }
    
    onClose()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          required
        />
        <Input
          label="SKU"
          name="sku"
          value={formData.sku}
          onChange={handleChange}
          error={errors.sku}
          required
        />
      </div>

      <Select
        label="Category"
        name="categoryId"
        value={formData.categoryId}
        onChange={handleChange}
        options={categories.map(c => ({ value: c.id, label: c.name }))}
        error={errors.categoryId}
        required
      />

      <div className="grid grid-cols-3 gap-4">
        <Input
          label="Price"
          name="price"
          type="number"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          error={errors.price}
          required
        />
        <Input
          label="Cost"
          name="cost"
          type="number"
          step="0.01"
          value={formData.cost}
          onChange={handleChange}
          error={errors.cost}
          required
        />
        <Input
          label="Stock"
          name="stock"
          type="number"
          value={formData.stock}
          onChange={handleChange}
          error={errors.stock}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Low Stock Threshold"
          name="lowStockThreshold"
          type="number"
          value={formData.lowStockThreshold}
          onChange={handleChange}
        />
        <Select
          label="Status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          options={[
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' }
          ]}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
      </div>

      <div className="flex justify-end gap-2 pt-4">
        <Button variant="secondary" onClick={onClose} type="button">
          Cancel
        </Button>
        <Button variant="primary" type="submit">
          {product ? 'Update' : 'Create'} Product
        </Button>
      </div>
    </form>
  )
}

export default ProductForm
