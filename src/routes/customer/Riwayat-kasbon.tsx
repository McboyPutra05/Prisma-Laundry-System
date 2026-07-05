import { createFileRoute, redirect } from "@tanstack/react-router"
import RiwayatKasbonCustomer from "@/pages/customer/Riwayat-kasbon"

// PASTIKAN HURUF KECIL DAN PAKAI UNDERSCORE:
export const Route = createFileRoute("/customer/Riwayat-kasbon")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: RiwayatKasbonCustomer,
})