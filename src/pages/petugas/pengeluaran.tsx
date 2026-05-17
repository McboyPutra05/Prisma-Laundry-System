import { useState } from "react"
import { MoreVertical, ChevronRight } from "lucide-react"
import { PetugasNav } from "@/components/PetugasNav"
import { ModalInputBon } from "@/components/modals/petugas/ModalInputBon"
import { ModalInputObat } from "@/components/modals/petugas/ModalInputObat"

export default function PengeluaranPetugas() {
  const [isModalBonOpen, setIsModalBonOpen] = useState(false)
  const [isModalObatOpen, setIsModalObatOpen] = useState(false)

  const handleExportPengeluaran = () => {
    const bulan = prompt("Masukkan bulan pengeluaran yang ingin di-export (contoh: Januari):");
    if (bulan) {
      window.open(`http://localhost:8080/api/v1/pengeluaran/export?bulan=${bulan.trim()}`, "_blank");
    }
  }

  const handleExportObat = () => {
    const bulan = prompt("Masukkan bulan data obat yang ingin di-export (contoh: Januari):");
    if (bulan) {
      window.open(`http://localhost:8080/api/v1/obat/export?bulan=${bulan.trim()}`, "_blank");
    }
  }

  const menus = [
    {
      title: "Masukkan data bon pembelian barang disini",
      desc: "Admin akan periksa, sesuai dengan bon nya",
      bg: "bg-[#E8D7B8]",
      onClick: () => setIsModalBonOpen(true)
    },
    {
      title: "Lihat Data Pengeluaran",
      desc: "Klik untuk mendownload file Excel",
      bg: "bg-[#CFE3C8]",
      onClick: handleExportPengeluaran
    },
    {
      title: "Kebutuhan Obat",
      desc: "Masukkan kebutuhan kimia produksi",
      bg: "bg-[#D6DEEC]",
      onClick: () => setIsModalObatOpen(true)
    },
    {
      title: "Lihat data obat yang dibutuhkan",
      desc: "Klik untuk mendownload file Excel",
      bg: "bg-[#E6D6D6]",
      onClick: handleExportObat
    }
  ]

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <PetugasNav />
      
      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        <div className="w-full max-w-4xl mx-auto">
          
          <div className="flex justify-between items-center px-6 pt-10 pb-6">
            <h1 className="text-[28px] font-bold text-[#1A1A1A] tracking-tight">
              Pengeluaran
            </h1>
            <div className="w-10 h-10 bg-[#EFEFEF] hover:bg-[#E5E5E5] rounded-full flex items-center justify-center cursor-pointer transition-colors active:scale-95">
              <MoreVertical size={20} className="text-[#1A1A1A]" />
            </div>
          </div>

          <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-4 pb-32 md:pb-10">
            {menus.map((menu, index) => {
              const CardContent = (
                <>
                  <div className="pr-4">
                    <p className="font-bold text-[16px] md:text-[17px] text-[#1A1A1A] leading-snug">
                      {menu.title}
                    </p>
                    <p className="text-[13px] md:text-[14px] font-medium text-[#555555] mt-2 leading-relaxed">
                      {menu.desc}
                    </p>
                  </div>
                  <div className="w-10 h-10 flex-shrink-0 border-[1.5px] border-[#1A1A1A]/20 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/40 group-hover:border-[#1A1A1A]/40 transition-colors">
                    <ChevronRight size={20} className="text-[#1A1A1A]" strokeWidth={2.5} />
                  </div>
                </>
              )

              const cardStyles = `${menu.bg} rounded-[24px] p-6 flex justify-between items-center group hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:-translate-y-1 transition-all duration-300 active:scale-[0.98] cursor-pointer border border-black/5`

              return (
                <div key={index} onClick={menu.onClick} className={cardStyles}>
                  {CardContent}
                </div>
              )
            })}
          </div>

        </div>
      </div>

      <ModalInputBon 
        isOpen={isModalBonOpen} 
        onClose={() => setIsModalBonOpen(false)} 
      />
      <ModalInputObat 
        isOpen={isModalObatOpen} 
        onClose={() => setIsModalObatOpen(false)} 
      />
    </div>
  )
}