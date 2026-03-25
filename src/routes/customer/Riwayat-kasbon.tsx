import { createFileRoute } from "@tanstack/react-router"
import RiwayatKasbonCustomer from "@/pages/customer/Riwayat-kasbon"

// PASTIKAN HURUF KECIL DAN PAKAI UNDERSCORE:
export const Route = createFileRoute("/customer/Riwayat-kasbon")({
  component: RiwayatKasbonCustomer,
})