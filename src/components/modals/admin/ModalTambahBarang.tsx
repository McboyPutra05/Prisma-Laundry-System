import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit } from "lucide-react"

// Tambahkan prop onSuccess
interface ModalTambahBarangProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void 
}

export function ModalTambahBarang({ isOpen, onClose, onSuccess }: ModalTambahBarangProps) {
  const [customer, setCustomer] = useState("")
  const [tanggal, setTanggal] = useState("")
  const [tukangJahit, setTukangJahit] = useState("")
  const [barang, setBarang] = useState("")
  const [qty, setQty] = useState("")
  const [kode, setKode] = useState("")
  const [jenisCucian, setJenisCucian] = useState("")

  const [customerList, setCustomerList] = useState<any[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Reset form tiap kali modal dibuka
  useEffect(() => {
    if (isOpen) {
      setCustomer("")
      setTanggal("")
      setTukangJahit("")
      setBarang("")
      setQty("")
      setKode("")
      setJenisCucian("")
      setIsSubmitting(false)

      const fetchCustomers = async () => {
        try {
          const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/customers")
          const result = await response.json()
          
          if (response.ok && result.data) {
            setCustomerList(result.data)
          }
        } catch (error) {
          console.error("Gagal mengambil data customer:", error)
        }
      }

      fetchCustomers()
    }
  }, [isOpen])

  const handleSubmit = async () => {
    if (!customer || !barang || !qty || !kode || !jenisCucian) {
      alert("Mohon lengkapi semua data wajib!")
      return
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    const selectedCustomerObj = customerList.find((c: any) => c.name === customer || c.customer_name === customer)
    const customerId = selectedCustomerObj ? selectedCustomerObj.id : 0

    try {
      const payload = {
        customer_id: customerId,
        customer_name: customer,
        tanggal: tanggal,
        tukang_jahit: tukangJahit,
        jenis_barang: barang,
        qty: qty,
        code: kode,
        jenis_cucian: jenisCucian
      }

      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/status-barang", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload)
      })

      if (response.ok) {
        onSuccess() 
        onClose()   
      } else {
        console.error("Gagal menambahkan data barang")
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error)
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-4">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Tambah Barang</span>
          </div>
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-2">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Nama customer</label>
            <select 
              value={customer}
              onChange={(e) => setCustomer(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all appearance-none cursor-pointer"
            >
              <option value="" disabled>-- Pilih Customer --</option>
              {customerList.map((c: any, index: number) => (
                <option key={c.id || index} value={c.name || c.customer_name}>
                  {c.name || c.customer_name}
                </option>
              ))}
            </select>
          </div>

          {/* FIELD TANGGAL */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tanggal</label>
            <input 
              type="date" 
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          {/* FIELD TUKANG JAHIT */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tukang Jahit</label>
            <input 
              type="text" 
              placeholder="cth: Pak Kumis"
              value={tukangJahit}
              onChange={(e) => setTukangJahit(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Barang</label>
            <input 
              type="text" 
              placeholder="cth: celana panjang dws"
              value={barang}
              onChange={(e) => setBarang(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Banyak PO</label>
              <input 
                type="text" 
                placeholder="cth: 100 Lusin"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Kode</label>
              <input 
                type="text" 
                placeholder="cth: J 289/po 90"
                value={kode}
                onChange={(e) => setKode(e.target.value)}
                className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Jenis Cucian</label>
            <input 
              type="text" 
              placeholder="-"
              value={jenisCucian}
              onChange={(e) => setJenisCucian(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center mt-8 pt-2">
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
            {isSubmitting ? "Menyimpan..." : "Tambah Data"}
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
