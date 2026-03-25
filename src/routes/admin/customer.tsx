import { createFileRoute } from "@tanstack/react-router"
import CustomerAdmin from "@/pages/admin/Customer"

export const Route = createFileRoute("/admin/customer")({
  component: CustomerAdmin,
})  