import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { initialCustomers } from '../data/initialCustomers'
import { generateId } from '../utils/helpers'

export const CustomerContext = createContext()

export const CustomerProvider = ({ children }) => {
  const [customers, setCustomers] = useLocalStorage(
    STORAGE_KEYS.CUSTOMERS,
    initialCustomers
  )

  const createCustomer = useCallback((customerData) => {
    const newCustomer = {
      id: generateId(),
      ...customerData,
      totalSpent: 0,
      orderCount: 0,
      createdAt: new Date().toISOString()
    }
    setCustomers(prev => [...prev, newCustomer])
    return newCustomer
  }, [setCustomers])

  const updateCustomer = useCallback((id, updates) => {
    setCustomers(prev =>
      prev.map(customer =>
        customer.id === id ? { ...customer, ...updates } : customer
      )
    )
  }, [setCustomers])

  const deleteCustomer = useCallback((id) => {
    setCustomers(prev => prev.filter(customer => customer.id !== id))
  }, [setCustomers])

  const getCustomer = useCallback((id) => {
    return customers.find(customer => customer.id === id)
  }, [customers])

  const updateCustomerStats = useCallback((id, orderTotal) => {
    setCustomers(prev =>
      prev.map(customer =>
        customer.id === id
          ? {
              ...customer,
              totalSpent: customer.totalSpent + orderTotal,
              orderCount: customer.orderCount + 1
            }
          : customer
      )
    )
  }, [setCustomers])

  const value = {
    customers,
    createCustomer,
    updateCustomer,
    deleteCustomer,
    getCustomer,
    updateCustomerStats
  }

  return (
    <CustomerContext.Provider value={value}>
      {children}
    </CustomerContext.Provider>
  )
}
