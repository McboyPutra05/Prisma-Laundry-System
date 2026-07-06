import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { FileEdit } from "lucide-react"

interface ModalExportProps {
  isOpen: boolean
  onClose: () => void
  title: string
  onExport: (bulan: string) => void
}

export function ModalExport({ isOpen, onClose, title, onExport }: ModalExportProps) {
  const [selectedBulan, setSelectedBulan] = useState("")
  
  // Opsi export yang tersedia (sementara hanya Excel yang aktif)
  const [activeExportMode, setActiveExportMode] = useState("Excel")

  const bulanList = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ]

  const handleSelesai = () => {
    if (!selectedBulan) {
      alert("Silakan pilih bulan terlebih dahulu!")
      return
    }
    
    if (activeExportMode !== "Excel") {
      alert(`Fitur export ${activeExportMode} sedang dalam pengembangan. Silakan pilih Excel.`)
      return
    }

    onExport(selectedBulan)
    setSelectedBulan("") // Reset pilihan
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F0F4FA] sm:max-w-[400px] p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* HEADER BADGE */}
        <div className="flex justify-center -mt-4 mb-6">
          <div className="bg-[#2F56A6] text-white px-5 py-2.5 rounded-[12px] shadow-sm flex items-center gap-2">
            <FileEdit size={18} />
            <span className="font-bold text-[15px] tracking-wide">{title}</span>
          </div>
        </div>

        <div className="flex flex-col gap-5 mt-2">
          
          {/* SELECT BULAN */}
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Bulan</label>
            <div className="relative">
              <select 
                value={selectedBulan}
                onChange={(e) => setSelectedBulan(e.target.value)}
                className="w-full h-[52px] bg-white border border-gray-400 rounded-[14px] px-4 text-[14px] text-[#1A1A1A] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all cursor-pointer appearance-none shadow-sm"
              >
                <option value="" disabled>Pilih Bulan</option>
                {bulanList.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {/* Custom Dropdown Arrow */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1 1L7 7L13 1" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>

          {/* PILIHAN FORMAT EXPORT */}
          <div className="flex flex-col gap-2 w-full mt-2">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">export</label>
            <div className="flex items-center gap-2.5">
              {['Excel', 'Pdf', 'Csv'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setActiveExportMode(mode)}
                  className={`flex-1 h-[44px] rounded-[10px] text-[13px] font-medium transition-all ${
                    activeExportMode === mode 
                    ? "bg-[#0A52C6] text-white shadow-md border-transparent" 
                    : "bg-[#809DD2] text-[#1A1A1A]/70 border border-[#1A1A1A]/20 hover:bg-[#7290c4]"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-10">
          <button 
            onClick={onClose}
            className="w-[46%] h-[48px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-[14px] font-bold text-[14px] shadow-sm transition-all active:scale-95"
          >
            Kembali
          </button>
          <button 
            onClick={handleSelesai}
            className="w-[46%] h-[48px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-[14px] font-bold text-[14px] shadow-sm transition-all active:scale-95"
          >
            Selesai
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
