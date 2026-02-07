import { format } from 'date-fns'

// Generate unique ID
export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9)
}

// Format currency
export const formatCurrency = (amount, symbol = '$') => {
  return `${symbol}${Number(amount).toFixed(2)}`
}

// Format date
export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  if (!date) return ''
  return format(new Date(date), formatStr)
}

// Calculate percentage
export const calculatePercentage = (value, total) => {
  if (total === 0) return 0
  return ((value / total) * 100).toFixed(1)
}

// Filter products by search query
export const filterBySearch = (items, searchQuery, fields = ['name', 'sku']) => {
  if (!searchQuery) return items
  
  const query = searchQuery.toLowerCase()
  return items.filter(item =>
    fields.some(field => 
      item[field]?.toString().toLowerCase().includes(query)
    )
  )
}

// Sort items
export const sortItems = (items, sortBy, order = 'asc') => {
  return [...items].sort((a, b) => {
    let aVal = a[sortBy]
    let bVal = b[sortBy]
    
    if (typeof aVal === 'string') {
      aVal = aVal.toLowerCase()
      bVal = bVal.toLowerCase()
    }
    
    if (order === 'asc') {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })
}

// Truncate text
export const truncateText = (text, maxLength = 50) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

// Get initials from name
export const getInitials = (name) => {
  if (!name) return ''
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .substring(0, 2)
}

// Deep clone object
export const deepClone = (obj) => {
  return JSON.parse(JSON.stringify(obj))
}

// Check if product is low stock
export const isLowStock = (product) => {
  return product.stock <= (product.lowStockThreshold || 10)
}

// Check if product is out of stock
export const isOutOfStock = (product) => {
  return product.stock === 0
}

// Get stock status
export const getStockStatus = (product) => {
  if (isOutOfStock(product)) return 'Out of Stock'
  if (isLowStock(product)) return 'Low Stock'
  return 'In Stock'
}

// Get stock status color
export const getStockStatusColor = (product) => {
  if (isOutOfStock(product)) return 'danger'
  if (isLowStock(product)) return 'warning'
  return 'success'
}

// Validate email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

// Validate phone
export const isValidPhone = (phone) => {
  const regex = /^[\d\s\-\+\(\)]+$/
  return regex.test(phone) && phone.replace(/\D/g, '').length >= 10
}

// Calculate profit margin
export const calculateProfitMargin = (price, cost) => {
  if (!price || !cost) return 0
  return (((price - cost) / price) * 100).toFixed(1)
}

// Get date range (for reports)
export const getDateRange = (type) => {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  
  switch (type) {
    case 'today':
      return {
        start: today,
        end: now
      }
    case 'week':
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - 7)
      return {
        start: weekStart,
        end: now
      }
    case 'month':
      const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
      return {
        start: monthStart,
        end: now
      }
    case 'year':
      const yearStart = new Date(today.getFullYear(), 0, 1)
      return {
        start: yearStart,
        end: now
      }
    default:
      return {
        start: today,
        end: now
      }
  }
}
