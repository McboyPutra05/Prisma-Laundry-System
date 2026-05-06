import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"

interface ModalTagihanProps {
  isOpen: boolean
  onClose: () => void
  customerName?: string
}

export function ModalTagihan({ isOpen, onClose, customerName }: ModalTagihanProps) {
  // State untuk form statis (Merk & Kode PO)
  const [merk, setMerk] = useState("")
  const [kodePo, setKodePo] = useState("")

  // State untuk daftar cucian (Memasukkan Qty, Jenis, dan Harga Satuan)
  const [cucianList, setCucianList] = useState([
    { id: 1, qty: "", type: "", harga: "" }
  ])

  // Reset form tiap kali modal dibuka agar kembali ke kondisi kosong/awal
  useEffect(() => {
    if (isOpen) {
      setMerk("")
      setKodePo("")
      setCucianList([{ id: Date.now(), qty: "", type: "", harga: "" }])
    }
  }, [isOpen])

  // Fungsi untuk menambah baris input baru
  const handleTambahCucian = () => {
    setCucianList([
      ...cucianList,
      { id: Date.now(), qty: "", type: "", harga: "" }
    ])
  }

  // Fungsi untuk mengupdate value ketikan user di baris tertentu
  const handleChangeCucian = (id: number, field: 'qty' | 'type' | 'harga', value: string) => {
    setCucianList(cucianList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  // Fungsi untuk menghapus baris (hanya muncul jika baris > 1)
  const handleHapusCucian = (id: number) => {
    if (cucianList.length > 1) {
      setCucianList(cucianList.filter(item => item.id !== id))
    }
  }

  // Fungsi saat tombol Selesai diklik
  const handleSubmit = () => {
    // Ini format JSON yang nantinya akan kita tembak ke API Golang
    const payload = {
      customer: customerName,
      merk: merk,
      kode_po: kodePo,
      rincian: cucianList
    }
    
    console.log("Data Tagihan Siap Kirim:", payload)
    onClose() // Tutup modal setelah selesai
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-2">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Data Tagihan</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-2">
          
          {/* Customer (Read Only) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Customer</label>
            <Input 
              readOnly 
              value={customerName || "Customer"} 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          {/* Merk & Kode/PO (Berdampingan) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Merk</label>
              <Input 
                placeholder="Juice Ematic" 
                value={merk}
                onChange={(e) => setMerk(e.target.value)}
                className="h-[48px] rounded-[14px] bg-white border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Kode/PO</label>
              <Input 
                placeholder="J 313" 
                value={kodePo}
                onChange={(e) => setKodePo(e.target.value)}
                className="h-[48px] rounded-[14px] bg-white border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm"
              />
            </div>
          </div>

          {/* ==============================================
              RINCIAN CUCIAN & HARGA (DINAMIS BISA DITAMBAH)
          ============================================== */}
          <div className="flex flex-col gap-2 mt-1">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Rincian Cucian & Harga</label>
            
            {cucianList.map((cucian) => (
              <div key={cucian.id} className="grid grid-cols-[1fr_2fr_1.5fr_auto] gap-2 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                <Input 
                  value={cucian.qty}
                  onChange={(e) => handleChangeCucian(cucian.id, 'qty', e.target.value)}
                  placeholder="Qty"
                  type="number"
                  className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3"
                />
                <Input 
                  value={cucian.type}
                  onChange={(e) => handleChangeCucian(cucian.id, 'type', e.target.value)}
                  placeholder="Keterangan (cth: Bio Stone)"
                  className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3"
                />
                <Input 
                  value={cucian.harga}
                  onChange={(e) => handleChangeCucian(cucian.id, 'harga', e.target.value)}
                  placeholder="Harga Rp"
                  type="number"
                  className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3"
                />
                
                {/* Tombol Hapus */}
                {cucianList.length > 1 ? (
                  <button 
                    onClick={() => handleHapusCucian(cucian.id)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                ) : (
                  <div className="w-[36px]" /> // Spacer agar layout sejajar
                )}
              </div>
            ))}

            {/* Link Tambah Cucian */}
            <div className="flex justify-end mt-1 pr-1">
              <span 
                onClick={handleTambahCucian}
                className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
              >
                + Tambah Rincian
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
            onClick={handleSubmit}
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95"
          >
            Selesai
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}