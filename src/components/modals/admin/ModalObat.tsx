import { useState, useEffect } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Edit, Trash2 } from "lucide-react"

interface ModalObatProps {
  isOpen: boolean
  onClose: () => void
}

export function ModalObat({ isOpen, onClose }: ModalObatProps) {
  const [tanggal, setTanggal] = useState("")

  const [obatList, setObatList] = useState([
    { id: 1, jenis: "", banyak: "" }
  ])

  useEffect(() => {
    if (isOpen) {
      setTanggal("")
      setObatList([{ id: Date.now(), jenis: "", banyak: "" }])
    }
  }, [isOpen])

  const handleTambahObat = () => {
    setObatList([
      ...obatList,
      { id: Date.now(), jenis: "", banyak: "" }
    ])
  }

  const handleChangeObat = (id: number, field: 'jenis' | 'banyak', value: string) => {
    setObatList(obatList.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  const handleHapusObat = (id: number) => {
    if (obatList.length > 1) {
      setObatList(obatList.filter(item => item.id !== id))
    }
  }

  // 🔥 FUNGSI HIT API GOLANG UNTUK SIMPAN OBAT 🔥
  const handleSubmit = async () => {
    if (!tanggal) {
      alert("Tanggal tidak boleh kosong!");
      return;
    }

    // Ekstrak nama bulan dari input tanggal (misal: "15/02/2026" -> "Februari")
    const parts = tanggal.split("/");
    let namaBulan = "Januari"; // Default
    if (parts.length === 3) {
      const monthIndex = parseInt(parts[1], 10) - 1;
      const daftarBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
      if (monthIndex >= 0 && monthIndex <= 11) {
        namaBulan = daftarBulan[monthIndex];
      }
    }

    // Bersihkan data yang kosong sebelum dikirim
    const validItems = obatList
      .filter(item => item.jenis.trim() !== "" || item.banyak.trim() !== "")
      .map(item => ({
        name: item.jenis,
        qty: item.banyak
      }));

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
      const response = await fetch("http://localhost:8080/api/v1/obat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.ok) {
        alert("Data obat berhasil disimpan!");
        onClose();
      } else {
        alert("Gagal simpan data: " + (result.error || "Server error"));
      }
    } catch (error) {
      alert("Gagal terhubung ke backend Golang!");
      console.error(error);
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] w-[95vw] sm:max-w-[540px] max-h-[90vh] overflow-y-auto p-5 md:p-6 rounded-[24px] md:rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        <div className="flex justify-center -mt-2 mb-4 md:mb-6">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2 md:gap-2.5 px-5 md:px-6 py-2.5 md:py-3 rounded-xl shadow-md">
            <Edit size={18} className="md:w-5 md:h-5" strokeWidth={2.5} />
            <span className="font-bold text-[15px] md:text-[17px] tracking-wide">Data Obat</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[14px] md:text-[15px] ml-1">Tanggal</label>
            <input 
              type="text" 
              placeholder="cth: 15/02/2026"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="h-[44px] md:h-[48px] px-3 md:px-4 rounded-[12px] md:rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] text-[13px] md:text-[15px] font-medium outline-none focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-col gap-2 mt-1 md:mt-2">
            <div className="grid grid-cols-[1.5fr_1fr_auto] md:grid-cols-[1.5fr_1fr_auto] gap-2 md:gap-3 mb-1">
              <label className="text-[#1A1A1A] font-bold text-[13px] md:text-[15px] ml-1">Jenis</label>
              <label className="text-[#1A1A1A] font-bold text-[13px] md:text-[15px] ml-1">Banyak</label>
              <div className="w-[32px] md:w-[36px]"></div> 
            </div>
            
            {obatList.map((obat) => (
              <div key={obat.id} className="grid grid-cols-[1.5fr_1fr_auto] md:grid-cols-[1.5fr_1fr_auto] gap-2 md:gap-3 items-center animate-in fade-in slide-in-from-top-2 duration-300">
                <input 
                  value={obat.jenis}
                  onChange={(e) => handleChangeObat(obat.id, 'jenis', e.target.value)}
                  placeholder="PK"
                  className="h-[44px] md:h-[48px] w-full rounded-[12px] md:rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] text-[13px] md:text-[15px] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm px-3 md:px-4 transition-all"
                />
                <input 
                  value={obat.banyak}
                  onChange={(e) => handleChangeObat(obat.id, 'banyak', e.target.value)}
                  placeholder="5 kg"
                  className="h-[44px] md:h-[48px] w-full rounded-[12px] md:rounded-[14px] bg-white border border-gray-300 text-[#1A1A1A] text-[13px] md:text-[15px] font-medium focus-visible:ring-1 focus-visible:ring-[#2F56A6] focus-visible:border-[#2F56A6] shadow-sm px-3 md:px-4 transition-all"
                />
                
                {obatList.length > 1 ? (
                  <button 
                    onClick={() => handleHapusObat(obat.id)}
                    className="p-1.5 md:p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center justify-center w-[32px] md:w-[36px]"
                  >
                    <Trash2 size={18} className="md:w-5 md:h-5" />
                  </button>
                ) : (
                  <div className="w-[32px] md:w-[36px]" /> 
                )}
              </div>
            ))}

            <div className="flex justify-end mt-1.5 md:mt-2 pr-1">
              <span 
                onClick={handleTambahObat}
                className="text-[#0B56CB] font-bold text-[13px] md:text-[14px] underline decoration-[1.5px] underline-offset-4 cursor-pointer hover:opacity-80 transition-opacity"
              >
                Tambah Data
              </span>
            </div>
          </div>

        </div>

        <div className="flex justify-between items-center mt-8 pt-2">
          <button 
            onClick={onClose}
            className="w-[45%] h-[46px] md:h-[52px] bg-[#F16E36] hover:bg-[#d95c29] text-white rounded-full font-bold text-[14px] md:text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Kembali
          </button>
          <button 
            onClick={handleSubmit}
            className="w-[45%] h-[46px] md:h-[52px] bg-[#0A52C6] hover:bg-[#08419e] text-white rounded-full font-bold text-[14px] md:text-[15px] shadow-md transition-all active:scale-95 outline-none"
          >
            Tambah Data
          </button>
        </div>

      </DialogContent>
    </Dialog>
  )
}