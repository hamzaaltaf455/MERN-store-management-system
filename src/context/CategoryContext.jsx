import { createContext, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { initialCategories } from '../data/initialCategories'
import { generateId } from '../utils/helpers'

export const CategoryContext = createContext()

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useLocalStorage(
    STORAGE_KEYS.CATEGORIES,
    initialCategories
  )

  const createCategory = useCallback((categoryData) => {
    const newCategory = {
      id: generateId(),
      ...categoryData,
      createdAt: new Date().toISOString()
    }
    setCategories(prev => [...prev, newCategory])
    return newCategory
  }, [setCategories])

  const updateCategory = useCallback((id, updates) => {
    setCategories(prev =>
      prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat)
    )
  }, [setCategories])

  const deleteCategory = useCallback((id) => {
    setCategories(prev => prev.filter(cat => cat.id !== id))
  }, [setCategories])

  const getCategory = useCallback((id) => {
    return categories.find(cat => cat.id === id)
  }, [categories])

  const value = {
    categories,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategory
  }

  return (
    <CategoryContext.Provider value={value}>
      {children}
    </CategoryContext.Provider>
  )
}
