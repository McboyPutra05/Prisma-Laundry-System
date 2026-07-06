import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit, X } from "lucide-react"

interface ModalPengeluaranProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalPengeluaran({ isOpen, onClose, onSuccess, onShowToast }: ModalPengeluaranProps) {
  const [tanggal, setTanggal] = useState("")
  const [total, setTotal] = useState("")
  
  const [barangInput, setBarangInput] = useState("")
  const [barangList, setBarangList] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setTotal("")
      setBarangInput("")
      setBarangList([]) 
      setIsSubmitting(false)
    }
  }, [isOpen])

  const handleAddBarang = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && barangInput.trim() !== '') {
      e.preventDefault()
      if (!barangList.includes(barangInput.trim())) {
        setBarangList([...barangList, barangInput.trim()])
      }
      setBarangInput("")
    }
  }

  const handleRemoveBarang = (itemToRemove: string) => {
    setBarangList(barangList.filter(item => item !== itemToRemove))
  }

  const handleSubmit = async () => {
    // Jalankan auto-add barang jika ada teks yang belum ditekan Enter
    let finalBarangList = [...barangList]
    if (barangInput.trim() !== "") {
      if (!finalBarangList.includes(barangInput.trim())) {
        finalBarangList.push(barangInput.trim())
      }
    }

    if (!tanggal || finalBarangList.length === 0 || !total) {
      if (onShowToast) onShowToast("Harap isi tanggal, minimal 1 barang, dan total pengeluaran!", "error")
      else alert("Harap isi tanggal, minimal 1 barang, dan total pengeluaran!")
      return
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    const delimiter = tanggal.includes("-") ? "-" : "/";
    const parts = tanggal.split(delimiter);
    let namaBulan = "Januari";
    if (parts.length === 3) {
      // If YYYY-MM-DD (type="date"): parts[1] is the month
      // If DD/MM/YYYY (type="text" fallback): parts[1] is the month
      const monthIndex = parseInt(parts[1], 10) - 1;
      const daftarBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      if (monthIndex >= 0 && monthIndex <= 11) {
        namaBulan = daftarBulan[monthIndex];
      }
    }

    const payload = {
      bulan: namaBulan,
      tanggal: tanggal,
      barang: finalBarangList.join(", "),
      total: total
    };

    try {
      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/pengeluaran", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        if (onShowToast) onShowToast("Data pengeluaran berhasil disimpan!", "success")
        if (onSuccess) onSuccess()
        else onClose();
      } else {
        if (onShowToast) onShowToast("Gagal simpan data: " + (result.error || "Server error"), "error")
        else alert("Gagal simpan data: " + (result.error || "Server error"));
        setIsSubmitting(false)
      }
    } catch (error) {
      if (onShowToast) onShowToast("Gagal terhubung ke backend Golang!", "error")
      else alert("Gagal terhubung ke backend Golang!");
      console.error(error);
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] w-[95vw] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-5 md:p-6 rounded-[24px] md:rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        <div className="flex justify-center -mt-2 mb-4 md:mb-6">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2 md:gap-2.5 px-5 md:px-6 py-2.5 md:py-3 rounded-xl shadow-md">
            <Edit size={18} className="md:w-5 md:h-5" strokeWidth={2.5} />
            <span className="font-bold text-[15px] md:text-[17px] tracking-wide">Data Pengeluaran</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-2">
          
          {/* Field Tanggal */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[14px] md:text-[15px] ml-1">Tanggal</label>
            <input 
              type="date" 
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="h-[44px] md:h-[48px] px-3 md:px-4 rounded-[12px] md:rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] text-[13px] md:text-[15px] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          {/* Field Barang (Dynamic Tags) */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[14px] md:text-[15px] ml-1">Barang</label>
            <div className="min-h-[44px] md:min-h-[48px] w-full border border-gray-300 rounded-[12px] md:rounded-[14px] p-2 flex flex-wrap gap-2 items-center focus-within:ring-1 focus-within:ring-[#2F56A6] focus-within:border-[#2F56A6] transition-all bg-white cursor-text shadow-sm">
              {barangList.map((item, idx) => (
                <div key={idx} className="bg-[#2F56A6] text-white px-2.5 py-1 rounded-[8px] flex items-center gap-1.5 md:gap-2 text-[12px] md:text-[13px] font-medium shadow-sm">
                  <button onClick={() => handleRemoveBarang(item)} className="hover:text-gray-300 transition-colors outline-none flex items-center justify-center">
                    <X size={14} strokeWidth={3} />
                  </button>
                  {item}
                </div>
              ))}
              <input 
                type="text"
                value={barangInput}
                onChange={(e) => setBarangInput(e.target.value)}
                onKeyDown={handleAddBarang}
                placeholder={barangList.length === 0 ? "Ketik lalu tekan Enter..." : ""}
                className="flex-1 min-w-[130px] md:min-w-[150px] outline-none bg-transparent text-[13px] md:text-[14px] text-[#1A1A1A] font-medium px-1 h-full placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* Field Total */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[14px] md:text-[15px] ml-1">Total</label>
            <input 
              type="text" 
              placeholder="cth: 15000"
              value={total}
              onChange={(e) => setTotal(e.target.value)}
              className="h-[44px] md:h-[48px] px-3 md:px-4 rounded-[12px] md:rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] text-[13px] md:text-[15px] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-8 pt-2">
          <button 
            onClick={onClose}
            className="w-[45%] h-[46px] md:h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[14px] md:text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Kembali
          </button>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="w-[45%] h-[46px] md:h-[52px] bg-[#0A52C6] hover:bg-[#08419e] disabled:opacity-50 text-white rounded-full font-bold text-[14px] md:text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            {isSubmitting ? "Menyimpan..." : "Tambah Data"}
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
