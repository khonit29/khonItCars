import React from "react";
import { CompanyManagement } from "@/components/admin/company-management";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function CompaniesPage() {
  return (
    <ProtectedRoute requiredPermissions={["companies.read"]}>
      <CompanyManagement />
    </ProtectedRoute>
  );
}
