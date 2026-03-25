import { createFileRoute } from "@tanstack/react-router";
import HomeCustomer from "@/pages/customer/Beranda";

export const Route = createFileRoute("/customer/home")({
  component: HomeCustomer,
});
