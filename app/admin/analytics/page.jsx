import React from "react";
import { AnalyticsPage } from "@/components/admin/analytics-page";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function Analytics() {
  return (
    <ProtectedRoute requiredPermissions={["analytics.read"]}>
      <AnalyticsPage />
    </ProtectedRoute>
  );
}
