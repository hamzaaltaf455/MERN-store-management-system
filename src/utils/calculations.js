// Calculate subtotal
export const calculateSubtotal = (items) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}

// Calculate tax
export const calculateTax = (subtotal, taxPercentage) => {
  return (subtotal * taxPercentage) / 100
}

// Calculate discount
export const calculateDiscount = (subtotal, discountPercentage) => {
  return (subtotal * discountPercentage) / 100
}

// Calculate total
export const calculateTotal = (subtotal, tax, discount = 0) => {
  return subtotal + tax - discount
}

// Calculate order totals
export const calculateOrderTotals = (items, taxPercentage = 0, discountPercentage = 0) => {
  const subtotal = calculateSubtotal(items)
  const tax = calculateTax(subtotal, taxPercentage)
  const discount = calculateDiscount(subtotal, discountPercentage)
  const total = calculateTotal(subtotal, tax, discount)
  
  return {
    subtotal,
    tax,
    discount,
    total,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0)
  }
}

// Calculate profit for an item
export const calculateItemProfit = (price, cost, quantity) => {
  return (price - cost) * quantity
}

// Calculate total profit for items
export const calculateTotalProfit = (items, products) => {
  return items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId)
    if (!product) return sum
    return sum + calculateItemProfit(item.price, product.cost, item.quantity)
  }, 0)
}

// Calculate revenue by period
export const calculateRevenue = (orders, startDate, endDate) => {
  return orders
    .filter(order => {
      const orderDate = new Date(order.createdAt)
      return order.status === 'completed' && 
             orderDate >= startDate && 
             orderDate <= endDate
    })
    .reduce((sum, order) => sum + order.total, 0)
}

// Calculate average order value
export const calculateAverageOrderValue = (orders) => {
  const completedOrders = orders.filter(o => o.status === 'completed')
  if (completedOrders.length === 0) return 0
  
  const total = completedOrders.reduce((sum, order) => sum + order.total, 0)
  return total / completedOrders.length
}

// Get best selling products
export const getBestSellingProducts = (orders, products, limit = 5) => {
  const productSales = {}
  
  orders.forEach(order => {
    if (order.status === 'completed') {
      order.items.forEach(item => {
        if (!productSales[item.productId]) {
          productSales[item.productId] = {
            productId: item.productId,
            quantity: 0,
            revenue: 0
          }
        }
        productSales[item.productId].quantity += item.quantity
        productSales[item.productId].revenue += item.price * item.quantity
      })
    }
  })
  
  return Object.values(productSales)
    .map(sale => {
      const product = products.find(p => p.id === sale.productId)
      return {
        ...sale,
        product
      }
    })
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, limit)
}

// Calculate category revenue
export const calculateCategoryRevenue = (orders, products, categories) => {
  const categoryRevenue = {}
  
  categories.forEach(cat => {
    categoryRevenue[cat.id] = {
      category: cat,
      revenue: 0
    }
  })
  
  orders.forEach(order => {
    if (order.status === 'completed') {
      order.items.forEach(item => {
        const product = products.find(p => p.id === item.productId)
        if (product && categoryRevenue[product.categoryId]) {
          categoryRevenue[product.categoryId].revenue += item.price * item.quantity
        }
      })
    }
  })
  
  return Object.values(categoryRevenue)
    .sort((a, b) => b.revenue - a.revenue)
}

// Calculate inventory value
export const calculateInventoryValue = (products) => {
  return products.reduce((sum, product) => {
    return sum + (product.cost * product.stock)
  }, 0)
}

// Calculate potential revenue (selling all stock at current price)
export const calculatePotentialRevenue = (products) => {
  return products.reduce((sum, product) => {
    return sum + (product.price * product.stock)
  }, 0)
}
