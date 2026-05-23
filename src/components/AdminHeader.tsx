import { User, ChevronDown } from "lucide-react"

export function AdminHeader() {
  return (
    <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30 shadow-sm">
      <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors">
        <div className="flex flex-col text-right">
          <p className="font-extrabold text-[15px] text-[#1A1A1A] leading-tight">Admin PL</p>
          <p className="text-[12px] font-medium text-gray-500 mt-0.5 tracking-wide">fahmiprismaputradani@gmail.com</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
            <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
          </div>
          <ChevronDown size={16} className="text-gray-400" strokeWidth={3} />
        </div>
      </div>
    </header>
  )
}