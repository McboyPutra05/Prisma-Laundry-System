import { createFileRoute, redirect } from "@tanstack/react-router"
import CustomerAdmin from "@/pages/admin/Customer"

export const Route = createFileRoute("/admin/customer")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: CustomerAdmin,
})  