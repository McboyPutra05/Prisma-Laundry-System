import { createFileRoute } from "@tanstack/react-router"
import ObatAdmin from "@/pages/admin/Obat"

export const Route = createFileRoute("/admin/obat")({
  component: ObatAdmin,
})