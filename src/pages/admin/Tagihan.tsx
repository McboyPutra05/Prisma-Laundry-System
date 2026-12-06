import { Search, Download, Calendar } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { useNavigate } from "@tanstack/react-router"
import { useState, useEffect } from "react"
import { apiFetch, downloadFile } from "@/lib/api"
import { Toast } from "@/components/Toast"

export default function TagihanAdmin() {
  const navigate = useNavigate()
  
  const [rows, setRows] = useState<any[]>([])
  const [customers, setCustomers] = useState<any[]>([])
  const [selectedBulan, setSelectedBulan] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)

  useEffect(() => {
    const fetchTagihan = async () => {
      try {
        const response = await apiFetch("/tagihan");
        const result = await response.json();

        if (response.ok && result.data) {
          const formattedData = result.data.map((item: any, index: number) => ({
            no: index + 1,
            customer: item.customer_name || "-",
            jan: item.jan || 0, feb: item.feb || 0, mar: item.mar || 0,
            apr: item.apr || 0, may: item.may || 0, jun: item.jun || 0,
            jul: item.jul || 0, aug: item.aug || 0, sep: item.sep || 0,
            oct: item.oct || 0, nov: item.nov || 0, dec: item.dec || 0
          }));
          setRows(formattedData);
        }
      } catch (error) {
        console.error("Gagal mengambil data tagihan:", error);
      }
    };

    const fetchCustomers = async () => {
      try {
        const response = await apiFetch("/customers");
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

  const handleExportGeneral = async () => {
    try {
      const suffix = selectedBulan || "Semua_Bulan";
      await downloadFile(
        `/tagihan/export/general?bulan=${encodeURIComponent(selectedBulan)}`,
        `Rekap_Tagihan_General_${suffix}.xlsx`
      );
      setToast({ message: "File Excel rekap tagihan berhasil diunduh!", type: "success" });
    } catch (err: any) {
      setToast({ message: err.message || "Gagal mengunduh rekap tagihan.", type: "error" });
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        
        <AdminHeader />

        <div className="px-6 pt-24 md:pt-10 md:px-10 max-w-[1200px] mx-auto w-full pb-10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
            <h1 className="text-[28px] font-extrabold text-[#1A1A1A] tracking-tight">Tagihan Customer</h1>

            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <div className="flex items-center bg-white border border-gray-300 rounded-xl h-[44px] px-3 w-full sm:w-[260px] focus-within:ring-1 focus-within:ring-[#4285F4] focus-within:border-[#4285F4] transition-all shadow-sm">
                <Search size={18} className="text-gray-400" />
                <input type="text" placeholder="Cari customer..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1 px-2 text-[14px] font-medium text-gray-700 outline-none bg-transparent" />
              </div>

              <button onClick={handleExportGeneral} className="h-[44px] bg-[#4285F4] hover:bg-[#3367D6] text-white px-5 rounded-xl flex items-center justify-center gap-2 font-bold text-[14px] shadow-sm transition-all active:scale-95">
                <Download size={18} strokeWidth={2.5} /> Export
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
                    className="h-[44px] w-[140px] sm:w-[160px] bg-white border border-gray-300 rounded-[10px] px-3 text-[14px] font-medium text-[#1A1A1A] outline-none cursor-pointer hover:border-[#4285F4] transition-colors focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4] shadow-sm"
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
                      className="h-[44px] w-[140px] sm:w-[160px] bg-white border border-gray-300 rounded-[10px] pl-3 pr-10 text-[14px] font-medium text-[#1A1A1A] outline-none cursor-pointer hover:border-[#4285F4] transition-colors appearance-none focus:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4] shadow-sm"
                    >
                      <option value="">Semua Bulan</option>
                      {["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"].map(b => (
                        <option key={b} value={b}>{b}</option>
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
                  {rows.filter(row => {
                    const lowerQuery = searchQuery.toLowerCase();
                    if (!lowerQuery) return true;
                    return row.customer.toLowerCase().includes(lowerQuery);
                  }).length > 0 ? (
                    rows.filter(row => {
                      const lowerQuery = searchQuery.toLowerCase();
                      if (!lowerQuery) return true;
                      return row.customer.toLowerCase().includes(lowerQuery);
                    }).map((row, i) => (
                      <tr 
                        key={row.no} 
                        className="border-b border-gray-100 transition-colors duration-150 hover:bg-blue-50/30 bg-white"
                      >
                        <td className="px-5 py-4 text-center text-gray-700 font-medium">{i + 1}</td>
                        <td className="px-5 py-4 text-left font-bold text-[#1A1A1A]">{row.customer}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.jan).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.feb).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.mar).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.apr).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.may).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.jun).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.jul).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.aug).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.sep).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.oct).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.nov).toLocaleString("id-ID")}</td>
                        <td className="px-5 py-4 text-right font-medium text-gray-700">Rp {Number(row.dec).toLocaleString("id-ID")}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={14} className="px-5 py-10 text-center text-gray-500 font-medium">
                        {searchQuery ? `Tidak ada customer yang cocok dengan "${searchQuery}"` : "Belum ada data tagihan."}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}
