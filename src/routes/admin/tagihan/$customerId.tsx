import { createFileRoute, redirect } from '@tanstack/react-router'
import TagihanRinci from '@/pages/admin/TagihanRinci'

export const Route = createFileRoute('/admin/tagihan/$customerId')({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: TagihanRinci,
})