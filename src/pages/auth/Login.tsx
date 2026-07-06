import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "@tanstack/react-router";

export default function Login() {
  const navigate = useNavigate();

  const [noWa, setNoWa] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!noWa || !password) {
      setError("No WA dan Password wajib diisi");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: noWa,
          password: password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login gagal");
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("userName", data.user.name);
      localStorage.setItem("userId", data.user.id.toString());
      localStorage.setItem("userRole", data.user.role);

      const role = data.user.role;

      if (role === "admin") {
        navigate({ to: "/admin/dashboard" });
      } else if (role === "petugas") {
        navigate({ to: "/petugas/dashboard" });
      } else {
        navigate({ to: "/customer/home" });
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Terjadi kesalahan yang tidak terduga");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex flex-col justify-between px-8 pt-10 md:px-16 lg:px-24">
        <div className="max-w-[420px] w-full">
          <div className="flex items-center mb-10">
            <img
              src="/images/Logo-PL.png"
              alt="Prisma Laundry"
              className="w-20 h-auto object-contain"
            />
            <span className="text-[18px] font-bold text-gray-800 tracking-wide">
              Prisma Laundry
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-[30px] md:text-[36px] font-bold text-[#284A96] mb-3">
              Selamat Datang
            </h1>

            <p className="text-[14px] text-gray-600 leading-relaxed">
              Silahkan login menggunakan no.WA anda dan password dari WhatsApp
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Masukkan No.WA <span className="text-red-500">*</span>
              </label>

              <Input
                value={noWa}
                onChange={(e) => setNoWa(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="h-[52px] rounded-full bg-[#EEF2F8] border border-[#284A96]"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Masukkan Password <span className="text-red-500">*</span>
              </label>

              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="h-[52px] rounded-full bg-[#EEF2F8] border border-[#284A96]"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm mt-4">{error}</p>}

          <div className="mt-10">
            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full h-[54px] rounded-full bg-[#284A96] text-white"
            >
              {loading ? "Loading..." : "Login"}
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-20">
        <img
          src="/images/icon-login.png"
          alt="Login Illustration"
          className="w-[90%] md:w-[95%] max-w-full"
        />
      </div>
    </div>
  );
}
