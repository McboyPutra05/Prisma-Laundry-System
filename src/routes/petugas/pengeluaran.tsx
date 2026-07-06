import { createFileRoute, redirect } from "@tanstack/react-router"
import PengeluaranPetugas from "@/pages/petugas/pengeluaran"

export const Route = createFileRoute("/petugas/pengeluaran")({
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
  component: PengeluaranPetugas,
})
