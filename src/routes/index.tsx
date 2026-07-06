import { createFileRoute, redirect } from "@tanstack/react-router"
import Onboarding from "@/pages/public/Onboarding"

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("userRole")
    if (token && role) {
      if (role === "admin") throw redirect({ to: "/admin/dashboard" })
      if (role === "petugas") throw redirect({ to: "/petugas/dashboard" })
      throw redirect({ to: "/customer/home" })
    }
  },
  component: Onboarding,
})
