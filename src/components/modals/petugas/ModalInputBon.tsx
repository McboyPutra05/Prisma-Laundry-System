import { useState, KeyboardEvent, useRef, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X } from "lucide-react"
import { apiFetch } from "@/lib/api"

interface ModalInputBonProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalInputBon({ isOpen, onClose }: ModalInputBonProps) {
  const [tanggal, setTanggal] = useState("")
  const [items, setItems] = useState<string[]>([])
  const [inputValue, setInputValue] = useState("")
  const [totalHarga, setTotalHarga] = useState("")

  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setItems([])
      setInputValue("")
      setTotalHarga("")
    }
  }, [isOpen])

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      e.preventDefault()
      setItems([...items, inputValue.trim()])
      setInputValue("")
    }
    if (e.key === 'Backspace' && inputValue === '' && items.length > 0) {
      const newItems = [...items]
      newItems.pop()
      setItems(newItems)
    }
  }

  const handleRemoveItem = (indexToRemove: number) => {
    setItems(items.filter((_, index) => index !== indexToRemove))
  }

  const handleContainerClick = () => {
    inputRef.current?.focus()
  }

  const handleClose = () => {
    onClose()
  }

  const handleSimpan = async () => {
    const finalItems = [...items];
    if (inputValue.trim() !== "") {
      finalItems.push(inputValue.trim());
    }

    if (!tanggal || finalItems.length === 0 || !totalHarga) {
      alert("Harap isi tanggal, minimal 1 barang, dan total pembelian!");
      return;
    }

    const parts = tanggal.split("-");
    let namaBulan = "Januari";
    if (parts.length === 3) {
      const monthIndex = parseInt(parts[1], 10) - 1;
      const daftarBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      namaBulan = daftarBulan[monthIndex] || "Januari";
    }

    const payload = {
      bulan: namaBulan,
      tanggal: tanggal,
      barang: finalItems.join(", "),
      total: totalHarga
    };

    try {
      const response = await apiFetch("/pengeluaran", {
        method: "POST",
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (response.ok) {
        alert("Data Bon berhasil disimpan!");
        handleClose();
      } else {
        alert("Gagal simpan data: " + (result.error || "Server error"));
      }
    } catch (error) {
      alert("Gagal terhubung ke server!");
      console.error(error);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-[#F0F4FA] sm:max-w-[440px] p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        <div className="flex justify-center -mt-4 mb-6">
          <div className="bg-[#2F56A6] text-white px-6 py-3 rounded-[14px] shadow-sm">
            <span className="font-bold text-[16px] tracking-wide">Bon Pembelian</span>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tanggal</label>
            <input 
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full h-[52px] bg-white border border-gray-400 rounded-[14px] px-4 text-[14px] text-[#1A1A1A] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all cursor-pointer uppercase appearance-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Beli apa aja?</label>
            <div 
              onClick={handleContainerClick}
              className="min-h-[52px] bg-white border border-gray-400 rounded-[14px] p-2 flex flex-wrap gap-2 items-center cursor-text focus-within:ring-2 focus-within:ring-[#2F56A6] focus-within:border-transparent transition-all"
            >
              {items.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#2F56A6] text-white flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] animate-in zoom-in duration-200"
                >
                  <button 
                    onClick={(e) => {
                      e.stopPropagation() 
                      handleRemoveItem(index)
                    }}
                    className="hover:bg-white/20 p-0.5 rounded-md transition-colors"
                  >
                    <X size={14} strokeWidth={3} />
                  </button>
                  <span className="text-[13px] font-medium">{item}</span>
                </div>
              ))}

              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={items.length === 0 ? "Ketik lalu tekan Enter..." : ""}
                className="flex-1 bg-transparent border-none outline-none text-[#1A1A1A] text-[14px] min-w-[120px] px-1 h-8"
              />
            </div>
          </div>
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Total Pembelian</label>
            <input 
              type="text"
              value={totalHarga}
              onChange={(e) => setTotalHarga(e.target.value)}
              placeholder="50000"
              className="w-full h-[52px] bg-[#F0F4FA] border border-gray-400 rounded-[14px] px-4 text-[15px] text-[#1A1A1A] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-500"
            />
          </div>

        </div>

        <div className="flex justify-between items-center mt-10">
          <button 
            onClick={handleClose}
            className="w-[46%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Kembali
          </button>
          <button 
            onClick={handleSimpan}
            className="w-[46%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Selesai
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
