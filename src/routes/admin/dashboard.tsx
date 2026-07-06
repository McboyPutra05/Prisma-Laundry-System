import { createFileRoute, redirect } from "@tanstack/react-router"
import AdminDashboard from "@/pages/admin/Dashboard"

export const Route = createFileRoute("/admin/dashboard")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("userRole")
    if (!token) {
      throw redirect({ to: "/login" })
    }
    if (role !== "admin") {
      if (role === "petugas") throw redirect({ to: "/petugas/dashboard" })
      throw redirect({ to: "/customer/home" })
    }
  },
  component: AdminDashboard,
})
