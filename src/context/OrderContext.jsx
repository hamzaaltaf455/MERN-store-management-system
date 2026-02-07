import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { generateId } from '../utils/helpers'

export const OrderContext = createContext()

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useLocalStorage(STORAGE_KEYS.ORDERS, [])

  const createOrder = useCallback((orderData) => {
    const newOrder = {
      id: generateId(),
      ...orderData,
      status: 'completed',
      createdAt: new Date().toISOString()
    }
    setOrders(prev => [newOrder, ...prev])
    return newOrder
  }, [setOrders])

  const updateOrder = useCallback((id, updates) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, ...updates } : order
      )
    )
  }, [setOrders])

  const cancelOrder = useCallback((id) => {
    setOrders(prev =>
      prev.map(order =>
        order.id === id ? { ...order, status: 'cancelled' } : order
      )
    )
  }, [setOrders])

  const deleteOrder = useCallback((id) => {
    setOrders(prev => prev.filter(order => order.id !== id))
  }, [setOrders])

  const getOrder = useCallback((id) => {
    return orders.find(order => order.id === id)
  }, [orders])

  const getOrdersByCustomer = useCallback((customerId) => {
    return orders.filter(order => order.customerId === customerId)
  }, [orders])

  const getCompletedOrders = useCallback(() => {
    return orders.filter(order => order.status === 'completed')
  }, [orders])

  const getTodayOrders = useCallback(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    return orders.filter(order => {
      const orderDate = new Date(order.createdAt)
      orderDate.setHours(0, 0, 0, 0)
      return orderDate.getTime() === today.getTime()
    })
  }, [orders])

  const value = {
    orders,
    createOrder,
    updateOrder,
    cancelOrder,
    deleteOrder,
    getOrder,
    getOrdersByCustomer,
    getCompletedOrders,
    getTodayOrders
  }

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  )
}
