import { createFileRoute, redirect } from "@tanstack/react-router"
import StatusBarangAdmin from "@/pages/admin/Status-barang"

export const Route = createFileRoute("/admin/status-barang")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: StatusBarangAdmin,
})