"use client"

import React from "react"
import { useAuth } from "./auth-provider"

export function RoleGuard({ children, requiredPermissions = [], requiredRoles = [], fallback = null }) {
  const { user, hasPermission, hasRole } = useAuth()

  if (!user) {
    return fallback
  }

  // Check role permissions
  if (requiredRoles.length > 0) {
    const hasRequiredRole = hasRole(requiredRoles)
    if (!hasRequiredRole) {
      return fallback
    }
  }

  // Check specific permissions
  if (requiredPermissions.length > 0) {
    const hasAllPermissions = requiredPermissions.every((permission) => hasPermission(permission))
    if (!hasAllPermissions) {
      return fallback
    }
  }

  return <>{children}</>
}
