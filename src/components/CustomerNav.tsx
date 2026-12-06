import { Link, useNavigate } from '@tanstack/react-router'
import { Home, Package, FileText, LogOut } from "lucide-react"

export function CustomerNav() {
  const navigate = useNavigate()
  const bgBlue = "#2F56A6"

  return (
    <>
      <div className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 z-50 shadow-2xl" style={{ backgroundColor: bgBlue }}>
        <div className="p-6 flex items-center gap-2 border-b border-white/10">
          <img src="/images/Logo-PL.png" alt="Prisma Laundry Logo" className="w-16 h-16 object-contain bg-white rounded-full" />
          <span className="text-white font-bold text-lg">Prisma Laundry</span>
        </div>
        
        <div className="flex flex-col gap-2 p-4 mt-4">
          
          {/* MENU BERANDA */}
          <Link 
            to="/customer/home"
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors"
            activeProps={{ className: "text-[#FACC15] bg-white/10" }}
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

        <div className="mt-auto p-4 border-t border-white/10">
          <button
            onClick={() => {
              localStorage.clear()
              navigate({ to: "/login" })
            }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors text-red-200 hover:text-white hover:bg-red-500/20 font-bold text-sm w-full"
          >
            <LogOut size={20} strokeWidth={2.5} />
            <span>Keluar</span>
          </button>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 text-white flex justify-around py-3 md:hidden rounded-t-[20px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-50" style={{ backgroundColor: bgBlue }}>
        
        {/* MENU BERANDA MOBILE */}
        <Link 
          to="/customer/home"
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
