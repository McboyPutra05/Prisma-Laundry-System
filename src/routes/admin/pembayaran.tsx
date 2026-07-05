import { createFileRoute, redirect } from '@tanstack/react-router'
import PembayaranAdmin from '@/pages/admin/Pembayaran'

export const Route = createFileRoute('/admin/pembayaran')({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: () => <PembayaranAdmin />
})