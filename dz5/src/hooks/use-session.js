import { create } from 'zustand'

export const useSession = create((set) => ({
  isAuthenticate: Boolean(localStorage.getItem('token')), 
  user: null,

  setAuthenticate: (bool) => set({ isAuthenticate: bool }),
  setUser: (user) => set({ user }),
  clear: () => set({ isAuthenticate: false, user: null }),
}))