import { createFileRoute, redirect } from "@tanstack/react-router"
import TagihanCustomer from "@/pages/customer/Tagihan"

export const Route = createFileRoute("/customer/tagihan")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("userRole")
    if (!token) {
      throw redirect({ to: "/login" })
    }
    if (role !== "customer") {
      if (role === "admin") throw redirect({ to: "/admin/dashboard" })
      if (role === "petugas") throw redirect({ to: "/petugas/dashboard" })
      throw redirect({ to: "/login" })
    }
  },
  component: TagihanCustomer,
})
