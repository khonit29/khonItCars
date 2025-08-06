import React from "react";
import { MuseumManagement } from "../../components/admin/museum-management";
import { ProtectedRoute } from "../../components/auth/protected-route";

export default function MuseumPage() {
  return (
    <ProtectedRoute requiredPermissions={["museum.read"]}>
      <MuseumManagement />
    </ProtectedRoute>
  );
}
