import { createFileRoute, redirect } from "@tanstack/react-router"
import DashboardPetugas from "@/pages/petugas/Dashboard"

export const Route = createFileRoute("/petugas/dashboard")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: DashboardPetugas,
})