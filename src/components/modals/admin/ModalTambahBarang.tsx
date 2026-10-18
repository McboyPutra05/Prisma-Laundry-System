import { useState, useEffect, useRef } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit, Camera, Sparkles, Loader2, CheckCircle2, AlertCircle, Upload } from "lucide-react"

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
  const [isScanning, setIsScanning] = useState(false)
  const [scanMessage, setScanMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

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
      setIsScanning(false)
      setScanMessage(null)

      const fetchCustomers = async () => {
        try {
          const response = await fetch("http://localhost:8080/api/v1/customers")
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

  const handleFileScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsScanning(true)
    setScanMessage(null)

    const formData = new FormData()
    formData.append("image", file)

    try {
      const response = await fetch("http://localhost:8080/api/v1/scan-surat-jalan", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Gagal memindai gambar surat jalan")
      }

      const data = result.data
      if (data) {
        if (data.customer_name) {
          const matched = customerList.find((c: any) => {
            const name = (c.name || c.customer_name || "").toLowerCase()
            const target = data.customer_name.toLowerCase()
            return name.includes(target) || target.includes(name)
          })
          if (matched) {
            setCustomer(matched.name || matched.customer_name)
          }
        }
        if (data.tanggal) setTanggal(data.tanggal)
        if (data.tukang_jahit) setTukangJahit(data.tukang_jahit)
        if (data.jenis_barang) setBarang(data.jenis_barang)
        if (data.qty) setQty(data.qty)
        if (data.code) setKode(data.code)
        if (data.jenis_cucian && data.jenis_cucian !== "-") setJenisCucian(data.jenis_cucian)

        setScanMessage({
          type: "success",
          text: `Surat jalan berhasil dibaca AI (${data.code || "PO terdeteksi"})! Silakan cek & sesuaikan data sebelum simpan.`,
        })
      }
    } catch (err: any) {
      console.error("Scan error:", err)
      setScanMessage({
        type: "error",
        text: err.message || "Terjadi kesalahan saat memindai surat jalan.",
      })
    } finally {
      setIsScanning(false)
      if (cameraInputRef.current) {
        cameraInputRef.current.value = ""
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    }
  }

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

      const response = await fetch("http://localhost:8080/api/v1/status-barang", {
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
        <div className="flex justify-center -mt-2 mb-3">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <Edit size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Tambah Barang</span>
          </div>
        </div>

        {/* AI SCAN BANNER & ACTION */}
        <div className="flex flex-col gap-2.5 mb-2">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-[1.5px] rounded-2xl shadow-sm">
            <div className="bg-white p-2.5 rounded-[15px] flex flex-col gap-2">
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5 text-indigo-700 font-bold text-[13px]">
                  <Sparkles size={16} className="text-yellow-500 animate-pulse" />
                  <span>Auto-fill Cerdas (Vision AI)</span>
                </div>
                <span className="text-[11px] text-gray-400 font-medium">Gemini AI</span>
              </div>

              {isScanning ? (
                <div className="py-3 px-4 bg-indigo-50/80 border border-indigo-100 rounded-xl flex items-center justify-center gap-2.5 text-indigo-700 font-semibold text-[13px]">
                  <Loader2 className="animate-spin text-indigo-600" size={18} />
                  <span>AI sedang menganalisis foto surat masuk...</span>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    className="py-2.5 px-3 bg-[#2F56A6] hover:bg-[#254587] active:scale-[0.98] text-white rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <Camera size={16} />
                    <span>Ambil Foto Kamera</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 rounded-xl font-bold text-[13px] flex items-center justify-center gap-2 transition-all cursor-pointer border border-slate-200"
                  >
                    <Upload size={16} className="text-slate-600" />
                    <span>Upload dari File</span>
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Input kamera langsung (HP akan buka kamera) */}
          <input 
            type="file" 
            ref={cameraInputRef} 
            accept="image/*" 
            capture="environment" 
            className="hidden" 
            onChange={handleFileScan} 
          />

          {/* Input upload file / galeri (buka file explorer / galeri foto) */}
          <input 
            type="file" 
            ref={fileInputRef} 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileScan} 
          />

          {scanMessage && (
            <div 
              className={`text-[13px] px-3.5 py-2.5 rounded-xl flex items-start gap-2 shadow-sm animate-in fade-in transition-all ${
                scanMessage.type === "success" 
                  ? "bg-emerald-50 border border-emerald-200 text-emerald-800" 
                  : "bg-rose-50 border border-rose-200 text-rose-800"
              }`}
            >
              {scanMessage.type === "success" ? (
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
              )}
              <span className="font-medium leading-relaxed">{scanMessage.text}</span>
            </div>
          )}
        </div>

        {/* FORM FIELDS */}
        <div className="flex flex-col gap-4 mt-1">
          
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
