import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Wallet } from "lucide-react"

interface ModalPembayaranProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalPembayaran({ isOpen, onClose }: ModalPembayaranProps) {
  // State Form Input
  const [formData, setFormData] = useState({
    customerId: "",
    tanggal: "",
    nominal: "",
    metode: "Transfer",
    keterangan: ""
  })

  // Dummy Data Customer untuk Select
  const mockCustomers = [
    { id: "1", name: "Bp. Udin" },
    { id: "2", name: "Hotel Melati" },
  ]

  const handleSimpan = () => {
    console.log("Data Pembayaran:", formData)
    alert("Data pembayaran berhasil disimpan! (Ini masih UI mock)")
    
    // Reset form setelah simpan
    setFormData({ customerId: "", tanggal: "", nominal: "", metode: "Transfer", keterangan: "" })
    // Tutup modal
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F0F4FA] sm:max-w-[480px] p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        <div className="flex justify-center -mt-4 mb-6">
          <div className="bg-[#2F56A6] text-white px-6 py-3 rounded-[14px] shadow-sm flex items-center gap-2">
            <Wallet size={18} strokeWidth={2.5}/>
            <span className="font-bold text-[16px] tracking-wide">Input Pembayaran</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Pilih Customer</label>
            <select 
              value={formData.customerId}
              onChange={(e) => setFormData({...formData, customerId: e.target.value})}
              className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] appearance-none"
            >
              <option value="" disabled>Pilih nama customer...</option>
              {mockCustomers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Tanggal Bayar</label>
            <input 
              type="date"
              value={formData.tanggal}
              onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
              className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] uppercase"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Metode</label>
              <select 
                value={formData.metode}
                onChange={(e) => setFormData({...formData, metode: e.target.value})}
                className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] appearance-none"
              >
                <option value="Transfer">Transfer</option>
                <option value="Cash">Cash</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5 w-full">
              <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Nominal (Rp)</label>
              <input 
                type="number"
                placeholder="500000"
                value={formData.nominal}
                onChange={(e) => setFormData({...formData, nominal: e.target.value})}
                className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[15px] font-bold outline-none focus:ring-2 focus:ring-[#2F56A6]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Keterangan / Catatan</label>
            <textarea 
              placeholder="Contoh: Cicilan pertama bulan februari"
              value={formData.keterangan}
              onChange={(e) => setFormData({...formData, keterangan: e.target.value})}
              className="w-full min-h-[80px] bg-white border border-gray-300 rounded-[14px] p-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] resize-none"
            />
          </div>

        </div>

        <div className="flex justify-between items-center mt-8">
          <button 
            onClick={onClose}
            className="w-[46%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-[14px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Batal
          </button>
          <button 
            onClick={handleSimpan}
            className="w-[46%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-[14px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Simpan Data
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}