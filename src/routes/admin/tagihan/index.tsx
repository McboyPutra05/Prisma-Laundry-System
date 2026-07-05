import { createFileRoute, redirect } from "@tanstack/react-router"
import TagihanAdmin from "@/pages/admin/Tagihan"

export const Route = createFileRoute("/admin/tagihan/")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: TagihanAdmin,
})