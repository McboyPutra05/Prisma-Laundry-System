import { createFileRoute, redirect } from "@tanstack/react-router"
import DashboardPetugas from "@/pages/petugas/Dashboard"

export const Route = createFileRoute("/petugas/dashboard")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("userRole")
    if (!token) {
      throw redirect({ to: "/login" })
    }
    if (role !== "petugas") {
      if (role === "admin") throw redirect({ to: "/admin/dashboard" })
      throw redirect({ to: "/customer/home" })
    }
  },
  component: DashboardPetugas,
})
