import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Link } from "@tanstack/react-router"

export default function Login() {
  return (
    <div className="min-h-screen bg-[#F4F6FA] flex flex-col md:flex-row">

      {/* LEFT SECTION */}
      <div className="w-full md:w-1/2 flex flex-col justify-between px-8 pt-10 md:px-16 lg:px-24">

        <div className="max-w-[420px] w-full">

          {/* LOGO */}
          <div className="flex items-center gap-3 mb-10">
            <img
              src="/images/logo-pl-blue.png"
              alt="Prisma Laundry"
              className="w-9 h-auto object-contain"
            />
            <span className="text-[18px] font-semibold text-gray-800 tracking-wide">
              Prisma Laundry
            </span>
          </div>

          {/* TITLE */}
          <div className="mb-8">
            <h1 className="text-[30px] md:text-[36px] font-bold text-[#284A96] mb-3">
              Selamat Datang
            </h1>

            <p className="text-[14px] text-gray-600 leading-relaxed">
              Silahkan login menggunakan no.WA anda, dan password yang sudah
              diberikan pada WA anda. Mohon untuk cek berkala No.Wa anda untuk
              mendapatkan PASSWORD
            </p>
          </div>

          {/* FORM */}
          <div className="flex flex-col gap-6">

            {/* NO WA */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Masukkan No.WA <span className="text-red-500">*</span>
              </label>

              <Input
                placeholder="No. WA"
                className="h-[52px] rounded-full bg-[#EEF2F8] border border-[#284A96] placeholder:text-[#7C93BA]"
              />
            </div>

            {/* PASSWORD */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-gray-700">
                Masukkan Password <span className="text-red-500">*</span>
              </label>

              <Input
                type="password"
                placeholder="Password"
                className="h-[52px] rounded-full bg-[#EEF2F8] border border-[#284A96] placeholder:text-[#7C93BA]"
              />
            </div>

          </div>

          {/* BUTTON LOGIN */}
          <div className="mt-10">
            <Button className="w-full h-[54px] rounded-full bg-[#284A96] hover:bg-[#1f3c7a] text-white text-[16px] font-semibold">
              Login
            </Button>
          </div>

          {/* HELP TEXT */}
          <div className="mt-5 text-center md:text-left">
            <p className="text-[13px] text-gray-500">
              Belum dapat pesan?{" "}
              <span className="font-semibold underline cursor-pointer hover:text-black">
                Klik disini!
              </span>
            </p>
          </div>

        </div>

      </div>

      {/* RIGHT ILLUSTRATION */}
      <div className="w-full md:w-1/2 flex items-end justify-center pt-10 md:pt-0">

        <img
          src="/images/login-illustration.png"
          alt="Login Illustration"
          className="w-[85%] md:w-[70%] max-w-[460px] object-contain"
        />

      </div>

    </div>
  )
}