import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS, TRANSACTION_TYPES } from '../utils/constants'
import { generateId } from '../utils/helpers'

export const InventoryContext = createContext()

export const InventoryProvider = ({ children }) => {
  const [transactions, setTransactions] = useLocalStorage(STORAGE_KEYS.INVENTORY, [])
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, {
    storeName: 'My Store',
    currency: 'USD',
    currencySymbol: '$',
    taxPercentage: 10,
    lowStockThreshold: 10
  })

  const addTransaction = useCallback((transactionData) => {
    const newTransaction = {
      id: generateId(),
      ...transactionData,
      createdAt: new Date().toISOString()
    }
    setTransactions(prev => [newTransaction, ...prev])
    return newTransaction
  }, [setTransactions])

  const stockIn = useCallback((productId, quantity, notes = '') => {
    return addTransaction({
      productId,
      type: TRANSACTION_TYPES.STOCK_IN,
      quantity,
      notes
    })
  }, [addTransaction])

  const stockOut = useCallback((productId, quantity, notes = '') => {
    return addTransaction({
      productId,
      type: TRANSACTION_TYPES.STOCK_OUT,
      quantity: -quantity,
      notes
    })
  }, [addTransaction])

  const recordSale = useCallback((productId, quantity, orderId) => {
    return addTransaction({
      productId,
      type: TRANSACTION_TYPES.SALE,
      quantity: -quantity,
      notes: `Order #${orderId}`,
      orderId
    })
  }, [addTransaction])

  const getProductTransactions = useCallback((productId) => {
    return transactions.filter(t => t.productId === productId)
  }, [transactions])

  const updateSettings = useCallback((updates) => {
    setSettings(prev => ({ ...prev, ...updates }))
  }, [setSettings])

  const value = {
    transactions,
    settings,
    addTransaction,
    stockIn,
    stockOut,
    recordSale,
    getProductTransactions,
    updateSettings
  }

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  )
}
