import { useState } from "react"
import { Search, Plus, Download, Calendar } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { ModalPengeluaran } from "@/components/modals/admin/ModalPengeluaran"
import { Toast } from "@/components/Toast"
import { downloadFile } from "@/lib/api"

export default function PengeluaranAdmin() {
  const data = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ]

  const [searchText, setSearchText] = useState("")
  const [selectedBulan, setSelectedBulan] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  const filteredData = data.filter((bulan) => {
    const matchesSearch = bulan.toLowerCase().includes(searchText.toLowerCase())
    const matchesBulan = selectedBulan === "" || selectedBulan === "Pilih Bulan" || bulan === selectedBulan
    return matchesSearch && matchesBulan
  })

  const handleExport = async (bulan: string) => {
    try {
      await downloadFile(
        `/pengeluaran/export?bulan=${encodeURIComponent(bulan)}`,
        `Data_Pengeluaran_${bulan}.xlsx`
      );
      setToast({ message: `Export pengeluaran bulan ${bulan} berhasil!`, type: "success" });
    } catch (err: any) {
      setToast({ message: err.message || "Gagal mengunduh file pengeluaran.", type: "error" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <AdminHeader />
        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1100px] mx-auto flex-1 relative">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] tracking-tight">
              Pengeluaran Bulanan
            </h1>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex bg-[#4285F4] hover:bg-[#3367D6] text-white px-5 py-2.5 rounded-[12px] font-bold text-[14px] items-center gap-2 shadow-sm transition-all active:scale-95"
            >
              <Plus size={18} strokeWidth={2.5} />
              Tambah Data
            </button>
          </div>

          <div className="flex flex-col md:flex-row justify-end items-stretch md:items-end gap-4 md:gap-5 mb-8 md:mb-10 w-full">
            
            <div className="flex items-center border-[2px] border-[#4285F4] rounded-[12px] overflow-hidden bg-white h-[46px] md:h-[48px] w-full md:w-[320px] shadow-sm transition-all focus-within:ring-1 focus-within:ring-[#4285F4]">
              <div className="bg-[#4285F4] w-[46px] md:w-[48px] h-full flex items-center justify-center text-white flex-shrink-0">
                <Search size={20} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                placeholder="Cari bulan..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="flex-1 px-3 text-[14px] outline-none text-[#1A1A1A] placeholder:text-gray-400 font-medium bg-transparent"
              />
            </div>

            <div className="flex flex-col gap-1.5 w-full md:w-[200px]">
              <label className="text-[13px] font-extrabold text-[#1A1A1A] px-1">Bulan</label>
              <div className="relative h-[46px] md:h-[48px]">
                <select 
                  value={selectedBulan}
                  onChange={(e) => setSelectedBulan(e.target.value)}
                  className="h-full w-full bg-white border border-gray-300 rounded-[10px] pl-3 pr-10 text-[14px] font-medium text-[#1A1A1A] outline-none appearance-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4] focus:border-[#4285F4] transition-colors shadow-sm"
                >
                  <option value="">Pilih Bulan</option>
                  {data.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
                <Calendar size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" strokeWidth={2.5} />
              </div>
            </div>

          </div>

          <div className="flex flex-col gap-4 md:gap-6">
            {filteredData.length > 0 ? (
              filteredData.map((bulan, index) => (
                <div
                  key={index}
                  className="bg-[#E7D6B8] rounded-[20px] p-5 md:px-6 md:py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm border border-[#d6c4a5] hover:shadow-md transition-shadow"
                >
                  <h2 className="text-[18px] md:text-[20px] font-extrabold text-[#1A1A1A] leading-snug">
                    Pengeluaran Bulan {bulan}
                  </h2>

                  <button 
                    onClick={() => handleExport(bulan)}
                    className="w-full md:w-auto bg-[#2F56A6] hover:bg-[#203c75] text-white px-5 py-2.5 md:py-3 rounded-[12px] flex items-center justify-center gap-2 text-[14px] font-bold shadow-sm transition-all active:scale-95"
                  >
                    <Download size={18} strokeWidth={2.5} />
                    Export Pengeluaran
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 md:py-20 text-gray-500 font-medium text-[14px] md:text-[15px]">
                Data "{searchText || selectedBulan}" tidak ditemukan.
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

      <ModalPengeluaran 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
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
