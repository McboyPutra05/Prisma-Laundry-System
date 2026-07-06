import { useState, useEffect } from "react"
import { Search, Plus, Briefcase, Users, User, RefreshCw } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { ModalCustomer } from "@/components/modals/admin/ModalCustomer"
import { Toast } from "@/components/Toast"

export default function CustomerAdmin() {
  const [customers, setCustomers] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const fetchCustomers = async () => {
    try {
      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/customers")
      const result = await response.json()

      if (response.ok && result.data) {
        setCustomers(result.data)
      }
    } catch (error) {
      console.error("Gagal mengambil data customer:", error)
    }
  }

  useEffect(() => {
    fetchCustomers()
  }, [])

  const filteredCustomers = customers.filter(customer => {
    const query = searchQuery.toLowerCase()
    return (
      (customer.name && customer.name.toLowerCase().includes(query)) ||
      (customer.phone && customer.phone.includes(query))
    )
  })

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        
        <AdminHeader />
        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1200px] mx-auto flex-1 relative">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Users size={28} className="text-[#1A1A1A]" strokeWidth={2.5} />
              <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] tracking-tight">
                Customer Prisma Laundry
              </h1>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex bg-[#4285F4] hover:bg-[#3367D6] transition-colors text-white px-5 py-2.5 rounded-[12px] items-center gap-2 font-bold text-[14px] shadow-sm active:scale-95"
            >
              <Plus size={18} strokeWidth={2.5} />
              Tambah Customer
            </button>
          </div>

          <div className="mb-8 md:mb-10">
            <div className="flex items-center border-[2px] border-[#4285F4] rounded-[12px] overflow-hidden bg-white h-[46px] md:h-[48px] w-full md:w-[400px] shadow-sm transition-all focus-within:ring-1 focus-within:ring-[#4285F4]">
              <div className="bg-[#4285F4] w-[46px] md:w-[48px] h-full flex items-center justify-center text-white flex-shrink-0">
                <Search size={20} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                placeholder="Cari Customer (Nama atau WA)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3 text-[14px] outline-none text-[#1A1A1A] placeholder:text-gray-400 font-medium bg-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-[20px] p-5 flex flex-col gap-4 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2 duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-[54px] h-[54px] md:w-[60px] md:h-[60px] bg-[#E8F0FE] rounded-full flex-shrink-0 flex items-center justify-center text-[#4285F4]">
                      <User size={26} strokeWidth={2.5} />
                    </div>
                    
                    <div className="overflow-hidden">
                      <h3 className="text-[16px] md:text-[17px] font-extrabold text-[#1A1A1A] truncate tracking-tight">
                        {item.name}
                      </h3>
                      <p className="text-[13px] text-gray-500 truncate font-medium mt-0.5">
                        {item.role || "Customer"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-gray-600 bg-[#F4F6FA] p-3 rounded-xl border border-gray-100">
                    <Briefcase size={16} className="text-[#4285F4]" strokeWidth={2.5} />
                    <span className="text-[13px] font-bold truncate text-[#1A1A1A]">
                      WA: {item.phone || "-"}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <RefreshCw size={14} className="text-[#2F56A6]" strokeWidth={2.5} />
                    <span className="text-[12px] font-bold text-[#2F56A6] bg-[#E8F0FE] px-2.5 py-1 rounded-full">
                      Tagihan: {item.billing_cycle || "Bulanan"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-10 md:py-20 text-center text-gray-500 font-medium text-[14px] md:text-[15px]">
                {searchQuery 
                  ? `Tidak ada customer dengan kata kunci "${searchQuery}"` 
                  : "Belum ada data customer di database."}
              </div>
            )}
          </div>

        </div>
      </div>

      <button 
        onClick={() => setIsModalOpen(true)}
        className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 rounded-full bg-[#4285F4] text-white shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

      <ModalCustomer 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchCustomers} 
        onShowToast={(message, type) => {
          setToast({ message, type })
        }}
      />

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}

    </div>
  )
}
