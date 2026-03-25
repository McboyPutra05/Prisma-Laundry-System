import { Search, Download, Calendar, User, ChevronDown, Receipt, FileText, Package } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { useParams, useNavigate } from "@tanstack/react-router"

export default function TagihanRinci() {
  const navigate = useNavigate()
  
  // Mengambil Parameter Customer dari URL (Misal: 'udin' atau 'dedi')
  const { customerId } = useParams({ strict: false })

  // ================= DATA DUMMY =================
  const detailInvoice = [
    { no: "1", tgl: "03/02/2026", qty: "240", item: "c panjang dws", trt: "bio scrb w", harga: "10.000", total: "2.400.000" },
    { no: "-", tgl: "J 319", qty: "335", item: "c panjang dws", trt: "bio scrb w sbk tbl", harga: "13.000", total: "4.355.000" },
    { no: "-", tgl: "-", qty: "331", item: "c panjang dws", trt: "bio scrb w sbk", harga: "11.500", total: "3.806.500" },
    { no: "-", tgl: "-", qty: "179", item: "c panjang dws", trt: "garment", harga: "3.000", total: "537.000" },
    { highlight: "DREAM STORY" },
    { no: "2", tgl: "03/02/2026", qty: "1200", item: "c panjang dws", trt: "bio scrb w rkl sbk tbl", harga: "14.500", total: "17.400.000" },
    { highlight: "LUXURIUS DENIM" },
    { no: "3", tgl: "04/02/2026", qty: "830", item: "c panjang dws", trt: "bio scrab w rkl", harga: "11.500", total: "9.545.000" },
    { no: "-", tgl: "J 320", qty: "370", item: "c panjang dws", trt: "bio scrab w rkl sbk tbl", harga: "14.500", total: "5.365.000" },
  ]

  // Fungsi untuk kembali ke tabel keseluruhan
  const handleKembali = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "kembali") {
      navigate({ to: "/admin/tagihan" })
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      
      {/* =========================================
          PANGGIL KOMPONEN NAVIGASI ADMIN
      ========================================= */}
      <AdminNav />

      {/* =========================================
          MAIN CONTENT AREA
      ========================================= */}
      <div className="flex-1 flex flex-col md:ml-[260px] w-full min-h-screen relative">
        
        {/* HEADER DESKTOP */}
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30 shadow-sm">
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

        {/* CONTAINER KONTEN HALAMAN */}
        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1400px] mx-auto flex-1">
          
          {/* JUDUL UTAMA */}
          <div className="mb-6 md:mb-8">
            <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] tracking-tight">Tagihan Customer</h1>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* 3 Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              
              <div className="bg-white border-2 border-[#4285F4] rounded-[12px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-1.5 rounded-[8px]"><Receipt size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px]">Total Tagihan Bulan Ini</span>
                </div>
                <div className="flex justify-between items-end">
                  <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">Rp 215.000.000</h3>
                  <div className="flex flex-col items-end text-[10px] font-bold"><span className="text-[#059669]">+12 %</span><span className="text-gray-500">Last Month</span></div>
                </div>
              </div>

              <div className="bg-white border-2 border-[#4285F4] rounded-[12px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-1.5 rounded-[8px]"><FileText size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px]">Total Tagihan Belum dibayar</span>
                </div>
                <div className="flex justify-between items-end">
                  <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">Rp 890.000.000</h3>
                  <div className="flex flex-col items-end text-[10px] font-bold text-gray-500"><span>Desember - saat ini</span></div>
                </div>
              </div>

              <div className="bg-white border-2 border-[#4285F4] rounded-[12px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-1.5 rounded-[8px]"><Package size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px]">Jumlah PO keluar</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="flex items-baseline gap-1">
                    <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">30</h3>
                    <span className="font-bold text-[14px] text-[#1A1A1A]">po</span>
                  </div>
                  <div className="flex flex-col items-end text-[10px] font-bold text-gray-500"><span>Bulan Februari</span></div>
                </div>
              </div>

            </div>

            {/* Search, Filters, Export */}
            <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-6">
              
              <div className="flex items-center border-[2px] border-[#4285F4] rounded-[10px] overflow-hidden bg-white h-[44px] w-full lg:w-[300px]">
                <div className="bg-[#4285F4] h-full w-[44px] flex items-center justify-center text-white flex-shrink-0">
                  <Search size={20} strokeWidth={2.5}/>
                </div>
                <input type="text" placeholder="Cari customer" className="flex-1 h-full px-3 text-[14px] font-medium text-gray-700 outline-none" />
              </div>

              <div className="flex flex-col sm:flex-row items-end gap-4 w-full lg:w-auto">
                <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Customer</label>
                  <select 
                    onChange={handleKembali}
                    className="h-[44px] w-full sm:w-[160px] bg-white border border-gray-400 rounded-[8px] px-3 text-[14px] font-medium outline-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                  >
                    <option value="stay">ID: {customerId || "Customer"}</option>
                    <option value="kembali">🔙 Kembali ke Awal</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 w-full sm:w-auto relative">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Bulan</label>
                  <div className="relative h-[44px]">
                    <select className="h-full w-full sm:w-[180px] bg-white border border-gray-400 rounded-[8px] pl-3 pr-10 text-[14px] font-medium appearance-none outline-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]">
                      <option>Februari 2026</option>
                    </select>
                    <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                  </div>
                </div>
                <button className="h-[44px] bg-[#4285F4] hover:bg-[#3367D6] text-white px-6 rounded-[10px] font-bold text-[14px] flex items-center justify-center gap-2 w-full sm:w-auto mt-4 sm:mt-0 shadow-sm active:scale-95 transition-all">
                  <Download size={18} strokeWidth={2.5} /> Export Tagihan
                </button>
              </div>

            </div>

            {/* Tabel Surat Jalan Invoice (UI ASLI TIDAK DIUBAH) */}
            <div className="bg-[#E2E8F0] p-4 md:p-6 rounded-[20px] shadow-inner overflow-x-auto [&::-webkit-scrollbar]:h-[8px] [&::-webkit-scrollbar-thumb]:bg-gray-400 hover:[&::-webkit-scrollbar-thumb]:bg-gray-500 [&::-webkit-scrollbar-thumb]:rounded-full">
              <table className="w-full text-center border-collapse border border-black min-w-[800px] bg-white">
                <thead>
                  <tr>
                    <th colSpan={7} className="border border-black py-8 px-4">
                      <div className="flex flex-col items-center gap-1">
                        <h2 className="text-[24px] md:text-[26px] font-black tracking-[0.1em] text-[#1A1A1A]">PRISMA LAUNDRY</h2>
                        <p className="text-[12px] md:text-[13px] font-medium text-gray-800">jl. pahlawan nomor xx, sukabumi selatan, jakarta barat</p>
                        <p className="text-[12px] md:text-[13px] font-medium text-gray-800">No. Telp 0812198719823</p>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {detailInvoice.map((row, i) => {
                    if (row.highlight) {
                      return (
                        <tr key={i} className="bg-[#FDE2A6]">
                          <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">-</td>
                          <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">-</td>
                          <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">-</td>
                          <td colSpan={2} className="border border-black p-2.5 text-[13px] font-bold text-center tracking-widest text-gray-900">{row.highlight}</td>
                          <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">-</td>
                          <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">-</td>
                        </tr>
                      )
                    }
                    return (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.no}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.tgl}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.qty}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.item}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.trt}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.harga}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.total}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}