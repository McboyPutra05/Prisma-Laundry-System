import { createFileRoute, redirect } from '@tanstack/react-router'
import PembayaranAdmin from '@/pages/admin/Pembayaran'

export const Route = createFileRoute('/admin/pembayaran')({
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
  component: () => <PembayaranAdmin />
})
