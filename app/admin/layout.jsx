import React from "react";
import { AdminSidebar } from "../../components/admin/admin-sidebar";
import { AdminHeader } from "../../components/admin/admin-header";
import { AuthProvider } from "../../components/auth/auth-provider";
import { ProtectedRoute } from "../../components/auth/protected-route";

export default function AdminLayout({ children }) {
  return (
    <AuthProvider>
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <AdminSidebar />
          <div className="lg:pl-64">
            <AdminHeader />
            <main className="p-6">{children}</main>
          </div>
        </div>
      </ProtectedRoute>
    </AuthProvider>
  );
}
