import React from "react";
import { UserManagement } from "../../components/admin/user-management";
import { ProtectedRoute } from "../../components/auth/protected-route";

export default function UsersPage() {
  return (
    <ProtectedRoute requiredPermissions={["users.read"]}>
      <UserManagement />
    </ProtectedRoute>
  );
}
