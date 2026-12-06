import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Edit, Trash2 } from "lucide-react"
import { apiFetch } from "@/lib/api"

interface ModalTagihanProps {
  isOpen: boolean
  onClose: () => void
  customerName?: string
  customerId?: string
  onSuccess?: () => void
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalTagihan({ isOpen, onClose, customerName, customerId, onSuccess, onShowToast }: ModalTagihanProps) {
  const [tanggal, setTanggal] = useState("")
  const [merk, setMerk] = useState("")
  const [kodePo, setKodePo] = useState("")
  const [noCelana, setNoCelana] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [cucianList, setCucianList] = useState([
    { id: 1, qty: "", item: "", jenisCucian: "", harga: "" }
  ])

  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setMerk("")
      setKodePo("")
      setNoCelana("")
      setCucianList([{ id: Date.now(), qty: "", item: "", jenisCucian: "", harga: "" }])
      setIsSubmitting(false)
    }
  }, [isOpen])

  const handleTambahCucian = () => {
    setCucianList([
      ...cucianList,
      { id: Date.now(), qty: "", item: "", jenisCucian: "", harga: "" }
    ])
  }

  const handleChangeCucian = (id: number, field: 'qty' | 'item' | 'jenisCucian' | 'harga', value: string) => {
    setCucianList(cucianList.map(row => 
      row.id === id ? { ...row, [field]: value } : row
    ))
  }

  const handleHapusCucian = (id: number) => {
    if (cucianList.length > 1) {
      setCucianList(cucianList.filter(row => row.id !== id))
    }
  }

  const handleSubmit = async () => {
    if (!tanggal || !customerId) {
      if (onShowToast) onShowToast("Harap isi tanggal transaksi terlebih dahulu!", "error")
      else alert("Harap isi tanggal transaksi terlebih dahulu!")
      return
    }

    const validRincian = cucianList.filter(
      (item) => item.qty.trim() !== "" && item.item.trim() !== "" && item.harga.trim() !== ""
    )
    if (validRincian.length === 0) {
      if (onShowToast) onShowToast("Harap isi minimal 1 baris rincian (Qty, Item, dan Harga)!", "error")
      else alert("Harap isi minimal 1 baris rincian (Qty, Item, dan Harga)!")
      return
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    const payload = {
      customer_id: customerId,
      tanggal: tanggal,
      merk: merk,
      kode_po: kodePo,
      no_celana: noCelana,
      rincian: validRincian.map(item => ({
        qty: item.qty,
        item: item.item,
        jenisCucian: item.jenisCucian,
        harga: item.harga
      }))
    }
    
    try {
      const response = await apiFetch("/tagihan/rinci", {
        method: "POST",
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        if (onShowToast) onShowToast("Data Tagihan Berhasil Disimpan ke Database!", "success")
        if (onSuccess) onSuccess()
        onClose()
      } else {
        if (onShowToast) onShowToast("Gagal menyimpan data ke server.", "error")
        else alert("Gagal menyimpan data ke server.")
        setIsSubmitting(false)
      }
    } catch (error) {
      if (onShowToast) onShowToast("Terjadi kesalahan jaringan.", "error")
      else alert("Terjadi kesalahan jaringan.")
      console.error(error)
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[680px] max-h-[90vh] overflow-y-auto p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-2">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Data Tagihan</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Customer</label>
            <Input 
              readOnly 
              value={customerName || "Customer"} 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-medium focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tanggal</label>
              <Input 
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="h-[48px] rounded-[14px] bg-white border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm uppercase cursor-pointer"
              />
            </div>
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
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">No. Celana</label>
              <Input 
                placeholder="Cth: no besar/no kecil" 
                value={noCelana}
                onChange={(e) => setNoCelana(e.target.value)}
                className="h-[48px] rounded-[14px] bg-white border-gray-300 text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-1 w-full">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Rincian Cucian & Harga</label>
            
            {cucianList.map((cucian, idx) => (
              <div 
                key={cucian.id} 
                className="relative bg-white sm:bg-transparent p-4 sm:p-0 rounded-2xl border border-gray-100 sm:border-none shadow-sm sm:shadow-none grid grid-cols-1 sm:grid-cols-[0.8fr_2.5fr_2.5fr_1.8fr_auto] gap-2.5 sm:gap-2 items-center animate-in fade-in slide-in-from-top-2 duration-300"
              >
                {/* Header for mobile view */}
                <div className="flex sm:hidden justify-between items-center mb-1 pb-1.5 border-b border-gray-100">
                  <span className="font-bold text-[13px] text-[#2F56A6]">Item Rincian #{idx + 1}</span>
                  {cucianList.length > 1 && (
                    <button 
                      onClick={() => handleHapusCucian(cucian.id)}
                      className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-colors flex items-center gap-1 text-[12px] font-bold"
                    >
                      <Trash2 size={16} /> Hapus
                    </button>
                  )}
                </div>

                {/* Content grid for mobile */}
                <div className="grid grid-cols-2 sm:contents gap-2.5">
                  <div className="flex flex-col sm:block gap-1">
                    <span className="sm:hidden text-[11px] font-bold text-gray-500 ml-0.5">Qty</span>
                    <Input 
                      value={cucian.qty}
                      onChange={(e) => handleChangeCucian(cucian.id, 'qty', e.target.value)}
                      placeholder="Qty"
                      type="number"
                      className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3 text-center w-full"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:block gap-1">
                    <span className="sm:hidden text-[11px] font-bold text-gray-500 ml-0.5">Barang</span>
                    <Input 
                      value={cucian.item}
                      onChange={(e) => handleChangeCucian(cucian.id, 'item', e.target.value)}
                      placeholder="Barang (C Panjang)"
                      className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3 w-full"
                    />
                  </div>

                  <div className="flex flex-col sm:block gap-1">
                    <span className="sm:hidden text-[11px] font-bold text-gray-500 ml-0.5">Proses</span>
                    <Input 
                      value={cucian.jenisCucian}
                      onChange={(e) => handleChangeCucian(cucian.id, 'jenisCucian', e.target.value)}
                      placeholder="Proses (Bio Stone)"
                      className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3 w-full"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:block gap-1">
                    <span className="sm:hidden text-[11px] font-bold text-gray-500 ml-0.5">Harga</span>
                    <Input 
                      value={cucian.harga}
                      onChange={(e) => handleChangeCucian(cucian.id, 'harga', e.target.value)}
                      placeholder="Harga (Rp)"
                      type="number"
                      className="h-[48px] rounded-[14px] bg-[#DFE8FF] border-[#2F56A6] text-[#1A1A1A] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] shadow-sm px-3 w-full"
                    />
                  </div>
                </div>
                
                {/* Delete button for desktop */}
                <div className="hidden sm:block">
                  {cucianList.length > 1 ? (
                    <button 
                      onClick={() => handleHapusCucian(cucian.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Hapus baris"
                    >
                      <Trash2 size={20} />
                    </button>
                  ) : (
                    <div className="w-[36px]" /> 
                  )}
                </div>
              </div>
            ))}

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
            disabled={isSubmitting}
            className="w-[45%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] disabled:opacity-50 text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95"
          >
            {isSubmitting ? "Menyimpan..." : "Selesai"}
          </Button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
