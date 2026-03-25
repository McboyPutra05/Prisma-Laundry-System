import { createFileRoute } from "@tanstack/react-router"
import PengeluaranPetugas from "@/pages/petugas/pengeluaran"

export const Route = createFileRoute("/petugas/pengeluaran")({
  component: PengeluaranPetugas,
})