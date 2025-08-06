import React from "react";
import { BlogManagement } from "@/components/admin/blog-management";
import { ProtectedRoute } from "@/components/auth/protected-route";

export default function BlogPage() {
  return (
    <ProtectedRoute requiredPermissions={["blog.read"]}>
      <BlogManagement />
    </ProtectedRoute>
  );
}
