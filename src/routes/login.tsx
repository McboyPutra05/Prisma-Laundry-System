import { createFileRoute, redirect } from "@tanstack/react-router"
import Login from "../pages/auth/Login"

export const Route = createFileRoute("/login")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("userRole")
    if (token && role) {
      if (role === "admin") throw redirect({ to: "/admin/dashboard" })
      if (role === "petugas") throw redirect({ to: "/petugas/dashboard" })
      throw redirect({ to: "/customer/home" })
    }
  },
  component: Login,
})
