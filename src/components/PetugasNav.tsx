import { Link, useNavigate } from '@tanstack/react-router'
import { Home, Package, Wallet, LogOut } from "lucide-react"

export function PetugasNav() {
  const navigate = useNavigate()
  const bgBlue = "#2F56A6"

  return (
    <>
      <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-50 shadow-2xl" style={{ backgroundColor: bgBlue }}>
        
        {/* Logo & Brand */}
        <div className="p-6 flex items-center gap-2 border-b border-white/10">
          <img src="/images/Logo-PL.png" alt="Prisma Laundry Logo" className="w-16 h-16 object-contain bg-white rounded-full" />
          <span className="text-white font-bold text-lg">Prisma Laundry</span>
        </div>
        
        {/* Menu Links */}
        <div className="flex flex-col gap-2 p-4 mt-4">

          <Link 
            to="/petugas/dashboard"
            activeOptions={{ exact: true }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10 font-bold" }}
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5 font-medium" }}
          >
            <Home size={20} strokeWidth={2.5} />
            <span className="text-[14px]">Beranda</span>
          </Link>

          {/* MENU DAFTAR BARANG */}
          <Link 
            to="/petugas/daftar_barang"
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10 font-bold" }}
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5 font-medium" }}
          >
            <Package size={20} strokeWidth={2.5} />
            <span className="text-[14px]">Daftar Barang</span>
          </Link>

          {/* MENU PENGELUARAN */}
          <Link 
            to="/petugas/pengeluaran"
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10 font-bold" }}
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5 font-medium" }}
          >
            <Wallet size={20} strokeWidth={2.5} />
            <span className="text-[14px]">Pengeluaran</span>
          </Link>

        </div>

        <div className="mt-auto p-4 border-t border-white/10">
          <button
            onClick={() => {
              localStorage.clear()
              navigate({ to: "/login" })
            }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors text-red-200 hover:text-white hover:bg-red-500/20 font-bold text-[14px] w-full"
          >
            <LogOut size={20} strokeWidth={2.5} />
            <span>Keluar</span>
          </button>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 text-white flex justify-around py-3 md:hidden rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50" style={{ backgroundColor: bgBlue }}>
        <Link 
          to="/petugas/dashboard"
          activeOptions={{ exact: true }}
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <Home size={22} />
          <span className="text-[11px] font-bold">Beranda</span>
        </Link>

        <Link 
          to="/petugas/daftar_barang"
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <Package size={22} />
          <span className="text-[11px] font-bold">Daftar Barang</span>
        </Link>

        <Link 
          to="/petugas/pengeluaran"
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <Wallet size={22} />
          <span className="text-[11px] font-bold">Pengeluaran</span>
        </Link>

      </div>
    </>
  )
}
