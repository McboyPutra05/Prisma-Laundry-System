import { createFileRoute, redirect } from "@tanstack/react-router"
import ObatAdmin from "@/pages/admin/Obat"

export const Route = createFileRoute("/admin/obat")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: ObatAdmin,
})