import { create } from "zustand"
import { persist } from "zustand/middleware"

// Define the interface for the store
interface AuthState {
  user: string | null
  name: string | null
  email: string | null
  mobile: string | null
  address: string | null
  login: (name: string, email: string, mobile: string, address: string) => void
  logout: () => void
}

// Create the Zustand store with persistence
const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      name: null,
      email: null,
      mobile: null,
      address: null,

      // login function
      login: (name: string, email: string, mobile: string, address: string) => 
        set({ user: name, name, email, mobile, address }),

      // logout function
      logout: () => set({ user: null, name: null, email: null, mobile: null, address: null }),
    }),
    {
      name: "auth-storage", // localStorage key
    }
  )
)

export default useAuthStore