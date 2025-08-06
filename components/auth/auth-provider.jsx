"use client"

import React, { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext(undefined)

// Mock users database
const mockUsers = {
  "admin@khonitcars.uz": {
    password: "admin123",
    user: {
      id: "1",
      name: "Super Admin",
      email: "admin@khonitcars.uz",
      role: "super_admin",
      avatar: "/placeholder.svg?height=40&width=40",
      permissions: [
        "users.read",
        "users.write",
        "users.delete",
        "cars.read",
        "cars.write",
        "cars.delete",
        "companies.read",
        "companies.write",
        "companies.delete",
        "museum.read",
        "museum.write",
        "museum.delete",
        "blog.read",
        "blog.write",
        "blog.delete",
        "analytics.read",
        "settings.read",
        "settings.write",
      ],
    },
  },
  "manager@khonitcars.uz": {
    password: "manager123",
    user: {
      id: "2",
      name: "Content Manager",
      email: "manager@khonitcars.uz",
      role: "admin",
      avatar: "/placeholder.svg?height=40&width=40",
      permissions: [
        "users.read",
        "cars.read",
        "cars.write",
        "companies.read",
        "museum.read",
        "museum.write",
        "blog.read",
        "blog.write",
        "analytics.read",
      ],
    },
  },
  "dealer@mercedes-tashkent.uz": {
    password: "dealer123",
    user: {
      id: "3",
      name: "Mercedes Dealer",
      email: "dealer@mercedes-tashkent.uz",
      role: "dealer",
      avatar: "/placeholder.svg?height=40&width=40",
      permissions: ["cars.read", "cars.write", "analytics.read"],
      company: {
        id: "1",
        name: "Mercedes-Benz Toshkent",
        type: "dealer",
      },
    },
  },
  "moderator@khonitcars.uz": {
    password: "mod123",
    user: {
      id: "4",
      name: "Content Moderator",
      email: "moderator@khonitcars.uz",
      role: "moderator",
      avatar: "/placeholder.svg?height=40&width=40",
      permissions: ["users.read", "cars.read", "blog.read", "blog.write", "museum.read"],
    },
  },
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem("khonitcars_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        localStorage.removeItem("khonitcars_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email, password) => {
    setIsLoading(true)

    await new Promise((resolve) => setTimeout(resolve, 1000))

    const userRecord = mockUsers[email]
    if (userRecord && userRecord.password === password) {
      setUser(userRecord.user)
      localStorage.setItem("khonitcars_user", JSON.stringify(userRecord.user))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("khonitcars_user")
  }

  const hasPermission = (permission) => {
    if (!user) return false
    return user.permissions.includes(permission)
  }

  const hasRole = (role) => {
    if (!user) return false
    if (Array.isArray(role)) {
      return role.includes(user.role)
    }
    return user.role === role
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isLoading,
        hasPermission,
        hasRole,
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
