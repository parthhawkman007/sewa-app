"use client"

import { toast } from "sonner"

export type UserRole = "citizen" | "ngo" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  organization?: string
  phone?: string
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (userData: SignupData) => Promise<boolean>
  logout: () => void
  isAuthenticated: boolean
}

interface SignupData {
  email: string
  password: string
  name: string
  role: UserRole
  organization?: string
  phone?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user database for demonstration
const mockUsers: Map<string, { password: string; user: User }> = new Map([
  [
    "admin@resourceflow.io",
    {
      password: "admin123",
      user: {
        id: "1",
        email: "admin@resourceflow.io",
        name: "System Admin",
        role: "admin",
        organization: "ResourceFlow HQ",
        createdAt: new Date("2024-01-01"),
      },
    },
  ],
  [
    "ngo@helpinghands.org",
    {
      password: "ngo123",
      user: {
        id: "2",
        email: "ngo@helpinghands.org",
        name: "Sarah Johnson",
        role: "ngo",
        organization: "Helping Hands Foundation",
        createdAt: new Date("2024-03-15"),
      },
    },
  ],
  [
    "citizen@example.com",
    {
      password: "citizen123",
      user: {
        id: "3",
        email: "citizen@example.com",
        name: "John Doe",
        role: "citizen",
        phone: "+1 555-0123",
        createdAt: new Date("2024-06-01"),
      },
    },
  ],
])

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing session
    const storedUser = localStorage.getItem("resourceflow_user")
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser)
        setUser({
          ...parsed,
          createdAt: new Date(parsed.createdAt),
        })
      } catch {
        localStorage.removeItem("resourceflow_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const userData = mockUsers.get(email.toLowerCase())
    
    if (userData && userData.password === password) {
      setUser(userData.user)
      localStorage.setItem("resourceflow_user", JSON.stringify(userData.user))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const signup = async (data: SignupData): Promise<boolean> => {
    setIsLoading(true)
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Check if user already exists
    if (mockUsers.has(data.email.toLowerCase())) {
      setIsLoading(false)
      return false
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      email: data.email,
      name: data.name,
      role: data.role,
      organization: data.organization,
      phone: data.phone,
      createdAt: new Date(),
    }

    mockUsers.set(data.email.toLowerCase(), {
      password: data.password,
      user: newUser,
    })

    setUser(newUser)
    localStorage.setItem("resourceflow_user", JSON.stringify(newUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("resourceflow_user")
    toast.success("Logged out successfully", {
      description: "You have been logged out of your account.",
      duration: 3000,
    })
    router.push("/")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

// Role-based route protection utility
export function getRedirectPath(role: UserRole): string {
  switch (role) {
    case "admin":
      return "/admin"
    case "ngo":
      return "/operations"
    case "citizen":
      return "/citizen"
    default:
      return "/"
  }
}

// Check if user can access a route
export function canAccessRoute(role: UserRole | undefined, path: string): boolean {
  if (!role) return false
  
  const adminOnlyRoutes = ["/admin"]
  const ngoOnlyRoutes = ["/operations"]
  const citizenOnlyRoutes = ["/citizen"]
  
  if (adminOnlyRoutes.some(route => path.startsWith(route))) {
    return role === "admin"
  }
  
  if (ngoOnlyRoutes.some(route => path.startsWith(route))) {
    return role === "ngo" || role === "admin"
  }
  
  if (citizenOnlyRoutes.some(route => path.startsWith(route))) {
    return role === "citizen" || role === "admin"
  }
  
  return true
}
