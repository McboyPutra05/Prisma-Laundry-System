import { createFileRoute, redirect } from "@tanstack/react-router"
import DaftarBarangCustomer from "@/pages/customer/Daftar-barang"

export const Route = createFileRoute("/customer/daftar_barang")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: DaftarBarangCustomer,
})