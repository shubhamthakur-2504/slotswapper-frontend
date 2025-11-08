import { create } from 'zustand'
import { authApi } from '@/lib/auth'

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  login: async (credentials) => {
    const data = await authApi.login(credentials)
    set({ user: data.data.logedInUser, isAuthenticated: true })
    return data
  },

  register: async (userData) => {
    const data = await authApi.register(userData)
    return data
  },

  logout: async () => {
    await authApi.logout()
    set({ user: null, isAuthenticated: false })
  },

  checkAuth: async () => {
    try {
      const data = await authApi.getUser()
      set({ user: data.data, isAuthenticated: true, isLoading: false })
    } catch (error) {
      set({ user: null, isAuthenticated: false, isLoading: false })
    }
  },
}))
