import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Trash2 } from "lucide-react"

interface ModalInputObatProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalInputObat({ isOpen, onClose }: ModalInputObatProps) {
  // State untuk menyimpan daftar obat yang diinput (Default 1 baris kosong)
  const [obatList, setObatList] = useState([
    { id: 1, name: "", qty: "" }
  ])

  // Reset state tiap kali modal ditutup/dibuka
  useEffect(() => {
    if (isOpen) {
      setObatList([{ id: Date.now(), name: "", qty: "" }])
    }
  }, [isOpen])

  // Fungsi tambah baris obat
  const handleTambahObat = () => {
    setObatList([
      ...obatList,
      { id: Date.now(), name: "", qty: "" }
    ])
  }

  // Fungsi update ketikan user
  const handleChangeObat = (id: number, field: 'name' | 'qty', value: string) => {
    setObatList(obatList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // Fungsi hapus baris
  const handleHapusObat = (id: number) => {
    if (obatList.length > 1) {
      setObatList(obatList.filter(item => item.id !== id))
    }
  }

  const handleClose = () => {
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      {/* REVISI 1: Tambahkan overflow-x-hidden dan kurangi padding (p-6) agar pas di mobile */}
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[420px] max-h-[90vh] overflow-y-auto overflow-x-hidden p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-6">
          <div className="bg-[#2F56A6] text-white px-8 py-2.5 rounded-[14px] shadow-sm">
            <span className="font-bold text-[16px] tracking-wide">Obat/Kimia</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Keterangan Obat</label>
          
          {/* AREA INPUT DINAMIS */}
          <div className="flex flex-col gap-3 mt-1 w-full">
            {obatList.map((obat) => (
              // Grid disesuaikan agar ukuran kolom kg tidak memaksa melebar
              <div key={obat.id} className="grid grid-cols-[1fr_80px_auto] gap-2 items-center animate-in fade-in slide-in-from-top-2 duration-300 w-full">
                
                {/* REVISI 2: Tambahkan min-w-0 dan w-full pada input pertama */}
                <input 
                  value={obat.name}
                  onChange={(e) => handleChangeObat(obat.id, 'name', e.target.value)}
                  placeholder="Softener flake"
                  className="w-full min-w-0 h-[48px] rounded-[14px] bg-[#E3EAFA] border border-[#2F56A6]/40 text-[#1A1A1A] font-medium px-4 focus:outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400"
                />
                
                {/* REVISI 3: Tambahkan min-w-0 dan w-full pada input kedua */}
                <input 
                  value={obat.qty}
                  onChange={(e) => handleChangeObat(obat.id, 'qty', e.target.value)}
                  placeholder="50 kg"
                  className="w-full min-w-0 h-[48px] rounded-[14px] bg-[#E3EAFA] border border-[#2F56A6]/40 text-[#1A1A1A] font-medium px-3 focus:outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400"
                />

                {/* Tombol Hapus Baris */}
                {obatList.length > 1 ? (
                  <button 
                    onClick={() => handleHapusObat(obat.id)}
                    className="w-9 h-9 flex items-center justify-center text-red-500 hover:bg-red-100 rounded-[10px] transition-colors ml-1"
                  >
                    <Trash2 size={18} strokeWidth={2.5} />
                  </button>
                ) : (
                  <div className="w-9 ml-1" /> // Spacer
                )}
              </div>
            ))}
          </div>

          {/* LINK TAMBAH OBAT */}
          <div className="flex justify-end mt-2 pr-1">
            <span 
              onClick={handleTambahObat}
              className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              Tambah Obat
            </span>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-8 pt-2">
          <button 
            onClick={handleClose}
            className="w-[46%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Kembali
          </button>
          <button 
            onClick={() => {
              console.log("Data Obat:", obatList)
              handleClose()
            }}
            className="w-[46%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Selesai
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}