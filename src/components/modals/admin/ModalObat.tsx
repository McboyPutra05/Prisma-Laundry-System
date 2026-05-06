import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit, Trash2 } from "lucide-react"

interface ModalObatProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalObat({ isOpen, onClose }: ModalObatProps) {
  const [tanggal, setTanggal] = useState("")

  // State untuk daftar obat (dinamis)
  const [obatList, setObatList] = useState([
    { id: 1, jenis: "", banyak: "" }
  ])

  // Reset form tiap kali modal dibuka
  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setObatList([{ id: Date.now(), jenis: "", banyak: "" }])
    }
  }, [isOpen])

  // Fungsi untuk menambah baris input baru
  const handleTambahObat = () => {
    setObatList([
      ...obatList,
      { id: Date.now(), jenis: "", banyak: "" }
    ])
  }

  // Fungsi untuk mengupdate value ketikan user di baris tertentu
  const handleChangeObat = (id: number, field: 'jenis' | 'banyak', value: string) => {
    setObatList(obatList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // Fungsi untuk menghapus baris (hanya muncul jika baris > 1)
  const handleHapusObat = (id: number) => {
    if (obatList.length > 1) {
      setObatList(obatList.filter(item => item.id !== id))
    }
  }

  // Fungsi submit
  const handleSubmit = () => {
    console.log("Data Obat Siap Kirim:", { tanggal, rincian: obatList })
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-4">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Data Obat</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-2">
          
          {/* Field Tanggal */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tanggal</label>
            <input 
              type="text" 
              placeholder="cth: 02/03/2026"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          {/* ==============================================
              RINCIAN JENIS & BANYAK (DINAMIS)
          ============================================== */}
          <div className="flex flex-col gap-2 mt-1">
            <div className="grid grid-cols-[1.5fr_1fr_auto] gap-3 mb-1">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Jenis</label>
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Banyak</label>
            </div>
            
            {obatList.map((obat) => (
              <div key={obat.id} className="grid grid-cols-[1.5fr_1fr_auto] gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                <input 
                  value={obat.jenis}
                  onChange={(e) => handleChangeObat(obat.id, 'jenis', e.target.value)}
                  placeholder="PK"
                  className="h-[48px] rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm px-4 transition-all"
                />
                <input 
                  value={obat.banyak}
                  onChange={(e) => handleChangeObat(obat.id, 'banyak', e.target.value)}
                  placeholder="5 kg"
                  className="h-[48px] rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm px-4 transition-all"
                />
                
                {/* Tombol Hapus */}
                {obatList.length > 1 ? (
                  <button 
                    onClick={() => handleHapusObat(obat.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                ) : (
                  <div className="w-[36px]" /> // Spacer agar layout sejajar
                )}
              </div>
            ))}

            {/* Link Tambah Data Obat */}
            <div className="flex justify-end mt-1 pr-1">
              <span 
                onClick={handleTambahObat}
                className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
              >
                Tambah Data
              </span>
            </div>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-8 pt-2">
          <button 
            onClick={onClose}
            className="w-[45%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Kembali
          </button>
          <button 
            onClick={handleSubmit}
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Tambah Data
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}