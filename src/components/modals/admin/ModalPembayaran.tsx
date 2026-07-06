import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Wallet } from "lucide-react"

interface ModalPembayaranProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalPembayaran({ isOpen, onClose, onSuccess, onShowToast }: ModalPembayaranProps) {
  const [formData, setFormData] = useState({
    customer_id: "",
    tanggal: "",
    nominal: "",
    metode: "Transfer",
    keterangan: ""
  })

  const [customers, setCustomers] = useState<{id: string, name: string}[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setFormData({ customer_id: "", tanggal: "", nominal: "", metode: "Transfer", keterangan: "" })
      setIsSubmitting(false)
      
      fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/customers")
        .then(res => res.json())
        .then(res => {
          if (res.data) setCustomers(res.data)
        })
        .catch(err => console.error("Gagal ambil customer:", err))
    }
  }, [isOpen])

  const handleSimpan = async () => {
    if (!formData.customer_id || !formData.tanggal || !formData.nominal) {
      if (onShowToast) onShowToast("Customer, Tanggal, dan Nominal wajib diisi!", "error")
      else alert("Customer, Tanggal, dan Nominal wajib diisi!")
      return
    }

    const nominalValue = parseFloat(formData.nominal)
    if (nominalValue <= 0) {
      if (onShowToast) onShowToast("Nominal pembayaran harus lebih dari Rp 0!", "error")
      else alert("Nominal pembayaran harus lebih dari Rp 0!")
      return
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      const payload = {
        ...formData,
        nominal: nominalValue
      }

      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/pembayaran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        if (onShowToast) onShowToast("Data Pembayaran Berhasil Disimpan!", "success")
        onSuccess()
      } else {
        if (onShowToast) onShowToast("Gagal menyimpan data.", "error")
        else alert("Gagal menyimpan data.")
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error(error)
      if (onShowToast) onShowToast("Terjadi kesalahan jaringan.", "error")
      else alert("Terjadi kesalahan jaringan.")
      setIsSubmitting(false)
    }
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
              value={formData.customer_id}
              onChange={(e) => setFormData({...formData, customer_id: e.target.value})}
              className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] appearance-none"
            >
              <option value="" disabled>Pilih nama customer...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Tanggal Bayar</label>
            <input 
              type="date"
              value={formData.tanggal}
              onChange={(e) => setFormData({...formData, tanggal: e.target.value})}
              className="w-full h-[52px] bg-white border border-gray-300 rounded-[14px] px-4 text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] uppercase cursor-pointer"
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
            disabled={isSubmitting}
            className="w-[46%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] disabled:opacity-50 text-white rounded-[14px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            {isSubmitting ? "Menyimpan..." : "Simpan Data"}
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
