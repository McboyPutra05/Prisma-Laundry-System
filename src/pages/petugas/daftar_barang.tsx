import { useState, useEffect, useCallback } from "react"
import { Input } from "@/components/ui/input"
import { Search, Clock, User, Plus, MoreVertical, ChevronRight, ChevronLeft } from "lucide-react"
import { PetugasNav } from "@/components/PetugasNav"
import { ModalDetailBarang } from "@/components/modals/petugas/ModalDetailBarang" 
import { ModalInputBon } from "@/components/modals/petugas/ModalInputBon"
import { Toast } from "@/components/Toast"

const getPaginationRange = (current: number, total: number) => {
  const range: (number | string)[] = [];
  if (total <= 5) {
    for (let i = 1; i <= total; i++) range.push(i);
  } else {
    if (current <= 3) {
      range.push(1, 2, 3, "...", total);
    } else if (current >= total - 2) {
      range.push(1, "...", total - 2, total - 1, total);
    } else {
      range.push(1, "...", current, "...", total);
    }
  }
  return range;
};

export default function DaftarBarangPetugas() {
  const [allItems, setAllItems] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const fetchDaftarBarang = useCallback(async () => {
    try {
      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/status-barang");
      const result = await response.json();

      if (response.ok && result.data) {
        const formattedData = result.data.map((item: any) => {
          const dateObj = new Date(item.created_at);
          const formattedDate = dateObj.toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          });

          let uiStatus = item.status === "Diproses" ? "Sedang diproses" : item.status;

          let parsedKeterangan = [];
          if (item.keterangan) {
            try {
              parsedKeterangan = JSON.parse(item.keterangan);
            } catch (e) {
              console.error("Gagal parsing keterangan JSON", e);
            }
          }

          return {
            id: item.id,
            name: item.desc || item.jenis_barang || "Cucian",
            qty: item.qty,
            date: formattedDate,
            customer: item.customer_name,
            tukangJahit: item.tukang_jahit || "-",
            code: item.code,
            status: uiStatus || "Belum diproses",
            keteranganList: parsedKeterangan
          };
        });
        
        setAllItems(formattedData);
      }
    } catch (error) {
      console.error("Gagal mengambil data daftar barang:", error);
    }
  }, []);

  useEffect(() => {
    fetchDaftarBarang();
  }, [fetchDaftarBarang]);

  const [activeFilter, setActiveFilter] = useState("Terbaru")
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isInputBonOpen, setIsInputBonOpen] = useState(false)
  const [selectedItem, setSelectedItem] = useState<any>(null)

  const filters = ["Terbaru", "Belum diproses", "Sedang diproses", "Selesai"]

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, searchQuery]);

  const filteredItems = allItems.filter(item => {
    const matchStatus = activeFilter === "Terbaru" || item.status === activeFilter;
    const lowerQuery = searchQuery.toLowerCase();
    const matchSearch = 
      item.name.toLowerCase().includes(lowerQuery) || 
      item.code.toLowerCase().includes(lowerQuery) || 
      item.date.toLowerCase().includes(lowerQuery) ||
      item.tukangJahit.toLowerCase().includes(lowerQuery); 

    return matchStatus && matchSearch;
  });

  const itemsPerPage = 15;
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Belum diproses": return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
      case "Sedang diproses": return { bg: "bg-[#FEF3C7]", dot: "bg-[#F59E0B]", text: "text-[#D97706]" } 
      case "Selesai": return { bg: "bg-[#D1FAE5]", dot: "bg-[#10B981]", text: "text-[#059669]" }
      default: return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
    }
  }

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
            {paginatedItems.length === 0 ? (
              <div className="text-center py-10 text-gray-400 font-medium">
                {searchQuery !== "" 
                  ? `Tidak ada barang yang cocok dengan "${searchQuery}"`
                  : "Tidak ada barang untuk status ini."}
              </div>
            ) : (
              paginatedItems.map((item, index) => {
                const statusStyle = getStatusStyle(item.status) 
                const validKeterangan = item.keteranganList?.filter((k: any) => k.qty || k.type) || [];
                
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

                      <div className="grid grid-cols-4 mt-6 gap-2 items-start">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">Customer</span>
                          <div className="flex items-center gap-1.5 text-[#2F56A6]">
                            <User size={15} strokeWidth={2.5} className="flex-shrink-0" />
                            <span className="text-[13px] font-bold truncate">{item.customer}</span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 pl-2">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">Tukang Jahit</span>
                          <span className="text-[#2F56A6] text-[13px] font-bold pl-0.5">{item.tukangJahit}</span>
                        </div>

                        <div className="flex flex-col gap-1.5 pl-2">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">Kode/PO</span>
                          <span className="text-[#2F56A6] text-[13px] font-bold pl-0.5">{item.code}</span>
                        </div>

                        <div className="flex justify-between items-end h-full">
                          <div className="flex flex-col gap-1.5">
                            <span className="text-[#1A1A1A] font-bold text-[14px]">Keterangan</span>
                            
                            <div className="flex flex-col gap-0.5 pl-0.5">
                              {validKeterangan.length > 0 ? (
                                validKeterangan.map((ket: any, i: number) => (
                                  <span key={i} className="text-[#2F56A6] text-[13px] font-bold">
                                    {ket.qty} {ket.type}
                                  </span>
                                ))
                              ) : (
                                <span className="text-[#2F56A6] text-[13px] font-bold">-</span>
                              )}
                            </div>
                          </div>
                          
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

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-end items-center gap-1.5 mt-4">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="w-9 h-9 flex items-center justify-center rounded-[10px] bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={16} strokeWidth={2.5} />
                </button>
                {getPaginationRange(currentPage, totalPages).map((pageNum, idx) => (
                  <Page 
                    key={idx} 
                    number={pageNum} 
                    active={pageNum === currentPage} 
                    onClick={() => typeof pageNum === 'number' && setCurrentPage(pageNum)}
                  />
                ))}
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="w-9 h-9 flex items-center justify-center rounded-[10px] bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight size={16} strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <button 
        onClick={() => setIsInputBonOpen(true)}
        className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 rounded-[18px] bg-[#A8C5FF] hover:bg-[#92b5ff] shadow-[0_8px_20px_rgba(168,197,255,0.6)] flex items-center justify-center z-40 transition-colors active:scale-95"
      >
        <Plus size={28} className="text-[#2F56A6]" strokeWidth={3} />
      </button>

      <ModalDetailBarang 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        itemData={selectedItem} 
        onUpdateStatus={fetchDaftarBarang}
        onShowToast={(message, type) => setToast({ message, type })}
      />

      <ModalInputBon
        isOpen={isInputBonOpen}
        onClose={() => setIsInputBonOpen(false)}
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

function Page({ number, active, onClick }: { number: any, active?: boolean, onClick?: () => void }) {
  if (number === "...") {
    return (
      <div className="w-9 h-9 flex items-center justify-center font-bold text-gray-400 text-[14px]">
        {number}
      </div>
    )
  }

  return (
    <button 
      onClick={onClick}
      className={`w-9 h-9 flex items-center justify-center rounded-[10px] font-bold text-[13px] transition-colors ${
        active 
        ? "bg-[#2F56A6] text-white shadow-sm" 
        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
      }`}
    >
      {number}
    </button>
  )
}
