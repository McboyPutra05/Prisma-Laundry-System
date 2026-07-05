import { createFileRoute, redirect } from "@tanstack/react-router"
import AdminDashboard from "@/pages/admin/Dashboard"

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: AdminDashboard,
})