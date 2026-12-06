import { User } from "lucide-react"
import { NotificationBell } from "@/components/NotificationBell"

export function AdminHeader() {
  const adminName = localStorage.getItem("userName") || "Admin PL"

  return (
    <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end gap-4 px-8 sticky top-0 z-30 shadow-sm">
      <NotificationBell
        customerIdOverride="ADMIN"
        iconClassName="text-[#1A1A1A] hover:bg-gray-100"
      />
      <div className="flex items-center gap-4 py-2 px-3 select-none">
        <div className="flex flex-col text-right">
          <p className="font-extrabold text-[15px] text-[#1A1A1A] leading-tight">{adminName}</p>
          <p className="text-[12px] font-medium text-gray-500 mt-0.5 tracking-wide">Administrator</p>
        </div>
        <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
          <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
        </div>
      </div>
    </header>
  )
}
