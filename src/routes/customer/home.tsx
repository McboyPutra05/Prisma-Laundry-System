import { createFileRoute, redirect } from "@tanstack/react-router";
import HomeCustomer from "@/pages/customer/Beranda";

export const Route = createFileRoute("/customer/home")({
  beforeLoad: () => {
    const token = localStorage.getItem("token")
    if (!token) {
      throw redirect({ to: "/login" })
    }
  },
  component: HomeCustomer,
});
