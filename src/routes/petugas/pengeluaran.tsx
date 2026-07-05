import { createFileRoute, redirect } from "@tanstack/react-router"
import PengeluaranPetugas from "@/pages/petugas/pengeluaran"

export const Route = createFileRoute("/petugas/pengeluaran")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: PengeluaranPetugas,
})