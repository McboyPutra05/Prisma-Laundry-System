import { useState, useEffect } from "react"
import { User, ChevronDown, Search, Plus, Briefcase, Users } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { ModalCustomer } from "@/components/modals/admin/ModalCustomer"

export default function CustomerAdmin() {
  const [customers, setCustomers] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/v1/customers")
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
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <p className="font-bold text-[16px] text-black">Admin PL</p>
              <p className="text-[12px] text-gray-500">fahmiprismaputradani@gmail.com</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center">
                <User size={20} />
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* 🔥 Penyesuaian Padding untuk Mobile (pt-24 untuk memberi ruang header mobile) 🔥 */}
        <div className="px-6 md:px-10 pt-24 md:pt-10 pb-24 md:pb-10 w-full max-w-[1100px] mx-auto">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Users size={26} className="text-black" />
              <h1 className="text-[24px] md:text-[28px] font-bold text-black leading-tight">
                Customer Prisma Laundry
              </h1>
            </div>

            {/* Tombol Tambah Customer (Desktop) */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] hover:opacity-90 transition-opacity text-white px-6 py-3 rounded-xl items-center gap-2 font-medium shadow-sm active:scale-95"
            >
              <Plus size={18} />
              Tambah Customer
            </button>
          </div>

          <div className="mb-8 md:mb-10">
            <div className="flex items-center border-2 border-[#3A66E0] rounded-xl overflow-hidden h-[48px] md:h-[52px] w-full bg-white shadow-sm focus-within:ring-2 focus-within:ring-blue-200 transition-all">
              <div className="bg-[#3A66E0] w-[48px] md:w-[55px] h-full flex items-center justify-center text-white flex-shrink-0">
                <Search size={18} className="md:w-5 md:h-5" />
              </div>
              <input
                type="text"
                placeholder="Cari Customer (Nama atau WA)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3 md:px-4 text-[14px] md:text-[15px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredCustomers.length > 0 ? (
              filteredCustomers.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-2xl p-4 md:p-5 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow animate-in fade-in slide-in-from-bottom-2 duration-300"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-blue-50 rounded-full flex-shrink-0 flex items-center justify-center text-[#3A66E0]">
                      <User size={24} className="md:w-[30px] md:h-[30px]" />
                    </div>
                    
                    <div className="overflow-hidden">
                      <h3 className="text-[15px] md:text-[16px] font-bold text-black truncate">
                        {item.name}
                      </h3>
                      <p className="text-[12px] md:text-[13px] text-gray-500 truncate font-medium">
                        {item.role || "Customer"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-gray-600 bg-gray-50 p-2.5 md:p-3 rounded-xl border border-gray-100">
                    <Briefcase size={14} className="md:w-4 md:h-4 text-[#3A66E0]" />
                    <span className="text-[12px] md:text-[13px] font-bold truncate">
                      WA: {item.phone || "-"}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-10 md:py-20 text-center text-gray-400 font-medium text-[14px] md:text-[15px]">
                {searchQuery 
                  ? `Tidak ada customer dengan kata kunci "${searchQuery}"` 
                  : "Belum ada data customer di database."}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* 🔥 Tombol Tambah Customer (Mobile) Melayang di Bawah 🔥 */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 rounded-full bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] text-white shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

      <ModalCustomer 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchCustomers} 
      />

    </div>
  )
}