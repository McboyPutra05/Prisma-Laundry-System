import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Trash2 } from "lucide-react"

interface ModalInputObatProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalInputObat({ isOpen, onClose }: ModalInputObatProps) {
  const [tanggal, setTanggal] = useState("")
  const [obatList, setObatList] = useState([
    { id: 1, name: "", qty: "" }
  ])
  
  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setObatList([{ id: Date.now(), name: "", qty: "" }])
    }
  }, [isOpen])

  const handleTambahObat = () => {
    setObatList([
      ...obatList,
      { id: Date.now(), name: "", qty: "" }
    ])
  }

  const handleChangeObat = (id: number, field: 'name' | 'qty', value: string) => {
    setObatList(obatList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const handleHapusObat = (id: number) => {
    if (obatList.length > 1) {
      setObatList(obatList.filter(item => item.id !== id))
    }
  }

  const handleClose = () => {
    onClose()
  }

  const handleSubmit = async () => {
    if (!tanggal) {
      alert("Tanggal tidak boleh kosong!");
      return;
    }

    const parts = tanggal.split("-");
    let namaBulan = "Januari";
    if (parts.length === 3) {
      const monthIndex = parseInt(parts[1], 10) - 1;
      const daftarBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      namaBulan = daftarBulan[monthIndex] || "Januari";
    }

    const validItems = obatList
      .filter(item => item.name.trim() !== "" || item.qty.trim() !== "")
      .map(item => ({ name: item.name, qty: item.qty }));

    if (validItems.length === 0) {
      alert("Minimal isi 1 jenis obat!");
      return;
    }

    const payload = {
      bulan: namaBulan,
      tanggal: tanggal,
      items: validItems
    };

    try {
      const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/obat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Data obat berhasil disimpan!");
        handleClose();
      } else {
        alert("Gagal simpan data: " + (result.error || "Server error"));
      }
    } catch (error) {
      alert("Gagal terhubung ke backend Golang!");
      console.error(error);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[440px] max-h-[90vh] overflow-y-auto overflow-x-hidden p-6 md:p-8 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        <div className="flex justify-center -mt-2 mb-6">
          <div className="bg-[#2F56A6] text-white px-8 py-2.5 rounded-[14px] shadow-sm">
            <span className="font-bold text-[16px] tracking-wide">Obat/Kimia</span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Tanggal</label>
            <input 
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full min-w-0 h-[48px] rounded-[14px] bg-[#E3EAFA] border border-[#2F56A6]/40 text-[#1A1A1A] font-medium px-4 focus:outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all cursor-pointer uppercase appearance-none"
            />
          </div>

          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-[#1A1A1A] font-bold text-[14px] ml-1">Keterangan & Qty</label>
            
            <div className="flex flex-col gap-3 mt-1 w-full">
              {obatList.map((obat) => (
                <div key={obat.id} className="grid grid-cols-[1fr_80px_auto] gap-2 items-center animate-in fade-in slide-in-from-top-2 duration-300 w-full">
                  
                  <input 
                    type="text"
                    value={obat.name}
                    onChange={(e) => handleChangeObat(obat.id, 'name', e.target.value)}
                    placeholder="Softener flake"
                    className="w-full min-w-0 h-[48px] rounded-[14px] bg-[#E3EAFA] border border-[#2F56A6]/40 text-[#1A1A1A] font-medium px-4 focus:outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400"
                  />
                  
                  <input 
                    type="text"
                    value={obat.qty}
                    onChange={(e) => handleChangeObat(obat.id, 'qty', e.target.value)}
                    placeholder="50 kg"
                    className="w-full min-w-0 h-[48px] rounded-[14px] bg-[#E3EAFA] border border-[#2F56A6]/40 text-[#1A1A1A] font-medium px-3 focus:outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400 text-center"
                  />

                  {obatList.length > 1 ? (
                    <button 
                      onClick={() => handleHapusObat(obat.id)}
                      className="w-10 h-10 flex items-center justify-center text-red-500 hover:bg-red-100 rounded-[10px] transition-colors ml-1"
                      title="Hapus baris"
                    >
                      <Trash2 size={20} strokeWidth={2.5} />
                    </button>
                  ) : (
                    <div className="w-10 ml-1" />
                  )}
                  
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end pr-1 mt-1">
            <span 
              onClick={handleTambahObat}
              className="text-[#0B56CB] font-bold text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
            >
              Tambah Obat
            </span>
          </div>

        </div>

        <div className="flex justify-between items-center mt-8 pt-2">
          <button 
            onClick={handleClose}
            className="w-[46%] h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Kembali
          </button>
          <button 
            onClick={handleSubmit}
            className="w-[46%] h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-[16px] font-bold text-[15px] shadow-sm transition-all active:scale-95"
          >
            Selesai
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}
