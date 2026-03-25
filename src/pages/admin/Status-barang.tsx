import { Search, Plus, User, ChevronDown } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"

export default function StatusBarangAdmin() {
  const rows = [
    {
      no: 1,
      customer: "Bp.Udin /RT",
      barang: "celana panjang dws",
      qty: "100 Lsn",
      kode: "J.390",
      cucian: "bio spry bagi 4",
      status: "Belum diproses"
    },
    {
      no: 2,
      customer: "Balcano",
      barang: "celana panjang dws",
      qty: "40 Lsn",
      kode: "po 25",
      cucian: "bio spry rkl",
      status: "Belum diproses"
    },
    {
      no: 3,
      customer: "Calbin /Tajudin",
      barang: "celana pendek dws",
      qty: "673 Pcs",
      kode: "po 77",
      cucian: "celana pendek dws",
      status: "Belum diproses"
    },
    {
      no: 4,
      customer: "Tk.Baru",
      barang: "celana panjang katun dws",
      qty: "45 Lsn 5 Pcs",
      kode: "-",
      cucian: "celana panjang katun dws",
      status: "Sedang diproses"
    },
    {
      no: 5,
      customer: "Jcc /FF",
      barang: "celana panjang katun dws",
      qty: "900 Psc",
      kode: "po 298",
      cucian: "celana panjang katun dws",
      status: "Selesai"
    }
  ]

  // Helper untuk warna Badge Status yang konsisten
  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Selesai":
        return { bg: "bg-[#D1FAE5]", text: "text-[#059669]", dot: "bg-[#10B981]" }
      case "Sedang diproses":
        return { bg: "bg-[#FEF3C7]", text: "text-[#D97706]", dot: "bg-[#F59E0B]" }
      default: // Belum diproses
        return { bg: "bg-[#EAEAEA]", text: "text-[#666666]", dot: "bg-[#777777]" }
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      
      {/* PANGGIL KOMPONEN NAVIGASI ADMIN */}
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        
        {/* =========================================
            TOPBAR / HEADER
        ========================================= */}
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors">
            <div className="flex flex-col text-right">
              <p className="font-extrabold text-[15px] text-[#1A1A1A] leading-tight">Admin PL</p>
              <p className="text-[12px] font-medium text-gray-500 mt-0.5 tracking-wide">fahmiprismaputradani@gmail.com</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
                <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
              </div>
              <ChevronDown size={16} className="text-gray-400" strokeWidth={3} />
            </div>
          </div>
        </header>


        {/* =========================================
            MAIN CONTENT
        ========================================= */}
        <div className="px-6 pt-24 md:pt-8 md:px-8 max-w-7xl mx-auto w-full pb-10">
          
          <h1 className="text-[26px] md:text-[32px] font-extrabold text-[#1A1A1A] mb-8 tracking-tight">
            Status Barang
          </h1>

          {/* =========================================
              ACTION BAR (SEARCH & ADD BUTTON)
          ========================================= */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            
            {/* Search Bar */}
            <div className="relative w-full md:w-[320px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} strokeWidth={2.5}/>
              <input
                type="text"
                placeholder="Cari Customer, PO, atau Kode..."
                className="w-full h-[46px] pl-10 pr-4 rounded-[12px] bg-white border border-gray-200 text-[#1A1A1A] text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400 shadow-sm"
              />
            </div>

            {/* Add Button */}
            <button className="h-[46px] bg-[#2F56A6] hover:bg-[#203c75] text-white px-5 rounded-[12px] font-bold text-[14px] flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 whitespace-nowrap">
              <Plus size={18} strokeWidth={2.5} />
              Tambah Barang
            </button>
            
          </div>

          {/* =========================================
              FILTER BAR
          ========================================= */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <select className="h-[42px] bg-white border border-gray-200 rounded-[10px] px-4 text-[13px] font-bold text-[#1A1A1A] outline-none cursor-pointer hover:border-blue-400 transition-colors shadow-sm focus:ring-2 focus:ring-[#2F56A6]">
              <option value="">Semua Jenis</option>
              <option value="celana">Celana</option>
              <option value="baju">Baju</option>
            </select>
            <select className="h-[42px] bg-white border border-gray-200 rounded-[10px] px-4 text-[13px] font-bold text-[#1A1A1A] outline-none cursor-pointer hover:border-blue-400 transition-colors shadow-sm focus:ring-2 focus:ring-[#2F56A6]">
              <option value="">Semua Customer</option>
              <option value="bp-udin">Bp.Udin /RT</option>
              <option value="balcano">Balcano</option>
            </select>
            <select className="h-[42px] bg-white border border-gray-200 rounded-[10px] px-4 text-[13px] font-bold text-[#1A1A1A] outline-none cursor-pointer hover:border-blue-400 transition-colors shadow-sm focus:ring-2 focus:ring-[#2F56A6]">
              <option value="">Status Barang</option>
              <option value="belum">Belum diproses</option>
              <option value="sedang">Sedang diproses</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>

          {/* =========================================
              TABLE
          ========================================= */}
          <div className="bg-white rounded-[16px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-[#2F56A6] text-white">
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap w-[60px] text-center">No</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Customer</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Barang</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Banyak PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Kode/PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Cucian</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => {
                    const statusStyle = getStatusStyle(row.status)
                    return (
                      <tr key={i} className="border-b border-gray-50 hover:bg-[#F8FAFC] transition-colors">
                        <td className="p-4 text-[14px] font-bold text-[#1A1A1A] text-center border-r border-gray-100">{row.no}</td>
                        <td className="p-4 text-[14px] font-bold text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.customer}</td>
                        <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.barang}</td>
                        <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.qty}</td>
                        <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.kode}</td>
                        <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.cucian}</td>
                        <td className="p-4 whitespace-nowrap text-center">
                          <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${statusStyle.bg}`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`} />
                            <span className={`font-bold text-[11px] ${statusStyle.text}`}>{row.status}</span>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* =========================================
              PAGINATION
          ========================================= */}
          <div className="flex justify-end gap-1.5 mt-6">
            <Page number={1} active />
            <Page number={2} />
            <Page number={3} />
            <Page number="..." />
            <Page number={10} />
          </div>

        </div>
      </div>
    </div>
  )
}

// =========================================
// KOMPONEN PAGINATION
// =========================================
function Page({ number, active }: { number: any, active?: boolean }) {
  if (number === "...") {
    return (
      <div className="w-9 h-9 flex items-center justify-center font-bold text-gray-400 text-[14px]">
        {number}
      </div>
    )
  }

  return (
    <button className={`w-9 h-9 flex items-center justify-center rounded-[10px] font-bold text-[13px] transition-colors ${
      active 
      ? "bg-[#2F56A6] text-white shadow-sm" 
      : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
    }`}>
      {number}
    </button>
  )
}