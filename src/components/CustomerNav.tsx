import { Link } from '@tanstack/react-router'
import { Home, Package, FileText } from "lucide-react"

export function CustomerNav() {
  const bgBlue = "#2F56A6"

  return (
    <>
      {/* =========================================
          SIDEBAR (UNTUK DESKTOP) 
      ========================================= */}
      <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-50 shadow-2xl" style={{ backgroundColor: bgBlue }}>
        <div className="p-6 flex items-center gap-3 border-b border-white/10">
          <div className="bg-white p-2 rounded-full">
            <img src="/images/logo-pl-blue.png" alt="Logo" className="w-8 h-8 object-contain" />
          </div>
          <span className="text-white font-bold text-lg">Prisma Laundry</span>
        </div>
        
        <div className="flex flex-col gap-2 p-4 mt-4">
          
          {/* MENU BERANDA */}
          <Link 
            to="/customer/home" // <-- Arahkan ke rute beranda kamu
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10" }} // Otomatis aktif saat URL = /beranda
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5" }}
          >
            <Home size={20} strokeWidth={2.5} />
            <span className="font-semibold text-sm">Beranda</span>
          </Link>

          <Link 
            to="/customer/daftar_barang"
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10" }}
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5" }}
          >
            <Package size={20} strokeWidth={2.5} />
            <span className="font-semibold text-sm">Daftar Barang</span>
          </Link>

          <Link 
            to="/customer/tagihan" 
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10" }}
            inactiveProps={{ className: "text-white/80 hover:text-white hover:bg-white/5" }}
          >
            <FileText size={20} strokeWidth={2.5} />
            <span className="font-semibold text-sm">Tagihan</span>
          </Link>
        </div>
      </div>

      {/* =========================================
          BOTTOM NAV (UNTUK MOBILE) 
      ========================================= */}
      <div className="fixed bottom-0 left-0 right-0 text-white flex justify-around py-3 md:hidden rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50" style={{ backgroundColor: bgBlue }}>
        
        {/* MENU BERANDA MOBILE */}
        <Link 
          to="/customer/home" // <-- Arahkan ke rute beranda kamu
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <Home size={22} />
          <span className="text-[11px] font-bold">Beranda</span>
        </Link>

        <Link 
          to="/customer/daftar_barang"
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <Package size={22} />
          <span className="text-[11px] font-bold">Daftar Barang</span>
        </Link>

        <Link 
          to="/customer/tagihan"
          className="flex flex-col items-center gap-1 cursor-pointer transition-colors"
          activeProps={{ className: "text-[#FACC15] [&>svg]:stroke-[2.5px]" }} 
          inactiveProps={{ className: "text-white/80 hover:text-white [&>svg]:stroke-[2px]" }}
        >
          <FileText size={22} />
          <span className="text-[11px] font-bold">Tagihan</span>
        </Link>
      </div>
    </>
  )
}