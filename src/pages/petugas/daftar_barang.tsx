import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Search, Clock, User, Plus, MoreVertical, ChevronRight } from "lucide-react"
import { PetugasNav } from "@/components/PetugasNav"
// 1. Import komponen modal yang sudah kamu buat sebelumnya
import { ModalDetailBarang } from "@/components/modals/petugas/ModalDetailBarang" 

export default function DaftarBarangCustomer() {
  const allItems = [
    {
      name: "Dream Story",
      qty: "100 Lusin",
      date: "17 Feb 2026",
      customer: "Bp. Udin/Brekele",
      code: "J 400",
      status: "Belum diproses"
    },
    {
      name: "Dream Story",
      qty: "100 Lusin",
      date: "17 Feb 2026",
      customer: "Bp. Udin/Brekele",
      code: "J 400",
      status: "Belum diproses"
    },
    {
      name: "Dream Story",
      qty: "100 Lusin",
      date: "17 Feb 2026",
      customer: "Bp. Udin/Brekele",
      code: "J 400",
      status: "Belum diproses"
    },
    {
      name: "Luxurius Denim",
      qty: "50 Lusin",
      date: "16 Feb 2026",
      customer: "Bp. Udin/RT",
      code: "J 385",
      status: "Sedang diproses"
    },
    {
      name: "Vintage Jeans",
      qty: "75 Lusin",
      date: "15 Feb 2026",
      customer: "Bp. Udin/Brekele",
      code: "J 370",
      status: "Sedang diproses"
    },
    {
      name: "Classic Blue",
      qty: "120 Lusin",
      date: "10 Feb 2026",
      customer: "Bp. Udin/RT",
      code: "J 350",
      status: "Selesai"
    },
    {
      name: "Black Denim",
      qty: "80 Lusin",
      date: "08 Feb 2026",
      customer: "Bp. Udin/Brekele",
      code: "J 340",
      status: "Selesai"
    },
  ]

  const [activeFilter, setActiveFilter] = useState("Terbaru")
  const [searchQuery, setSearchQuery] = useState("")

  // 2. Tambahkan State untuk mengontrol Modal
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  const filters = ["Terbaru", "Belum diproses", "Sedang diproses", "Selesai"]

  const filteredItems = allItems.filter(item => {
    const matchStatus = activeFilter === "Terbaru" || item.status === activeFilter;
    const lowerQuery = searchQuery.toLowerCase();
    const matchSearch = 
      item.name.toLowerCase().includes(lowerQuery) || 
      item.code.toLowerCase().includes(lowerQuery) || 
      item.date.toLowerCase().includes(lowerQuery); 

    return matchStatus && matchSearch;
  })

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Belum diproses":
        return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
      case "Sedang diproses":
        return { bg: "bg-[#FEF3C7]", dot: "bg-[#F59E0B]", text: "text-[#D97706]" } 
      case "Selesai":
        return { bg: "bg-[#D1FAE5]", dot: "bg-[#10B981]", text: "text-[#059669]" }
      default:
        return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
    }
  }

  // 3. Fungsi untuk membuka modal dan menset data barang yang dipilih
  const handleOpenModal = (item: any) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">

      <PetugasNav />

      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        <div className="w-full max-w-4xl mx-auto">
          
          <div className="flex justify-between items-center px-6 pt-10 pb-6">
            <h1 className="text-[28px] font-extrabold text-[#1A1A1A] tracking-tight">
              Daftar Barang
            </h1>
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#EFEFEF] hover:bg-[#E5E5E5] rounded-full flex items-center justify-center cursor-pointer transition-colors">
                <MoreVertical size={20} className="text-[#1A1A1A]" />
              </div>
            </div>
        </div>

          <div className="px-6 mb-6">
            <div className="relative">
              <Input
                placeholder="Masukkan PO/kode/tgl masuk barang"
                value={searchQuery} 
                onChange={(e) => setSearchQuery(e.target.value)} 
                className="h-[52px] rounded-full pl-5 pr-14 border border-[#2F56A6] focus-visible:ring-0 focus-visible:border-[#2F56A6] text-[14px] placeholder:text-gray-400 shadow-sm bg-white"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#C2D4F8] hover:bg-[#A8C1F5] p-2.5 rounded-full cursor-pointer transition-colors">
                <Search size={18} className="text-[#2F56A6]" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          <div className="px-6 flex gap-2.5 overflow-x-auto pb-4 mb-2 [&::-webkit-scrollbar]:hidden">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-5 py-2.5 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors shadow-sm ${
                  activeFilter === filter
                    ? "bg-[#2F56A6] text-white hover:opacity-90" 
                    : "bg-[#EFEFEF] hover:bg-[#E5E5E5] text-[#1A1A1A]" 
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="px-6 flex flex-col gap-4 pb-32 md:pb-10">
            {filteredItems.length === 0 ? (
              <div className="text-center py-10 text-gray-400 font-medium">
                {searchQuery !== "" 
                  ? `Tidak ada barang yang cocok dengan "${searchQuery}"`
                  : "Tidak ada barang untuk status ini."}
              </div>
            ) : (
              filteredItems.map((item, index) => {
                const statusStyle = getStatusStyle(item.status) 
                
                return (
                  <div 
                    key={index} 
                    className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-50 relative overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <div className="absolute top-0 left-0 w-[55%] h-[85px] bg-gradient-to-r from-[#E6EEFD] to-transparent rounded-br-[60px] z-0" />

                    <div className="relative z-10">
                      <div className="flex justify-between items-start">
                        
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 text-4xl drop-shadow-sm flex-shrink-0">
                            📦
                          </div>
                          <div className="flex flex-col mt-1">
                            <span className="text-[#1A1A1A] font-bold text-[16px] leading-tight mb-1">{item.name}</span>
                            <span className="text-[#1A1A1A] font-bold text-[13px]">{item.qty}</span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 mt-1">
                          <div className="flex items-center gap-1.5 text-[#1A1A1A] font-bold text-[12px]">
                            <Clock size={13} strokeWidth={2.5} />
                            {item.date}
                          </div>
                          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${statusStyle.bg}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                            <span className={`font-bold text-[11px] ${statusStyle.text}`}>{item.status}</span>
                          </div>
                        </div>

                      </div>

                      <div className="grid grid-cols-3 mt-6 gap-2 items-end">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">Customer</span>
                          <div className="flex items-center gap-1.5 text-[#2F56A6]">
                            <User size={15} strokeWidth={2.5} className="flex-shrink-0" />
                            <span className="text-[13px] font-bold truncate">{item.customer}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 pl-2">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">Kode/PO</span>
                          <span className="text-[#2F56A6] text-[13px] font-bold pl-0.5">{item.code}</span>
                        </div>

                        <div className="flex justify-between items-end">
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[#1A1A1A] font-bold text-[14px]">Keterangan</span>
                            <span className="text-[#2F56A6] text-[13px] font-bold pl-0.5">-</span>
                          </div>
                          {/* 4. Panggil fungsi handleOpenModal saat icon Chevron di klik */}
                          <div 
                            onClick={() => handleOpenModal(item)}
                            className="w-7 h-7 bg-[#EFEFEF] hover:bg-[#E5E5E5] rounded-full flex items-center justify-center cursor-pointer transition-colors mb-0.5 active:scale-95"
                          >
                            <ChevronRight size={16} className="text-[#666666]" strokeWidth={2.5} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>

      <button className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 rounded-[18px] bg-[#A8C5FF] hover:bg-[#92b5ff] shadow-[0_8px_20px_rgba(168,197,255,0.6)] flex items-center justify-center z-40 transition-colors active:scale-95">
        <Plus size={28} className="text-[#2F56A6]" strokeWidth={3} />
      </button>

      {/* 5. Render Komponen Modal di sini */}
      <ModalDetailBarang 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        itemData={selectedItem} 
      />

    </div>
  )
}