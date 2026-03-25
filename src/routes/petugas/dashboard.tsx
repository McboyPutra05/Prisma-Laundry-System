import { createFileRoute } from "@tanstack/react-router"
import DashboardPetugas from "@/pages/petugas/Dashboard"

export const Route = createFileRoute("/petugas/dashboard")({
  component: DashboardPetugas,
})