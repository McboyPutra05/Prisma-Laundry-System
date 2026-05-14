import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"

interface ModalEditBarangProps {
  isOpen: boolean
  onClose: () => void
  itemData: any
  onSuccess: () => void // 🔥 Kita ganti jadi onSuccess untuk me-refresh tabel
}

export function ModalEditBarang({ isOpen, onClose, itemData, onSuccess }: ModalEditBarangProps) {
  // Default kosong
  const [cucianList, setCucianList] = useState([
    { id: 1, qty: "", type: "" }
  ])

  useEffect(() => {
    if (isOpen) {
      setCucianList([{ id: Date.now(), qty: "", type: "" }])
    }
  }, [isOpen])

  const handleTambahCucian = () => {
    setCucianList([...cucianList, { id: Date.now(), qty: "", type: "" }])
  }

  const handleChangeCucian = (id: number, field: 'qty' | 'type', value: string) => {
    setCucianList(cucianList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const handleHapusCucian = (id: number) => {
    if (cucianList.length > 1) {
      setCucianList(cucianList.filter(item => item.id !== id))
    }
  }

  // 🔥 FUNGSI HIT API KE DATABASE GOLANG 🔥
  const handleSubmit = async () => {
    const validData = cucianList.filter(item => item.qty.trim() !== "" || item.type.trim() !== "");

    try {
      const response = await fetch(`http://localhost:8080/api/v1/status-barang/${itemData.id}/keterangan`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keterangan: validData })
      });

      if (response.ok) {
        onSuccess() 
        onClose()   
      } else {
        // 🔥 TAMBAHAN UNTUK CEK ERROR
        const errData = await response.json();
        alert("Gagal dari backend: " + JSON.stringify(errData));
        console.error("Detail Error:", errData);
      }
    } catch (error) {
      alert("Error jaringan atau server Golang mati!");
      console.error("Terjadi kesalahan:", error);
    }
  }

  if (!itemData) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        <div className="flex justify-center -mt-2 mb-2">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Edit Barang</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Customer</label>
            <Input readOnly value={itemData.customer || "-"} className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Merk</label>
            <Input readOnly value={itemData.name || "Juice Ematic"} className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Banyak PO</label>
              <Input readOnly value={itemData.qty || "-"} className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Kode/PO</label>
              <Input readOnly value={itemData.code || "-"} className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none" />
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-1">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Keterangan Cucian</label>
            
            {cucianList.map((cucian) => (
              <div key={cucian.id} className="grid grid-cols-[1fr_1fr_auto] gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                <Input value={cucian.qty} onChange={(e) => handleChangeCucian(cucian.id, 'qty', e.target.value)} placeholder="Jml Lsn" className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm" />
                <Input value={cucian.type} onChange={(e) => handleChangeCucian(cucian.id, 'type', e.target.value)} placeholder="Jenis Cucian" className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm" />
                
                {cucianList.length > 1 ? (
                  <button onClick={() => handleHapusCucian(cucian.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 size={20} />
                  </button>
                ) : (
                  <div className="w-[36px]" /> 
                )}
              </div>
            ))}

            <div className="flex justify-end mt-1 pr-1">
              <span onClick={handleTambahCucian} className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity">
                Tambah Cucian
              </span>
            </div>
          </div>

        </div>

        <div className="flex justify-between items-center mt-6 pt-2">
          <Button onClick={onClose} className="w-[45%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95">
            Kembali
          </Button>
          <Button onClick={handleSubmit} className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95">
            Selesai
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}