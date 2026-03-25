import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"

interface ModalEditBarangProps {
  isOpen: boolean
  onClose: () => void
  itemData: any
}

export function ModalEditBarang({ isOpen, onClose, itemData }: ModalEditBarangProps) {
  // State untuk menyimpan daftar input "Keterangan Cucian"
  // Defaultnya kita kasih 1 baris berisi "15 Lsn" dan "Bio Stone"
  const [cucianList, setCucianList] = useState([
    { id: 1, qty: "15 Lsn", type: "Bio Stone" }
  ])

  // Reset state tiap kali modal dibuka agar kembali ke kondisi awal
  useEffect(() => {
    if (isOpen) {
      setCucianList([{ id: Date.now(), qty: "15 Lsn", type: "Bio Stone" }])
    }
  }, [isOpen])

  // Fungsi untuk menambah baris input baru
  const handleTambahCucian = () => {
    setCucianList([
      ...cucianList,
      { id: Date.now(), qty: "", type: "" } // Tambah objek kosong dengan ID unik
    ])
  }

  // Fungsi untuk mengupdate value ketikan user di baris tertentu
  const handleChangeCucian = (id: number, field: 'qty' | 'type', value: string) => {
    setCucianList(cucianList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // (Opsional Bonus) Fungsi untuk menghapus baris jika kelebihan klik
  const handleHapusCucian = (id: number) => {
    if (cucianList.length > 1) {
      setCucianList(cucianList.filter(item => item.id !== id))
    }
  }

  if (!itemData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      {/* Tambahan: max-h-[90vh] overflow-y-auto agar modal bisa di-scroll kalau formnya kepanjangan */}
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-2">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Edit Barang</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-2">
          
          {/* Customer */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Customer</label>
            <Input 
              readOnly 
              value={itemData.customer} 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          {/* Merk */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Merk</label>
            <Input 
              readOnly 
              value="Juice Ematic" 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          {/* Banyak PO & Kode PO (2 Kolom) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Banyak PO</label>
              <Input 
                readOnly 
                value={itemData.qty} 
                className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Kode/PO</label>
              <Input 
                readOnly 
                value={itemData.code} 
                className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
              />
            </div>
          </div>

          {/* ==============================================
              KETERANGAN CUCIAN (DINAMIS / BISA DITAMBAH)
          ============================================== */}
          <div className="flex flex-col gap-2 mt-1">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Keterangan Cucian</label>
            
            {/* Mapping state cucianList untuk merender input berulang-ulang */}
            {cucianList.map((cucian, index) => (
              <div key={cucian.id} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                <Input 
                  value={cucian.qty}
                  onChange={(e) => handleChangeCucian(cucian.id, 'qty', e.target.value)}
                  placeholder="Jml Lsn"
                  className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm"
                />
                <Input 
                  value={cucian.type}
                  onChange={(e) => handleChangeCucian(cucian.id, 'type', e.target.value)}
                  placeholder="Jenis Cucian"
                  className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm"
                />
                
                {/* Tombol Hapus (Opsional, hanya muncul kalau barisnya > 1) */}
                {cucianList.length > 1 ? (
                  <button 
                    onClick={() => handleHapusCucian(cucian.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                ) : (
                  <div className="w-[36px]" /> // Spacer agar layout grid tidak bergeser
                )}
              </div>
            ))}

            {/* Link Tambah Cucian */}
            <div className="flex justify-end mt-1 pr-1">
              <span 
                onClick={handleTambahCucian}
                className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
              >
                Tambah Cucian
              </span>
            </div>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-6 pt-2">
          <Button 
            onClick={onClose}
            className="w-[45%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95"
          >
            Kembali
          </Button>
          <Button 
            onClick={() => {
              // Disini nanti kamu bisa simpan data cucianList ke API/Backend
              console.log("Data yang akan disimpan:", cucianList)
              onClose()
            }}
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95"
          >
            Selesai
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}