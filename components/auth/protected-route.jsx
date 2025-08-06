"use client"

import React, { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "./auth-provider"
import { Loader2 } from "lucide-react"

export function ProtectedRoute({
  children,
  requiredPermissions = [],
  requiredRoles = [],
  fallback,
}) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/admin/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-emerald-600" />
          <p className="text-gray-600">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Check required roles
  if (requiredRoles.length > 0) {
    const hasRequiredRole = requiredRoles.some((role) => user.role === role)
    if (!hasRequiredRole) {
      return (
        fallback || (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Ruxsat Yo'q</h1>
              <p className="text-gray-600">Bu sahifaga kirish uchun sizda ruxsat yo'q.</p>
            </div>
          </div>
        )
      )
    }
  }

  // Check required permissions
  if (requiredPermissions.length > 0) {
    const hasAllPermissions = requiredPermissions.every((permission) =>
      user.permissions.includes(permission)
    )
    if (!hasAllPermissions) {
      return (
        fallback || (
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Ruxsat Yo'q</h1>
              <p className="text-gray-600">Bu amalni bajarish uchun sizda ruxsat yo'q.</p>
            </div>
          </div>
        )
      )
    }
  }

  return <>{children}</>
}
