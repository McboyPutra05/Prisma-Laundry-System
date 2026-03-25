import { createFileRoute } from "@tanstack/react-router"
import DaftarBarangCustomer from "@/pages/customer/Daftar-barang"

export const Route = createFileRoute("/customer/daftar_barang")({
  component: DaftarBarangCustomer,
})