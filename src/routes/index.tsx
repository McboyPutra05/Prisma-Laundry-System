import { createFileRoute } from "@tanstack/react-router"
import Onboarding from "@/pages/public/Onboarding"

export const Route = createFileRoute("/")({
  component: Onboarding,
})