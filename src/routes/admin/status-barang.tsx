import { createFileRoute } from "@tanstack/react-router"
import StatusBarangAdmin from "@/pages/admin/Status-barang"

export const Route = createFileRoute("/admin/status-barang")({
  component: StatusBarangAdmin,
})