import { useState, useContext } from 'react'
import { Plus, Edit, Trash2 } from 'lucide-react'
import { CategoryContext } from '../../context/CategoryContext'
import { useProducts } from '../../hooks/useProducts'
import Button from '../../components/ui/Button'
import Modal from '../../components/ui/Modal'
import Input from '../../components/ui/Input'
import Badge from '../../components/ui/Badge'

const CategoryList = () => {
  const { categories, createCategory, updateCategory, deleteCategory } = useContext(CategoryContext)
  const { products } = useProducts()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)
  const [formData, setFormData] = useState({ name: '', description: '' })

  const getCategoryProductCount = (categoryId) => {
    return products.filter(p => p.categoryId === categoryId).length
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingCategory) {
      updateCategory(editingCategory.id, formData)
    } else {
      createCategory(formData)
    }
    handleModalClose()
  }

  const handleEdit = (category) => {
    setEditingCategory(category)
    setFormData({ name: category.name, description: category.description })
    setIsModalOpen(true)
  }

  const handleDelete = (id) => {
    const productCount = getCategoryProductCount(id)
    if (productCount > 0) {
      alert(`Cannot delete category with ${productCount} product(s)`)
      return
    }
    if (window.confirm('Are you sure?')) {
      deleteCategory(id)
    }
  }

  const handleModalClose = () => {
    setIsModalOpen(false)
    setEditingCategory(null)
    setFormData({ name: '', description: '' })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
        <Button
          variant="primary"
          icon={<Plus className="w-5 h-5" />}
          onClick={() => setIsModalOpen(true)}
        >
          Add Category
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map(category => (
          <div key={category.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<Edit className="w-4 h-4" />}
                  onClick={() => handleEdit(category)}
                />
                <Button
                  variant="ghost"
                  size="sm"
                  icon={<Trash2 className="w-4 h-4 text-red-500" />}
                  onClick={() => handleDelete(category.id)}
                />
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-3">{category.description}</p>
            <Badge variant="primary">
              {getCategoryProductCount(category.id)} products
            </Badge>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingCategory ? 'Edit Category' : 'Add Category'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Category Name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="secondary" onClick={handleModalClose} type="button">
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              {editingCategory ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default CategoryList
