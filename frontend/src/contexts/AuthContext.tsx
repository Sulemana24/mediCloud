import React, { createContext, useContext, useState, ReactNode } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string) => {
    const mockUser: User = {
      id: "1",
      name: "Dr. Iddrisu Sulemana",
      email,
      role: "admin",
      pharmacyName: "Simdi Pharmacy",
    };
    setUser(mockUser);
  };

  const signup = async (email: string, password: string) => {
    const newUser: User = {
      id: "2",
      name: "New User",
      email,
      role: "admin",
      pharmacyName: "Simdi Pharmacy",
    };
    setUser(newUser);
  };

  const resetPassword = async (email: string) => {
    // ⚠️ This is mock logic — replace with your real reset password API call
    return new Promise<void>((resolve) => {
      console.log(`Sending password reset email to ${email}`);
      setTimeout(() => resolve(), 1000);
    });
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, isAuthenticated, resetPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
};
