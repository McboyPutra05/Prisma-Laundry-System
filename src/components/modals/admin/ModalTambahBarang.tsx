import { useState, useEffect, useRef, useCallback } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit, Camera, Sparkles, Loader2, CheckCircle2, AlertCircle, Upload, X, Aperture } from "lucide-react"
import { apiFetch } from "@/lib/api"

interface ModalTambahBarangProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalTambahBarang({ isOpen, onClose, onSuccess, onShowToast }: ModalTambahBarangProps) {
  const [customer, setCustomer] = useState("")
  const [manualCustomerMode, setManualCustomerMode] = useState(false)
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
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  // Live camera states
  const [isCameraOpen, setIsCameraOpen] = useState(false)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const cameraInputRef = useRef<HTMLInputElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const stopCameraStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setIsCameraOpen(false)
  }, [])

  // Reset form & matikan kamera tiap kali modal dibuka/tutup
  useEffect(() => {
    if (isOpen) {
      setCustomer("")
      setManualCustomerMode(false)
      setTanggal("")
      setTukangJahit("")
      setBarang("")
      setQty("")
      setKode("")
      setJenisCucian("")
      setIsSubmitting(false)
      setIsScanning(false)
      setScanMessage(null)
      setCameraError(null)
      setPreviewUrl(null)
      stopCameraStream()

      const fetchCustomers = async () => {
        try {
          const response = await apiFetch("/customers")
          const result = await response.json()
          if (response.ok && result.data) {
            setCustomerList(result.data)
          }
        } catch (error) {
          console.error("Gagal mengambil data customer:", error)
        }
      }

      fetchCustomers()
    } else {
      stopCameraStream()
    }

    return () => {
      stopCameraStream()
    }
  }, [isOpen, stopCameraStream])

  // Hubungkan stream ke elemen video saat kamera aktif
  useEffect(() => {
    if (isCameraOpen && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current
      videoRef.current.play().catch((err) => {
        console.error("Video play error:", err)
      })
    }
  }, [isCameraOpen])

  const scanImageFile = async (file: File) => {
    setIsScanning(true)
    setScanMessage(null)

    try {
      const objectUrl = URL.createObjectURL(file)
      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev)
        return objectUrl
      })
    } catch {
      // ignore preview error
    }

    const formData = new FormData()
    formData.append("image", file)

    try {
      const response = await apiFetch("/scan-surat-jalan", {
        method: "POST",
        body: formData,
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || "Gagal memindai gambar surat jalan")
      }

      const data = result.data
      if (data) {
        let unmatchedCustomer = ""
        if (data.customer_name) {
          const matched = customerList.find((c: any) => {
            const name = (c.name || c.customer_name || "").toLowerCase()
            const target = data.customer_name.toLowerCase()
            return name.includes(target) || target.includes(name)
          })
          if (matched) {
            setManualCustomerMode(false)
            setCustomer(matched.name || matched.customer_name)
          } else {
            // Jika tidak cocok di daftar customer terdaftar, aktifkan mode manual agar tidak mengunci form
            setManualCustomerMode(true)
            setCustomer(data.customer_name)
            unmatchedCustomer = data.customer_name
          }
        }
        if (data.tanggal) setTanggal(data.tanggal)
        if (data.tukang_jahit) setTukangJahit(data.tukang_jahit)
        if (data.jenis_barang) setBarang(data.jenis_barang)
        if (data.qty) setQty(data.qty)
        if (data.code) setKode(data.code)
        if (data.jenis_cucian && data.jenis_cucian !== "-") setJenisCucian(data.jenis_cucian)

        const extraNote = unmatchedCustomer
          ? ` Catatan: "${unmatchedCustomer}" belum terdaftar di daftar customer (diisi otomatis secara manual).`
          : ""
        setScanMessage({
          type: "success",
          text: `Surat jalan berhasil dibaca AI (${data.code || "PO terdeteksi"})! Silakan cek & sesuaikan data sebelum simpan.${extraNote}`,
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
      if (cameraInputRef.current) cameraInputRef.current.value = ""
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleFileScan = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    await scanImageFile(file)
  }

  const handleOpenLiveCamera = async () => {
    setCameraError(null)
    setScanMessage(null)

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      // Fallback ke input capture native (mobile browser lama / non-HTTPS)
      cameraInputRef.current?.click()
      return
    }

    try {
      let stream: MediaStream
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        })
      } catch {
        // Fallback jika kamera belakang tidak tersedia (misal webcam laptop)
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        })
      }

      streamRef.current = stream
      setIsCameraOpen(true)
    } catch (err: any) {
      console.error("Camera permission/device error:", err)
      setCameraError(
        err?.name === "NotAllowedError"
          ? "Izin kamera ditolak oleh browser. Izinkan akses kamera atau gunakan tombol Upload dari File."
          : "Kamera tidak terdeteksi atau sedang dipakai aplikasi lain. Silakan pilih foto melalui Upload dari File."
      )
    }
  }

  const handleCapturePhoto = async () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    if (!video || !canvas) return

    const width = video.videoWidth || 1280
    const height = video.videoHeight || 720
    canvas.width = width
    canvas.height = height

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.drawImage(video, 0, 0, width, height)
    stopCameraStream()

    canvas.toBlob(
      async (blob) => {
        if (!blob) {
          setScanMessage({ type: "error", text: "Gagal mengambil gambar dari kamera." })
          return
        }
        const capturedFile = new File([blob], `surat-jalan-${Date.now()}.jpg`, {
          type: "image/jpeg",
        })
        await scanImageFile(capturedFile)
      },
      "image/jpeg",
      0.92
    )
  }

  const handleSubmit = async () => {
    if (!customer || !barang || !qty || !kode || !jenisCucian) {
      const msg = "Mohon lengkapi semua data wajib (Customer, Barang, Banyak PO, Kode, Jenis Cucian)!"
      if (onShowToast) onShowToast(msg, "error")
      else alert(msg)
      return
    }

    if (isSubmitting) return
    setIsSubmitting(true)

    const selectedCustomerObj = customerList.find(
      (c: any) => (c.name || c.customer_name || "").toLowerCase() === customer.trim().toLowerCase()
    )
    const customerId = selectedCustomerObj ? selectedCustomerObj.id : 0

    try {
      const payload = {
        customer_id: customerId,
        customer_name: customer.trim(),
        tanggal: tanggal || new Date().toISOString().split("T")[0],
        tukang_jahit: tukangJahit,
        jenis_barang: barang,
        qty: qty,
        code: kode,
        jenis_cucian: jenisCucian,
      }

      const response = await apiFetch("/status-barang", {
        method: "POST",
        body: JSON.stringify(payload),
      })

      const result = await response.json().catch(() => ({}))

      if (response.ok) {
        if (onShowToast) onShowToast("Barang berhasil ditambahkan!", "success")
        onSuccess()
        onClose()
      } else {
        const errMsg = result.error || "Gagal menambahkan data barang"
        if (onShowToast) onShowToast(errMsg, "error")
        else alert(errMsg)
        setIsSubmitting(false)
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error)
      const errMsg = "Gagal terhubung ke server backend."
      if (onShowToast) onShowToast(errMsg, "error")
      else alert(errMsg)
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) { stopCameraStream(); onClose() } }}>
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
              ) : isCameraOpen ? (
                <div className="flex flex-col gap-2.5">
                  <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      muted
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={stopCameraStream}
                      className="py-2.5 px-3 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-bold text-[13px] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                    >
                      <X size={16} />
                      <span>Tutup Kamera</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleCapturePhoto}
                      className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-[13px] flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer"
                    >
                      <Aperture size={16} />
                      <span>Jepret & Scan AI</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleOpenLiveCamera}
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

              {previewUrl && !isCameraOpen && (
                <div className="flex items-center gap-2.5 pt-1 px-1">
                  <img
                    src={previewUrl}
                    alt="Preview Surat Jalan"
                    className="w-12 h-12 rounded-lg object-cover border border-gray-200"
                  />
                  <span className="text-[11px] text-gray-500 font-medium">
                    Foto terakhir berhasil diambil untuk pemindaian AI.
                  </span>
                </div>
              )}
            </div>
          </div>

          <canvas ref={canvasRef} className="hidden" />

          {/* Input kamera native sebagai fallback */}
          <input
            type="file"
            ref={cameraInputRef}
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileScan}
          />

          {/* Input upload file / galeri */}
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
            className="hidden"
            onChange={handleFileScan}
          />

          {cameraError && (
            <div className="text-[12px] px-3.5 py-2.5 rounded-xl flex items-start gap-2 bg-amber-50 border border-amber-200 text-amber-800">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <span className="font-medium leading-relaxed">{cameraError}</span>
                <button
                  type="button"
                  onClick={() => cameraInputRef.current?.click()}
                  className="text-left text-[11px] font-bold underline text-[#2F56A6]"
                >
                  Coba buka aplikasi kamera bawaan perangkat
                </button>
              </div>
            </div>
          )}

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
            <div className="flex items-center justify-between px-1">
              <label className="text-[#1A1A1A] font-bold text-[15px]">Nama customer</label>
              <button
                type="button"
                onClick={() => {
                  setManualCustomerMode(!manualCustomerMode)
                  setCustomer("")
                }}
                className="text-[12px] font-bold text-[#2F56A6] underline cursor-pointer"
              >
                {manualCustomerMode ? "Pilih dari Daftar" : "Ketik Manual"}
              </button>
            </div>
            {manualCustomerMode ? (
              <input
                type="text"
                placeholder="Ketik nama customer..."
                value={customer}
                onChange={(e) => setCustomer(e.target.value)}
                className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
              />
            ) : (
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
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tanggal</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="h-[48px] px-4 rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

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
            type="button"
            onClick={() => {
              stopCameraStream()
              onClose()
            }}
            className="w-[45%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Kembali
          </button>
          <button
            type="button"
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
