import { createContext, useState, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { STORAGE_KEYS } from '../utils/constants'
import { users } from '../data/users'

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useLocalStorage(STORAGE_KEYS.AUTH_USER, null)
  const [loading, setLoading] = useState(false)

  const login = useCallback((username, password) => {
    setLoading(true)
    
    // Simulate async login
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = users.find(
          u => u.username === username && u.password === password
        )
        
        if (user) {
          const { password: _, ...userWithoutPassword } = user
          setCurrentUser(userWithoutPassword)
          setLoading(false)
          resolve(userWithoutPassword)
        } else {
          setLoading(false)
          reject(new Error('Invalid username or password'))
        }
      }, 500)
    })
  }, [setCurrentUser])

  const logout = useCallback(() => {
    setCurrentUser(null)
  }, [setCurrentUser])

  const hasPermission = useCallback((permission) => {
    if (!currentUser) return false
    if (currentUser.role === 'admin') return true
    
    // Add permission logic based on role
    const rolePermissions = {
      manager: ['products', 'inventory', 'orders', 'customers', 'reports'],
      cashier: ['orders', 'customers']
    }
    
    return rolePermissions[currentUser.role]?.includes(permission) || false
  }, [currentUser])

  const value = {
    currentUser,
    loading,
    isAuthenticated: !!currentUser,
    login,
    logout,
    hasPermission
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
