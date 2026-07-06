"use client"

import { useState, useEffect, useRef } from "react"
import { Bell } from "lucide-react"

export function NotificationBell({ customerIdOverride }: { customerIdOverride?: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [permission, setPermission] = useState<NotificationPermission>("default")
  const dropdownRef = useRef<HTMLDivElement>(null)

  const [notifications, setNotifications] = useState<any[]>([])

  const fetchNotifications = async () => {
    let currentId = customerIdOverride || localStorage.getItem("userId") || "1"
    try {
      const response = await fetch(`https://prisma-backend-production-8869.up.railway.app/api/v1/notifications/${currentId}`)
      const result = await response.json()
      if (response.ok && result.data) {
        setNotifications(result.data)
      }
    } catch (error) {
      console.error("Gagal mengambil notifikasi:", error)
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("token")
    if (!token) return

    fetchNotifications()
    const interval = setInterval(fetchNotifications, 5000)
    return () => clearInterval(interval)
  }, [customerIdOverride])

  const unreadCount = notifications.filter(n => !n.is_read).length

  useEffect(() => {
    if ("Notification" in window) {
      setPermission(Notification.permission)
      if (Notification.permission === "default") {
        Notification.requestPermission().then(setPermission)
      }
    }
  }, [])

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleMarkAsRead = async (id: number) => {
    try {
      await fetch(`https://prisma-backend-production-8869.up.railway.app/api/v1/notifications/read/${id}`, {
        method: "PUT"
      })
      // Update UI seketika
      setNotifications(notifications.map(n => n.id === id ? { ...n, is_read: true } : n))
    } catch (error) {
      console.error("Gagal update notifikasi:", error)
    }
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-white hover:bg-white/10 rounded-full transition-colors outline-none"
      >
        <Bell size={24} strokeWidth={1.5} />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#2F56A6]"></span>
        )}
      </button>

      {/* Overlay untuk mobile */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 bg-black/30 z-40" onClick={() => setIsOpen(false)} />
      )}

      {/* Panel Dropdown Notifikasi */}
      {isOpen && (
        <div className="fixed left-1/2 -translate-x-1/2 top-20 w-[90vw] max-w-[360px] md:absolute md:left-auto md:translate-x-0 md:right-0 md:top-auto md:mt-2 md:w-[320px] bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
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
