import { useState } from "react"
import { User, ChevronDown, Search, Plus, Briefcase, Users } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { ModalCustomer } from "@/components/modals/admin/ModalCustomer"

export default function CustomerAdmin() {
  const customers = Array(9).fill({
    name: "Arini Purnawati",
    role: "Admin",
    job: "PR, Administrative",
  })

  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />
      <div className="flex-1 flex flex-col md:ml-[260px] w-full">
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

        <div className="px-10 pt-10 pb-10 w-full max-w-[1100px] mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <Users size={26} className="text-black" />
              <h1 className="text-[28px] font-bold text-black">
                Customer Prisma laundry
              </h1>
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] hover:opacity-90 transition-opacity text-white px-6 py-3 rounded-xl flex items-center gap-2 font-medium shadow-sm"
            >
              <Plus size={18} />
              Tambah Customer
            </button>
          </div>

          <div className="mb-10">
            <div className="flex items-center border-2 border-[#3A66E0] rounded-xl overflow-hidden h-[52px] w-full bg-white">
              <div className="bg-[#3A66E0] w-[55px] h-full flex items-center justify-center text-white">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="Cari Customer"
                className="flex-1 px-4 text-[15px] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {customers.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-5 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-4">
                  <div className="w-[60px] h-[60px] bg-gray-300 rounded-full" />
                  
                  <div>
                    <h3 className="text-[16px] font-semibold text-black">
                      {item.name}
                    </h3>
                    <p className="text-[13px] text-gray-500">
                      {item.role}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-500">
                  <Briefcase size={16} />
                  <span className="text-[13px]">
                    {item.job}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>

      {/* 4. Sisipkan Komponen Modalnya di paling bawah */}
      <ModalCustomer 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />

    </div>
  )
}