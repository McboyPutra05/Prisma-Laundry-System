import { createFileRoute } from '@tanstack/react-router'
import TagihanRinci from '@/pages/admin/TagihanRinci'

export const Route = createFileRoute('/admin/tagihan/$customerId')({
  component: TagihanRinci,
})