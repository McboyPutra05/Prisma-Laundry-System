import { createFileRoute } from "@tanstack/react-router"
import TagihanCustomer from "@/pages/customer/Tagihan"

export const Route = createFileRoute("/customer/tagihan")({
  component: TagihanCustomer,
})