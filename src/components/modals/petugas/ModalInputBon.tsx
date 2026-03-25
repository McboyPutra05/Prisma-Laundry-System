import { useState, KeyboardEvent, useRef } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { X } from "lucide-react"

interface ModalInputBonProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalInputBon({ isOpen, onClose }: ModalInputBonProps) {
  // 1. State untuk menyimpan daftar barang (contoh bawaan: "lampu 32W")
  const [items, setItems] = useState<string[]>(["lampu 32W"])
  // 2. State untuk teks yang sedang diketik
  const [inputValue, setInputValue] = useState("")
  // 3. State untuk Total Pembelian
  const [totalHarga, setTotalHarga] = useState("")

  const inputRef = useRef<HTMLInputElement>(null)

  // Fungsi untuk menangani saat tombol keyboard ditekan
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Jika user menekan Enter dan teks tidak kosong
    if (e.key === 'Enter' && inputValue.trim() !== '') {
      e.preventDefault() // Mencegah form submit default
      setItems([...items, inputValue.trim()]) // Tambahkan teks ke dalam array
      setInputValue("") // Kosongkan kolom ketikan
    }
    // (Opsional UX) Jika user menekan Backspace dan input kosong, hapus tag terakhir
    if (e.key === 'Backspace' && inputValue === '' && items.length > 0) {
      const newItems = [...items]
      newItems.pop()
      setItems(newItems)
    }
  }

  // Fungsi untuk menghapus tag saat tombol 'X' diklik
  const handleRemoveItem = (indexToRemove: number) => {
    setItems(items.filter((_, index) => index !== indexToRemove))
  }

  // Fungsi untuk memfokuskan input saat area kotak diklik
  const handleContainerClick = () => {
    inputRef.current?.focus()
  }

  // Reset state saat modal ditutup (Opsional, tergantung kebutuhanmu)
  const handleClose = () => {
    setInputValue("")
    setItems([])
    setTotalHarga("")
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-[#F0F4FA] sm:max-w-[400px] p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-4 mb-4">
          <div className="bg-[#2F56A6] text-white px-6 py-3 rounded-[14px] shadow-sm">
            <span className="font-bold text-[16px] tracking-wide">Bon Pembelian</span>
          </div>
        </div>

        <div className="flex flex-col gap-5 mt-2">
          
          {/* ==============================================
              INPUT 1: BELI APA AJA? (TAG INPUT STYLE)
          ============================================== */}
          <div className="flex flex-col gap-2">
            <label className="text-[#1A1A1A] font-bold text-[16px] ml-1">Beli apa aja?</label>
            
            {/* Kotak yang bertindak seolah-olah input field */}
            <div 
              onClick={handleContainerClick}
              className="min-h-[52px] bg-white border border-gray-400 rounded-[14px] p-2 flex flex-wrap gap-2 items-center cursor-text focus-within:ring-2 focus-within:ring-[#2F56A6] focus-within:border-transparent transition-all"
            >
              {/* Render Tag Biru */}
              {items.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-[#2F56A6] text-white flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] animate-in zoom-in duration-200"
                >
                  <button 
                    onClick={(e) => {
                      e.stopPropagation() // Mencegah klik tembus ke container
                      handleRemoveItem(index)
                    }}
                    className="hover:bg-white/20 p-0.5 rounded-md transition-colors"
                  >
                    <X size={14} strokeWidth={3} />
                  </button>
                  <span className="text-[13px] font-medium">{item}</span>
                </div>
              ))}

              {/* Input Teks Asli (Transparan) */}
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={items.length === 0 ? "Ketik lalu tekan Enter..." : ""}
                className="flex-1 bg-transparent border-none outline-none text-[#1A1A1A] text-[14px] min-w-[120px] px-1"
              />
            </div>
          </div>

          {/* ==============================================
              INPUT 2: TOTAL PEMBELIAN
          ============================================== */}
          <div className="flex flex-col gap-2 mt-2">
            <label className="text-[#1A1A1A] font-bold text-[16px] ml-1">Total Pembelian</label>
            <input 
              type="text"
              value={totalHarga}
              onChange={(e) => setTotalHarga(e.target.value)}
              placeholder="50.000"
              className="h-[52px] w-full bg-[#F0F4FA] border border-gray-400 rounded-[14px] px-4 text-[15px] text-[#1A1A1A] outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-500"
            />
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
              console.log("Data Bon:", { items, totalHarga })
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