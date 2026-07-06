import { createFileRoute, redirect } from "@tanstack/react-router"
import ObatAdmin from "@/pages/admin/Obat"

export const Route = createFileRoute("/admin/obat")({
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
  component: ObatAdmin,
})
