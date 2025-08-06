import React from "react";
import { CarManagement } from "@/components/admin/car-management";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function CarsPage() {
  return (
    <ProtectedRoute requiredPermissions={["cars.read"]}>
      <CarManagement />
    </ProtectedRoute>
  );
}
