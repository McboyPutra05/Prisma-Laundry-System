import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit } from "lucide-react"
import { apiFetch } from "@/lib/api"

interface ModalCustomerProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void 
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalCustomer({ isOpen, onClose, onSuccess, onShowToast }: ModalCustomerProps) {
  const [nama, setNama] = useState("")
  const [noWa, setNoWa] = useState("")
  const [password, setPassword] = useState("")
  const [billingCycle, setBillingCycle] = useState("Bulanan")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Reset form tiap kali modal dibuka
  useEffect(() => {
    if (isOpen) {
      setNama("")
      setNoWa("")
      setPassword("")
      setBillingCycle("Bulanan")
      setIsSubmitting(false)
    }
  }, [isOpen])

  const handleSubmit = async () => {
    // 1. Validasi input sederhana
    if (!nama || !noWa || !password) {
      if (onShowToast) onShowToast("Harap isi semua kolom!", "error")
      else alert("Harap isi semua kolom!");
      return;
    }

    if (password.length < 6) {
      if (onShowToast) onShowToast("Password minimal 6 karakter!", "error")
      else alert("Password minimal 6 karakter!");
      return;
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      const payload = {
        name: nama,
        phone: noWa,
        password: password,
        role: "customer",
        billing_cycle: billingCycle
      }

      const response = await apiFetch("/customers", {
        method: "POST",
        body: JSON.stringify(payload)
      })

      const result = await response.json();

      if (response.ok) {
        if (onShowToast) onShowToast("Berhasil simpan data!", "success")
        onSuccess();
        onClose();
      } else {
        if (onShowToast) onShowToast("Gagal Simpan: " + (result.error || "Terjadi kesalahan di server"), "error")
        else alert("Gagal Simpan: " + (result.error || "Terjadi kesalahan di server"));
        console.error("Detail Error:", result);
        setIsSubmitting(false)
      }
    } catch (error) {
      if (onShowToast) onShowToast("Tidak bisa terhubung ke server Golang. Pastikan backend sudah jalan!", "error")
      else alert("Tidak bisa terhubung ke server Golang. Pastikan backend sudah jalan!");
      console.error("Kesalahan Jaringan:", error);
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-6">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Tambah Customer</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-5 mt-2">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Nama Customer</label>
            <input 
              type="text" 
              placeholder="cth: Udin"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">No. Wa</label>
            <input 
              type="text" 
              placeholder="cth: 086765812312"
              value={noWa}
              onChange={(e) => setNoWa(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Buat Password Sementara</label>
            <input 
              type="password" 
              placeholder="Minimal 6 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Siklus Tagihan</label>
            <select
              value={billingCycle}
              onChange={(e) => setBillingCycle(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all cursor-pointer appearance-none"
            >
              <option value="Mingguan">Mingguan (1 Minggu)</option>
              <option value="Per 2 Minggu">Per 2 Minggu</option>
              <option value="Bulanan">Bulanan (1 Bulan)</option>
            </select>
            <p className="text-[12px] text-gray-500 ml-1 mt-0.5">Tentukan frekuensi penagihan untuk customer ini</p>
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-10 pt-2">
          <button 
            onClick={onClose}
            className="w-[45%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Kembali
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] disabled:opacity-50 text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            {isSubmitting ? "Menyimpan..." : "Tambah customer"}
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
