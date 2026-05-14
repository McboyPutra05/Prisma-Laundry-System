import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Search, Bell, Settings, Clock, User, ChevronRight } from "lucide-react"
import { CustomerNav } from "@/components/CustomerNav"
import { useState, useEffect } from "react"

export default function HomeCustomer() {
  const [items, setItems] = useState<any[]>([]);
  const [namaCustomer, setNamaCustomer] = useState<string>("Loading..."); 

  useEffect(() => {
    // Ambil nama dari localStorage saat komponen dimuat
    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setNamaCustomer(savedName);
    } else {
      setNamaCustomer("Customer"); 
    }

    const fetchBarangMasuk = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/v1/status-barang");
        const result = await response.json();

        if (response.ok && result.data) {
          const formattedData = result.data.map((item: any) => {
            const dateObj = new Date(item.created_at);
            const formattedDate = dateObj.toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'short',
              year: 'numeric'
            });

            // 🔥 PARSING KETERANGAN DARI JSON STRING DATABASE 🔥
            let parsedKeterangan = [];
            if (item.keterangan) {
              try {
                parsedKeterangan = JSON.parse(item.keterangan);
              } catch (e) {
                console.error("Gagal parsing keterangan JSON", e);
              }
            }

            // Perbaikan tampilan nama status
            let uiStatus = item.status === "Diproses" ? "Sedang diproses" : item.status;

            return {
              name: item.jenis_barang || item.desc || "Cucian",
              qty: item.qty,
              date: formattedDate,
              customer: item.customer_name,
              code: item.code,
              status: uiStatus || "Belum diproses",
              keteranganList: parsedKeterangan // Data keterangan disisipkan ke sini
            };
          });
          
          setItems(formattedData);
        }
      } catch (error) {
        console.error("Gagal mengambil data barang:", error);
      }
    };

    fetchBarangMasuk();
  }, []);

  const bgBlue = "#2F56A6"

  // 🔥 Fungsi untuk warna badge status dinamis 🔥
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Belum diproses": return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
      case "Sedang diproses": return { bg: "bg-[#FEF3C7]", dot: "bg-[#F59E0B]", text: "text-[#D97706]" } 
      case "Selesai": return { bg: "bg-[#D1FAE5]", dot: "bg-[#10B981]", text: "text-[#059669]" }
      default: return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" }
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">

      <CustomerNav />
      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        <div 
          className="sticky top-0 z-40 w-full px-6 py-4 flex justify-between items-center shadow-sm" 
          style={{ backgroundColor: bgBlue }}
        >

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-[1.5px] border-white flex items-center justify-center text-white">
              <User size={20} />
            </div>
            <div className="text-white">
              <p className="font-bold text-[15px] leading-tight tracking-wide">{namaCustomer}</p>
              <p className="text-[12px] opacity-80 mt-0.5">Selamat Datang</p>
            </div>
          </div>

          <div className="flex gap-4 text-white items-center">
            <div className="relative cursor-pointer hover:opacity-80 transition-opacity">
              <Bell size={22} strokeWidth={1.5} />
              <span className="absolute top-0 right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-[1.5px] border-[#2F56A6]"></span>
            </div>
            <Settings size={22} strokeWidth={1.5} className="cursor-pointer hover:opacity-80 transition-opacity" />
          </div>
        </div>

        <div className="w-full pt-4 pb-[64px]" style={{ backgroundColor: bgBlue }}></div>
        <div className="px-6 -mt-10 relative z-10 w-full max-w-4xl mx-auto">
          <Card className="rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 border-none bg-white">
            <p className="font-bold text-[#1A1A1A] mb-3 text-[15px]">Cari Barang</p>
            <div className="relative">
              <Input
                placeholder="Masukkan PO/kode/tgl masuk barang"
                className="h-[46px] rounded-full pl-4 pr-14 border-[#A3B8E0] focus-visible:ring-0 focus-visible:border-[#2F56A6] text-[13px] placeholder:text-gray-400 shadow-none bg-white"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#C2D4F8] p-2 rounded-full cursor-pointer hover:bg-[#A8C1F5] transition-colors">
                <Search size={16} className="text-[#2F56A6]" strokeWidth={2.5} />
              </div>
            </div>
          </Card>
        </div>

        <div className="px-6 mt-8 flex-1 w-full max-w-4xl mx-auto pb-28 md:pb-10">
          
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-[20px] font-bold text-[#1A1A1A]">
              Barang Masuk
            </h2>
            <div className="flex items-center gap-1 text-[#F59E0B] text-[13px] font-bold cursor-pointer hover:opacity-80 transition-opacity">
              Lihat Lengkap <ChevronRight size={16} strokeWidth={3} />
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {items.map((item, index) => {
              const statusStyle = getStatusStyle(item.status);
              const validKeterangan = item.keteranganList?.filter((k: any) => k.qty || k.type) || [];

              return (
                <div 
                  key={index} 
                  className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-50 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-[55%] h-[85px] bg-gradient-to-r from-[#E6EEFD] to-transparent rounded-br-[60px] z-0" />

                  <div className="relative z-10">
                    <div className="flex justify-between items-start">
                      
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 text-4xl drop-shadow-sm flex-shrink-0">
                          📦
                        </div>
                        <div className="flex flex-col mt-1">
                          <span className="text-[#1A1A1A] font-bold text-[16px] leading-tight mb-1">{item.name}</span>
                          <span className="text-[#1A1A1A] font-bold text-[13px]">{item.qty}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2 mt-1">
                        <div className="flex items-center gap-1.5 text-[#1A1A1A] font-bold text-[12px]">
                          <Clock size={13} strokeWidth={2.5} />
                          {item.date}
                        </div>
                        {/* Status sudah dibuat dinamis */}
                        <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${statusStyle.bg}`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                          <span className={`font-semibold text-[11px] ${statusStyle.text}`}>{item.status}</span>
                        </div>
                      </div>

                    </div>

                    <div className="grid grid-cols-3 mt-6 gap-2">
                      
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[#1A1A1A] font-bold text-[14px]">Customer</span>
                        <div className="flex items-center gap-1.5 text-[#2F56A6]">
                          <User size={15} strokeWidth={2.5} className="flex-shrink-0" />
                          <span className="text-[13px] font-medium truncate">{item.customer}</span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 pl-2">
                        <span className="text-[#1A1A1A] font-bold text-[14px]">Kode/PO</span>
                        <span className="text-[#2F56A6] text-[13px] font-medium pl-0.5">{item.code}</span>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <span className="text-[#1A1A1A] font-bold text-[14px]">Keterangan</span>
                        
                        {/* 🔥 MAPPING KETERANGAN DITAMPILKAN DI SINI 🔥 */}
                        <div className="flex flex-col gap-0.5 pl-0.5">
                          {validKeterangan.length > 0 ? (
                            validKeterangan.map((ket: any, i: number) => (
                              <span key={i} className="text-[#2F56A6] text-[13px] font-bold">
                                {ket.qty} {ket.type}
                              </span>
                            ))
                          ) : (
                            <span className="text-[#2F56A6] text-[13px] font-bold">-</span>
                          )}
                        </div>

                      </div>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  )
}