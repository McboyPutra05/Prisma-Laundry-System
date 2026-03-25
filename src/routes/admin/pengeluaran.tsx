import { createFileRoute } from "@tanstack/react-router"
import PengeluaranAdmin from "@/pages/admin/Pengeluaran"

export const Route = createFileRoute("/admin/pengeluaran")({
  component: PengeluaranAdmin,
})