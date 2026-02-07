import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { initialProducts } from '../data/initialProducts'
import { generateId } from '../utils/helpers'

export const ProductContext = createContext()

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useLocalStorage(
    STORAGE_KEYS.PRODUCTS,
    initialProducts
  )

  const createProduct = useCallback((productData) => {
    const newProduct = {
      id: generateId(),
      ...productData,
      createdAt: new Date().toISOString()
    }
    setProducts(prev => [...prev, newProduct])
    return newProduct
  }, [setProducts])

  const updateProduct = useCallback((id, updates) => {
    setProducts(prev =>
      prev.map(product => 
        product.id === id ? { ...product, ...updates } : product
      )
    )
  }, [setProducts])

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(product => product.id !== id))
  }, [setProducts])

  const getProduct = useCallback((id) => {
    return products.find(product => product.id === id)
  }, [products])

  const updateStock = useCallback((id, quantity) => {
    setProducts(prev =>
      prev.map(product =>
        product.id === id
          ? { ...product, stock: Math.max(0, product.stock + quantity) }
          : product
      )
    )
  }, [setProducts])

  const getLowStockProducts = useCallback(() => {
    return products.filter(p => 
      p.status === 'active' && p.stock <= (p.lowStockThreshold || 10)
    )
  }, [products])

  const getActiveProducts = useCallback(() => {
    return products.filter(p => p.status === 'active')
  }, [products])

  const value = {
    products,
    createProduct,
    updateProduct,
    deleteProduct,
    getProduct,
    updateStock,
    getLowStockProducts,
    getActiveProducts
  }

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}
