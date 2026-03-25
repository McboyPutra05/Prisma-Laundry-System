import { createFileRoute } from "@tanstack/react-router"
import TagihanAdmin from "@/pages/admin/Tagihan"

export const Route = createFileRoute("/admin/tagihan/")({
  component: TagihanAdmin,
})