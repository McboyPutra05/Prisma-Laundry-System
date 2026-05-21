import { createFileRoute } from '@tanstack/react-router'
import PembayaranAdmin from '@/pages/admin/Pembayaran'

export const Route = createFileRoute('/admin/pembayaran')({
  component: () => <PembayaranAdmin />
})