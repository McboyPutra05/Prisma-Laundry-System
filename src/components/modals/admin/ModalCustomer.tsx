import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit } from "lucide-react"

interface ModalCustomerProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalCustomer({ isOpen, onClose }: ModalCustomerProps) {
  const [nama, setNama] = useState("")
  const [noWa, setNoWa] = useState("")

  // Reset form tiap kali modal dibuka
  useEffect(() => {
    if (isOpen) {
      setNama("")
      setNoWa("")
    }
  }, [isOpen])

  const handleSubmit = () => {
    // Nantinya data ini yang dikirim ke API Golang
    console.log("Data Customer Baru:", { nama, noWa })
    onClose()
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
          
          {/* Field Nama Customer */}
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

          {/* Field No. Wa */}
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
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Tambah customer
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}