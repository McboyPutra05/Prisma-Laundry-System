"use client"

import { useState, useEffect, useRef } from "react"
import { Bell } from "lucide-react"

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>("default")
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Data dummy sementara (Nanti diganti dengan fetch ke API Golang)
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Cucian Selesai! 🎉", message: "PO J-15 sudah selesai diproses.", is_read: false },
    { id: 2, title: "Promo Spesial", message: "Diskon 10% untuk cuci bedcover bulan ini.", is_read: true }
  ])

  // Hitung jumlah notif yang belum dibaca
  const unreadCount = notifications.filter(n => !n.is_read).length

  // Meminta izin notifikasi saat komponen pertama kali dimuat
  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission)
      if (Notification.permission === "default") {
        Notification.requestPermission().then(setPermission)
      }
    }
  }, [])

  // Menutup dropdown saat user mengklik area di luar komponen
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleMarkAsRead = (id: number) => {
    // Nanti tambahkan logika fetch PUT ke Golang untuk update is_read = true
    setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n))
  }

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Tombol Lonceng */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors outline-none"
      >
        <Bell size={24} strokeWidth={2.5} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        )}
      </button>

      {/* Panel Dropdown Notifikasi */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-[320px] bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="bg-[#2F56A6] px-5 py-3.5 flex justify-between items-center">
            <h3 className="font-bold text-white text-[15px]">Notifikasi</h3>
            <span className="text-[12px] bg-white/20 text-white px-2 py-0.5 rounded-full font-medium">
              {unreadCount} Baru
            </span>
          </div>

          {permission === "denied" && (
            <div className="bg-red-50 px-5 py-2.5 text-[12px] text-red-600 font-medium text-center border-b border-red-100">
              Kamu memblokir notifikasi. Aktifkan di browser agar tidak ketinggalan info!
            </div>
          )}

          <div className="max-h-[350px] overflow-y-auto [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-thumb]:bg-gray-300">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-[13px] font-medium">
                Belum ada notifikasi.
              </div>
            ) : (
              notifications.map(notif => (
                <div 
                  key={notif.id}
                  onClick={() => handleMarkAsRead(notif.id)}
                  className={`px-5 py-4 border-b border-gray-50 cursor-pointer transition-colors ${notif.is_read ? 'bg-white hover:bg-gray-50' : 'bg-blue-50/40 hover:bg-blue-50/60'}`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`text-[14px] ${notif.is_read ? 'text-gray-700 font-semibold' : 'text-[#1A1A1A] font-extrabold'}`}>
                      {notif.title}
                    </h4>
                    {!notif.is_read && <div className="w-2 h-2 rounded-full bg-[#3A66E0] mt-1.5 flex-shrink-0"></div>}
                  </div>
                  <p className="text-[13px] text-gray-500 leading-snug">
                    {notif.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}