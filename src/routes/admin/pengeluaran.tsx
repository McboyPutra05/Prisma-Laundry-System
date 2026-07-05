import { createFileRoute, redirect } from "@tanstack/react-router"
import PengeluaranAdmin from "@/pages/admin/Pengeluaran"

export const Route = createFileRoute("/admin/pengeluaran")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: PengeluaranAdmin,
})