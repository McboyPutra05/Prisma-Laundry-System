import { User, ChevronDown } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { useNavigate } from "@tanstack/react-router"

export function AdminHeader() {
  const navigate = useNavigate()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.clear()
    navigate({ to: "/login" })
  }

  return (
    <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30 shadow-sm">
      <div className="relative" ref={dropdownRef}>
        <div 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors select-none"
        >
          <div className="flex flex-col text-right">
            <p className="font-extrabold text-[15px] text-[#1A1A1A] leading-tight">Admin PL</p>
            <p className="text-[12px] font-medium text-gray-500 mt-0.5 tracking-wide">fahmiprismaputradani@gmail.com</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
              <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
            </div>
            <ChevronDown 
              size={16} 
              className={`text-gray-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} 
              strokeWidth={3} 
            />
          </div>
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-3 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="p-2">
              <div 
                onClick={handleLogout}
                className="px-3 py-2.5 hover:bg-red-50 text-red-600 rounded-lg cursor-pointer font-bold text-[14px] transition-colors"
              >
                Keluar
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}