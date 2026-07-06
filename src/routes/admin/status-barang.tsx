import { createFileRoute, redirect } from "@tanstack/react-router"
import StatusBarangAdmin from "@/pages/admin/Status-barang"

export const Route = createFileRoute("/admin/status-barang")({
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
  component: StatusBarangAdmin,
})
