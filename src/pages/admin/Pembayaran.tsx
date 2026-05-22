import { useState, useEffect } from "react"
import { Search, Plus, User, ChevronDown, Wallet, CreditCard, Calendar, CheckCircle2 } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { ModalPembayaran } from "@/components/modals/admin/ModalPembayaran"

export default function PembayaranAdmin() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  const [selectedBulan, setSelectedBulan] = useState("") 
  const [searchName, setSearchName] = useState("")
  
  const [pembayaranList, setPembayaranList] = useState<any[]>([])
  const [summary, setSummary] = useState({ total_diterima: 0, total_transaksi: 0 })

  const fetchPembayaran = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/v1/pembayaran?bulan=${selectedBulan}`)
      const result = await response.json()
      
      if (response.ok) {
        setPembayaranList(result.data || [])
        setSummary(result.summary || { total_diterima: 0, total_transaksi: 0 })
      }
    } catch (error) {
      console.error("Gagal mengambil data pembayaran:", error)
    }
  }

  useEffect(() => {
    fetchPembayaran()
  }, [selectedBulan])

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID").format(angka)
  }

  const filteredList = pembayaranList.filter(p => 
    p.customer.toLowerCase().includes(searchName.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors">
            <div className="flex flex-col text-right">
              <p className="font-extrabold text-[15px] text-[#1A1A1A]">Admin PL</p>
              <p className="text-[12px] font-medium text-gray-500 mt-0.5">fahmiprismaputradani@gmail.com</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
                <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
              </div>
              <ChevronDown size={16} className="text-gray-400" strokeWidth={3} />
            </div>
          </div>
        </header>

        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1200px] mx-auto flex-1 relative">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] tracking-tight">
              Pembayaran Customer
            </h1>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto bg-[#4285F4] hover:bg-[#3367D6] text-white px-5 py-3 sm:py-2.5 rounded-[12px] font-bold text-[14px] flex items-center justify-center gap-2 shadow-sm active:scale-95 transition-all"
            >
              <Plus size={18} strokeWidth={2.5} /> Input Pembayaran
            </button>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white border-2 border-[#4285F4] rounded-[16px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-2 rounded-[10px]"><Wallet size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px] md:text-[15px]">Total Diterima</span>
                </div>
                <h3 className="font-extrabold text-[24px] md:text-[28px] text-[#1A1A1A] tracking-tight mt-2">
                  Rp {formatRupiah(summary.total_diterima)}
                </h3>
              </div>

              <div className="bg-white border-2 border-[#4285F4] rounded-[16px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-2 rounded-[10px]"><CreditCard size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px] md:text-[15px]">Jumlah Transaksi</span>
                </div>
                <h3 className="font-extrabold text-[24px] md:text-[28px] text-[#1A1A1A] tracking-tight mt-2">
                  {summary.total_transaksi} <span className="text-[14px] font-semibold text-gray-500">Transaksi</span>
                </h3>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-6">
              <div className="flex items-center border-[2px] border-[#4285F4] rounded-[12px] overflow-hidden bg-white h-[48px] w-full lg:w-[320px]">
                <div className="bg-[#4285F4] h-full w-[48px] flex items-center justify-center text-white flex-shrink-0">
                  <Search size={20} strokeWidth={2.5}/>
                </div>
                <input 
                  type="text" 
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  placeholder="Cari nama customer..." 
                  className="flex-1 h-full px-3 text-[14px] font-medium text-gray-700 outline-none" 
                />
              </div>

              <div className="flex flex-col sm:flex-row items-end gap-3 w-full lg:w-auto">
                <div className="flex flex-col gap-1.5 w-full sm:w-auto relative">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Filter Bulan</label>
                  <div className="relative h-[48px]">
                    <select 
                      value={selectedBulan}
                      onChange={(e) => setSelectedBulan(e.target.value)}
                      className="h-full w-full sm:w-[180px] bg-white border border-gray-300 rounded-[10px] pl-3 pr-10 text-[14px] font-medium appearance-none outline-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                    >
                      {["Semua", "Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].map(b => (
                        <option key={b} value={b === "Semua" ? "" : b}>{b}</option>
                      ))}
                    </select>
                    <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[20px] shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto [&::-webkit-scrollbar]:h-[8px] [&::-webkit-scrollbar-thumb]:bg-gray-300">
                <table className="w-full text-sm min-w-[800px]">
                  <thead>
                    <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                      <th className="px-5 py-4 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">No</th>
                      <th className="px-5 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Tanggal</th>
                      <th className="px-5 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Customer</th>
                      <th className="px-5 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Keterangan</th>
                      <th className="px-5 py-4 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Metode</th>
                      <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Nominal</th>
                      <th className="px-5 py-4 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredList.map((row, i) => (
                      <tr key={row.id} className="border-b border-gray-100 transition-colors hover:bg-blue-50/30 bg-white">
                        <td className="px-5 py-4 text-center text-gray-700 font-medium">{i + 1}</td>
                        <td className="px-5 py-4 text-left font-medium text-gray-700">{row.tgl}</td>
                        <td className="px-5 py-4 text-left font-bold text-[#1A1A1A]">{row.customer}</td>
                        <td className="px-5 py-4 text-left font-medium text-gray-600">{row.keterangan}</td>
                        <td className="px-5 py-4 text-center">
                          <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${row.metode === 'Transfer' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                            {row.metode}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right font-bold text-[#1A1A1A]">Rp {formatRupiah(row.nominal)}</td>
                        <td className="px-5 py-4 flex justify-center">
                          <div className="flex items-center gap-1.5 text-[#059669] bg-[#E3F2D9] px-3 py-1.5 rounded-full">
                            <CheckCircle2 size={14} strokeWidth={3} />
                            <span className="font-bold text-[11px] uppercase tracking-wide">{row.status}</span>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredList.length === 0 && (
                      <tr>
                        <td colSpan={7} className="px-5 py-10 text-center text-gray-500 font-medium">Tidak ada data pembayaran pada bulan ini.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>

      <ModalPembayaran 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => {
          setIsModalOpen(false)
          fetchPembayaran()
        }}
      />
    </div>
  )
}