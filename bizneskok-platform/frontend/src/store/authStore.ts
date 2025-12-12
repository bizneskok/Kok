import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  avatar?: string
  role: 'entrepreneur' | 'investor' | 'admin'
  isVerified: boolean
  subscription?: {
    type: 'free' | 'premium'
    expiresAt: Date
  }
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  token: string | null
  
  // Actions
  login: (email: string, password: string) => Promise<void>
  register: (data: RegisterData) => Promise<void>
  logout: () => Promise<void>
  checkAuth: () => void
  updateProfile: (data: Partial<User>) => void
  setToken: (token: string) => void
}

interface RegisterData {
  email: string
  password: string
  firstName: string
  lastName: string
  role: 'entrepreneur' | 'investor'
  phone?: string
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      token: null,

      login: async (email: string, password: string) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          // Mock user data
          const mockUser: User = {
            id: '1',
            email,
            firstName: 'John',
            lastName: 'Doe',
            role: 'entrepreneur',
            isVerified: true,
            subscription: {
              type: 'premium',
              expiresAt: new Date('2024-12-31')
            }
          }

          const mockToken = 'mock_jwt_token_' + Date.now()
          
          set({
            user: mockUser,
            isAuthenticated: true,
            token: mockToken,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      register: async (data: RegisterData) => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          const mockUser: User = {
            id: Date.now().toString(),
            email: data.email,
            firstName: data.firstName,
            lastName: data.lastName,
            role: data.role,
            isVerified: false,
            subscription: {
              type: 'free',
              expiresAt: new Date('2024-12-31')
            }
          }

          const mockToken = 'mock_jwt_token_' + Date.now()
          
          set({
            user: mockUser,
            isAuthenticated: true,
            token: mockToken,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      logout: async () => {
        set({ isLoading: true })
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 500))
          
          set({
            user: null,
            isAuthenticated: false,
            token: null,
            isLoading: false
          })
        } catch (error) {
          set({ isLoading: false })
          throw error
        }
      },

      checkAuth: () => {
        const state = get()
        if (state.token && state.user) {
          // In real app, verify token with backend
          set({ isAuthenticated: true })
        } else {
          set({ isAuthenticated: false })
        }
      },

      updateProfile: (data: Partial<User>) => {
        const state = get()
        if (state.user) {
          set({
            user: { ...state.user, ...data }
          })
        }
      },

      setToken: (token: string) => {
        set({ token })
      }
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated, 
        token: state.token 
      })
    }
  )
)