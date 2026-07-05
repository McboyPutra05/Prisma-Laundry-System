import { createFileRoute, redirect } from "@tanstack/react-router"
import DaftarBarangCustomer from "@/pages/petugas/daftar_barang"

export const Route = createFileRoute("/petugas/daftar_barang")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: DaftarBarangCustomer,
})