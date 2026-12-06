import { Search, Download, Calendar, Receipt, FileText, Package, Plus } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { useParams, useNavigate } from "@tanstack/react-router"
import { useState, useEffect } from "react"
import { ModalTagihan } from "@/components/modals/admin/ModalTagihan" 
import { Toast } from "@/components/Toast"
import { apiFetch, downloadFile } from "@/lib/api"

const DAFTAR_BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

export default function TagihanRinci() {
  const navigate = useNavigate()
  const { customerId } = useParams({ strict: false })

  const [customerName, setCustomerName] = useState("")

  const [detailInvoice, setDetailInvoice] = useState<any[]>([])
  const [summary, setSummary] = useState({
    totalBulanIni: "0",
    totalBelumDibayar: "0",
    jumlahPO: "0"
  })

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null)
  
  // 🔥 REVISI: Ambil bulan saat ini secara dinamis dari sistem (laptop/HP user)
  const [selectedBulan, setSelectedBulan] = useState(() => {
    const currentMonthIndex = new Date().getMonth();
    return DAFTAR_BULAN[currentMonthIndex];
  }) 

  const fetchTagihanRinci = async () => {
    if (!customerId) return;
    try {
      const response = await apiFetch(`/tagihan/rinci/${customerId}?bulan=${encodeURIComponent(selectedBulan)}`);
      const result = await response.json();

      if (response.ok && result.data) {
        setCustomerName(result.data.customer_name || `ID: ${customerId}`)
        
        setDetailInvoice(result.data.details || []);
        setSummary({
          totalBulanIni: result.data.summary?.total_bulan_ini?.toLocaleString('id-ID') || "0",
          totalBelumDibayar: result.data.summary?.total_belum_dibayar?.toLocaleString('id-ID') || "0",
          jumlahPO: result.data.summary?.jumlah_po || "0"
        });
      }
    } catch (error) {
      console.error("Gagal mengambil detail tagihan:", error);
    }
  };

  useEffect(() => {
    fetchTagihanRinci();
  }, [customerId, selectedBulan]);

  const handleKembali = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (e.target.value === "kembali") {
      navigate({ to: "/admin/tagihan" })
    }
  }

  const handleExport = async () => {
    if (!customerId) return;
    try {
      await downloadFile(
        `/tagihan/export/rinci/${customerId}?bulan=${encodeURIComponent(selectedBulan)}`,
        `Nota_Tagihan_${customerName || customerId}_${selectedBulan}.xlsx`
      );
      setToast({ message: "Nota tagihan Excel berhasil diunduh!", type: "success" });
    } catch (err: any) {
      setToast({ message: err.message || "Gagal mengunduh nota tagihan.", type: "error" });
    }
  }

  const filteredDetailInvoice = detailInvoice.filter((row) => {
    const q = searchQuery.toLowerCase();
    if (!q) return true;
    return (
      (row.kode_po || "").toLowerCase().includes(q) ||
      (row.merk || "").toLowerCase().includes(q) ||
      (row.item || "").toLowerCase().includes(q) ||
      (row.trt || "").toLowerCase().includes(q) ||
      (row.tgl || "").toLowerCase().includes(q)
    );
  });

  let processedInvoice: any[] = [];
  let nomorUrut = 1;

  for (let i = 0; i < filteredDetailInvoice.length; i++) {
    const current = filteredDetailInvoice[i];
    const prev = i > 0 ? filteredDetailInvoice[i - 1] : null;
    const next = i < filteredDetailInvoice.length - 1 ? filteredDetailInvoice[i + 1] : null;

    let isFirst = false;
    if (!prev || current.tgl !== prev.tgl || current.merk !== prev.merk || current.kode_po !== prev.kode_po) {
      isFirst = true;
    }

    let isLast = false;
    if (!next || current.tgl !== next.tgl || current.merk !== next.merk || current.kode_po !== next.kode_po) {
      isLast = true;
    }

    processedInvoice.push({
      ...current,
      noDisplay: isFirst ? nomorUrut++ : "",
      tglDisplay: isFirst ? current.tgl : "",
    });

    if (isLast && (current.merk || current.kode_po)) {
      processedInvoice.push({ 
        isFooter: true, 
        merk: current.merk, 
        kode_po: current.kode_po 
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />
      <div className="flex-1 flex flex-col md:ml-[260px] w-full min-h-screen relative">
        <AdminHeader />

        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1400px] mx-auto flex-1 relative">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 md:mb-8">
            <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] tracking-tight">Tagihan Customer</h1>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#4285F4] hover:bg-[#3367D6] text-white px-5 py-2.5 rounded-[10px] font-bold text-[14px] flex items-center gap-2 shadow-sm active:scale-95 transition-all"
            >
              <Plus size={18} strokeWidth={2.5} /> Masukkan Data
            </button>
          </div>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white border-2 border-[#4285F4] rounded-[12px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-1.5 rounded-[8px]"><Receipt size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px]">Total Tagihan Bulan Ini</span>
                </div>
                <div className="flex justify-between items-end">
                  <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">Rp {summary.totalBulanIni}</h3>
                  <div className="flex flex-col items-end text-[10px] font-bold"><span className="text-[#059669]">+12 %</span><span className="text-gray-500">Last Month</span></div>
                </div>
              </div>

              <div className="bg-white border-2 border-[#4285F4] rounded-[12px] p-5 shadow-sm flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-[#4285F4] text-white p-1.5 rounded-[8px]"><FileText size={20} strokeWidth={2.5}/></div>
                  <span className="font-bold text-[#1A1A1A] text-[14px]">Total Tagihan Belum dibayar</span>
                </div>
                <div className="flex justify-between items-end">
                  <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">Rp {summary.totalBelumDibayar}</h3>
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
                    <h3 className="font-extrabold text-[22px] md:text-[24px] text-[#1A1A1A] tracking-tight">{summary.jumlahPO}</h3>
                    <span className="font-bold text-[14px] text-[#1A1A1A]">po</span>
                  </div>
                  <div className="flex flex-col items-end text-[10px] font-bold text-gray-500"><span>Bulan {selectedBulan}</span></div>
                </div>
              </div>
            </div>

            <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-6">
              <div className="flex items-center border-[2px] border-[#4285F4] rounded-[10px] overflow-hidden bg-white h-[44px] w-full lg:w-[300px]">
                <div className="bg-[#4285F4] h-full w-[44px] flex items-center justify-center text-white flex-shrink-0">
                  <Search size={20} strokeWidth={2.5}/>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari invoice, PO, merk..."
                  className="flex-1 h-full px-3 text-[14px] font-medium text-gray-700 outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-end gap-4 w-full lg:w-auto">
                <div className="flex flex-col gap-1.5 w-full sm:w-auto">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Customer</label>
                  <select 
                    onChange={handleKembali}
                    className="h-[44px] w-full sm:w-[160px] bg-white border border-gray-400 rounded-[8px] px-3 text-[14px] font-medium outline-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                  >
                    <option value="stay">{customerName || "Memuat data..."}</option>
                    <option value="kembali">🔙 Kembali ke Awal</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 w-full sm:w-auto relative">
                  <label className="font-extrabold text-[13px] text-[#1A1A1A] px-1">Bulan</label>
                  <div className="relative h-[44px]">
                    <select 
                      value={selectedBulan}
                      onChange={(e) => setSelectedBulan(e.target.value)}
                      className="h-full w-full sm:w-[180px] bg-white border border-gray-400 rounded-[8px] pl-3 pr-10 text-[14px] font-medium appearance-none outline-none cursor-pointer hover:border-[#4285F4] focus:ring-1 focus:ring-[#4285F4]"
                    >
                      {DAFTAR_BULAN.map(b => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none" />
                  </div>
                </div>
                <button 
                  onClick={handleExport}
                  className="h-[44px] bg-[#4285F4] hover:bg-[#3367D6] text-white px-6 rounded-[10px] font-bold text-[14px] flex items-center justify-center gap-2 w-full sm:w-auto mt-4 sm:mt-0 shadow-sm active:scale-95 transition-all"
                >
                  <Download size={18} strokeWidth={2.5} /> Export Tagihan
                </button>
              </div>
            </div>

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
                  {processedInvoice.map((row, i) => {
                    // RENDER BARIS PENUTUP (FOOTER GRUP)
                    if (row.isFooter) {
                      return (
                        <tr key={`footer-${i}`} className="bg-white">
                          <td className="border border-black p-2.5 text-[13px]"></td>
                          <td className="border border-black p-2.5 text-[14px] font-bold text-center text-[#1A1A1A]">{row.kode_po}</td>
                          <td className="border border-black p-2.5 text-[13px]"></td>
                          <td className="border border-black p-2.5 text-[14px] font-bold text-center text-[#1A1A1A]">{row.merk}</td>
                          <td colSpan={3} className="border border-black p-2.5 text-[13px]"></td>
                        </tr>
                      )
                    }

                    return (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.noDisplay}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.tglDisplay}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.qty}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">
                          {row.item} {row.no_celana ? `(No. ${row.no_celana})` : ""}
                        </td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">{row.trt}</td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">
                          {row.harga ? `Rp ${Number(row.harga).toLocaleString('id-ID')}` : '-'}
                        </td>
                        <td className="border border-black p-2.5 text-[13px] font-medium text-gray-800">
                          {row.total ? `Rp ${Number(row.total).toLocaleString('id-ID')}` : '-'}
                        </td>
                      </tr>
                    )
                  })}
                  {processedInvoice.length === 0 && (
                    <tr>
                      <td colSpan={7} className="border border-black py-8 text-center text-gray-500 font-medium">
                        Tidak ada data rincian tagihan untuk customer ini pada bulan {selectedBulan}.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      </div>

      <ModalTagihan 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        customerName={customerName || "Customer"} 
        customerId={customerId}
        onSuccess={() => {
          setIsModalOpen(false)
          fetchTagihanRinci()
        }}
        onShowToast={(message, type) => {
          setToast({ message, type })
        }}
      />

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
