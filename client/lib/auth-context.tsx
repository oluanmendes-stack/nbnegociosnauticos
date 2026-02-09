import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import type { User } from "@shared/api";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (
    email: string,
    name: string,
    password: string,
    cpf: string,
    address: {
      street: string;
      number: string;
      complement?: string;
      city: string;
      state: string;
      zipCode: string;
    },
    phone?: string,
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        // Ensure all required fields exist
        if (
          parsedUser.id &&
          parsedUser.email &&
          parsedUser.name &&
          parsedUser.cpf !== undefined &&
          parsedUser.address !== undefined
        ) {
          setUser(parsedUser);
        } else {
          // User object is invalid, clear it
          localStorage.removeItem("user");
        }
      } catch (error) {
        console.error("Failed to parse stored user:", error);
        localStorage.removeItem("user");
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Check for admin credentials
      if (email === "admin@admin" && password === "admin1234") {
        const adminUser: User = {
          id: "admin-user-001",
          email: "admin@admin",
          name: "Administrador",
          cpf: "00000000000",
          address: {
            street: "Rua Admin",
            number: "1",
            city: "Manaus",
            state: "AM",
            zipCode: "69000000",
          },
          createdAt: new Date().toISOString(),
          isAdmin: true,
        };
        setUser(adminUser);
        localStorage.setItem("user", JSON.stringify(adminUser));
        return;
      }

      // Simulate API call for regular users
      // In production, this would validate against a backend
      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name: email.split("@")[0],
        cpf: "00000000000", // Placeholder - in production, retrieved from backend
        address: {
          street: "",
          number: "",
          city: "",
          state: "",
          zipCode: "",
        },
        createdAt: new Date().toISOString(),
        isAdmin: false,
      };

      setUser(mockUser);
      localStorage.setItem("user", JSON.stringify(mockUser));
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    email: string,
    name: string,
    password: string,
    cpf: string,
    address: {
      street: string;
      number: string;
      complement?: string;
      city: string;
      state: string;
      zipCode: string;
    },
    phone?: string,
  ) => {
    setLoading(true);
    try {
      // Simulate API call
      // In production, this would create a new user in the backend
      const newUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        name,
        phone,
        cpf,
        address,
        createdAt: new Date().toISOString(),
        isAdmin: false,
      };

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("favorites");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
