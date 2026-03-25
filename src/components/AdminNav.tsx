import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { 
  Home, 
  ClipboardList, 
  Receipt, 
  Wallet, 
  FlaskConical, 
  LineChart, 
  Users, 
  LogOut, 
  Menu, 
  X 
} from "lucide-react"

export function AdminNav() {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const menus = [
    { title: "Dashboard", icon: <Home size={22} />, route: "/admin/dashboard" },
    { title: "Status Barang", icon: <ClipboardList size={22} />, route: "/admin/Status-barang" },
    { title: "Tagihan", icon: <Receipt size={22} />, route: "/admin/tagihan" },
    { title: "Pengeluaran", icon: <Wallet size={22} />, route: "/admin/pengeluaran" },
    { title: "Obat", icon: <FlaskConical size={22} />, route: "/admin/obat" },
    { title: "Customer", icon: <Users size={22} />, route: "/admin/customer" },
  ]

  // Komponen isi Sidebar (digunakan di Desktop & Mobile agar DRY)
  const SidebarContent = (
    <div className="flex flex-col h-full bg-white">
      {/* Brand & Logo */}
      <div className="h-20 flex items-center px-6 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-[#2F56A6] p-1.5 rounded-lg">
            <span className="text-white font-black text-[14px] italic">PL</span>
          </div>
          <span className="text-[#2F56A6] font-bold text-[18px]">Prisma Laundry</span>
        </div>
      </div>

      {/* Menu List */}
      <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1.5 [&::-webkit-scrollbar]:hidden">
        {menus.map((menu, index) => (
          <Link
            key={index}
            to={menu.route}
            onClick={() => setIsMobileOpen(false)} // Tutup menu mobile jika link diklik
            activeOptions={{ exact: true }}
            className="flex items-center gap-3.5 px-4 py-3.5 rounded-[12px] font-semibold text-[15px] transition-all cursor-pointer"
            activeProps={{ className: "bg-[#2F56A6] text-white shadow-md" }}
            inactiveProps={{ className: "text-gray-600 hover:bg-gray-50 hover:text-[#2F56A6]" }}
          >
            {menu.icon}
            {menu.title}
          </Link>
        ))}
      </div>

      {/* Logout Button */}
      <div className="p-6 border-t border-gray-100 flex-shrink-0">
        <button 
          onClick={() => {
            console.log("Keluar / Logout")
            // Tambahkan logic logout di sini
          }}
          className="flex items-center gap-3 font-bold text-[16px] text-[#E02424] hover:bg-red-50 px-4 py-3 rounded-[12px] transition-colors w-full cursor-pointer"
        >
          <LogOut size={22} strokeWidth={2.5} />
          Keluar
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* =========================================
          1. TOP BAR MOBILE (Hamburger Button)
      ========================================= */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 z-40 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="bg-[#2F56A6] p-1.5 rounded-md">
            <span className="text-white font-black text-[12px] italic">PL</span>
          </div>
          <span className="text-[#2F56A6] font-bold text-[16px]">Prisma Laundry</span>
        </div>
        <button 
          onClick={() => setIsMobileOpen(true)}
          className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-full text-gray-700 active:scale-95"
        >
          <Menu size={24} />
        </button>
      </div>

      <div className="hidden md:block fixed inset-y-0 left-0 w-[260px] bg-white border-r border-gray-200 z-50">
        {SidebarContent}
      </div>

      {isMobileOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/40 z-[60] animate-in fade-in duration-200"
          onClick={() => setIsMobileOpen(false)} // Klik di luar menu akan menutup menu
        />
      )}

      {/* Sidebar Panel Mobile */}
      <div 
        className={`md:hidden fixed inset-y-0 left-0 w-[260px] bg-white z-[70] transform transition-transform duration-300 ease-in-out ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button 
          onClick={() => setIsMobileOpen(false)}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-600 z-[80] active:scale-95"
        >
          <X size={20} />
        </button>
        
        {SidebarContent}
      </div>
    </>
  )
}