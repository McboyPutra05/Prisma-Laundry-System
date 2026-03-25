import { createFileRoute } from "@tanstack/react-router"
import DaftarBarangCustomer from "@/pages/petugas/daftar_barang"

export const Route = createFileRoute("/petugas/daftar_barang")({
  component: DaftarBarangCustomer,
})