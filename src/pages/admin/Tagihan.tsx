import { User, ChevronDown, Search, Download, Calendar } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { useNavigate } from "@tanstack/react-router"
import { useState, useEffect } from "react"

export default function TagihanAdmin() {
  const navigate = useNavigate()
  
  const [rows, setRows] = useState<any[]>([])
  const [customers, setCustomers] = useState<any[]>([])
  const [selectedBulan, setSelectedBulan] = useState("")

  useEffect(() => {
    const fetchTagihan = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/v1/tagihan", {
          headers: { "Content-Type": "application/json" }
        });
        const result = await response.json();

        if (response.ok && result.data) {
          const formattedData = result.data.map((item: any, index: number) => ({
            no: index + 1,
            customer: item.customer_name || "-",
            jan: item.jan || "0", feb: item.feb || "0", mar: item.mar || "0",
            apr: item.apr || "0", may: item.may || "0", jun: item.jun || "0",
            jul: item.jul || "0", aug: item.aug || "0", sep: item.sep || "0",
            oct: item.oct || "0", nov: item.nov || "0", dec: item.dec || "0"
          }));
          setRows(formattedData);
        }
      } catch (error) {
        console.error("Gagal mengambil data tagihan:", error);
      }
    };

    // 🔥 FETCH CUSTOMERS UNTUK DROPDOWN
    const fetchCustomers = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/v1/customers");
        const result = await response.json();
        if (response.ok && result.data) setCustomers(result.data);
      } catch (error) {
        console.error("Gagal mengambil data customer:", error);
      }
    }

    fetchTagihan();
    fetchCustomers();
  }, []);

  const handleCustomerSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value
    if (selected) {
      navigate({ to: `/admin/tagihan/${selected}` })
    }
  }

  const handleExportGeneral = () => {
    window.open(`http://localhost:8080/api/v1/tagihan/export/general?bulan=${selectedBulan}`, "_blank");
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors">
            <div className="flex flex-col text-right">
              <p className="font-extrabold text-[15px] text-[#1A1A1A]">Admin PL</p>
              <p className="text-[12px] text-gray-500">fahmiprismaputradani@gmail.com</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center">
                <User size={22} />
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        <div className="px-6 pt-24 md:pt-10 md:px-10 max-w-[1200px] mx-auto w-full pb-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <h1 className="text-[28px] font-extrabold">Tagihan Customer</h1>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="flex items-center bg-white border border-gray-300 rounded-xl h-[44px] px-3 w-full sm:w-[260px]">
                <Search size={18} className="text-gray-400" />
                <input type="text" placeholder="Cari customer..." className="flex-1 px-2 text-sm outline-none bg-transparent" />
              </div>

              <button onClick={handleExportGeneral} className="h-[44px] bg-[#4285F4] text-white px-4 rounded-xl flex items-center gap-2">
                <Download size={16} /> Export
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex flex-row gap-4 w-full sm:w-auto justify-start md:justify-end">
                <div className="flex flex-col gap-1.5">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Customer</label>
                  <select 
                    onChange={handleCustomerSelect}
                    defaultValue=""
                    className="h-[40px] w-[140px] sm:w-[160px] bg-white border border-gray-400 rounded-[8px] px-3 text-[14px] font-medium text-[#1A1A1A] outline-none cursor-pointer hover:border-[#4285F4] transition-colors focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                  >
                    <option value="">Pilih Customer</option>
                    {customers.map((c: any) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Bulan</label>
                  <div className="relative">
                    <select 
                      value={selectedBulan}
                      onChange={(e) => setSelectedBulan(e.target.value)}
                      className="h-[40px] w-[140px] sm:w-[160px] bg-white border border-gray-400 rounded-[8px] pl-3 pr-10 text-[14px] font-medium text-[#1A1A1A] outline-none cursor-pointer hover:border-[#4285F4] transition-colors appearance-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                    >
                      <option value="">Semua Bulan</option>
                      {["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                  </div>
                </div>
              </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
                    <th className="px-5 py-4 text-center text-xs font-bold text-gray-600 uppercase tracking-wider">No</th>
                    <th className="px-5 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">Customer</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Jan</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Feb</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Mar</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Apr</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Mei</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Jun</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Jul</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Agu</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Sep</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Okt</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Nov</th>
                    <th className="px-5 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">Des</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.length > 0 ? (
                    rows.map((row, i) => (
                      <tr 
                        key={row.no} 
                        className={`border-b border-gray-100 transition-colors duration-150 hover:bg-blue-50/30 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}
                      >
                        <td className="px-5 py-3.5 text-center text-gray-700 font-medium">{row.no}</td>
                        <td className="px-5 py-3.5 text-left font-semibold text-gray-800">{row.customer}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.jan}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.feb}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.mar}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.apr}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.may}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.jun}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.jul}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.aug}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.sep}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.oct}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.nov}</td>
                        <td className="px-5 py-3.5 text-right font-mono text-gray-700">Rp {row.dec}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={14} className="px-5 py-8 text-center text-gray-500 font-medium">
                        Belum ada data tagihan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}