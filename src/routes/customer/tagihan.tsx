import { createFileRoute, redirect } from "@tanstack/react-router"
import TagihanCustomer from "@/pages/customer/Tagihan"

export const Route = createFileRoute("/customer/tagihan")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: TagihanCustomer,
})