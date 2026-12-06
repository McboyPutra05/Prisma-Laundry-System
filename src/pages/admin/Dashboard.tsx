import { Users, Receipt, Wallet, ClipboardList, ChevronLeft, ChevronRight } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { useState, useEffect } from "react"
import { apiFetch } from "@/lib/api"

const getPaginationRange = (current: number, total: number) => {
  const range: (number | string)[] = [];
  if (total <= 5) {
    for (let i = 1; i <= total; i++) range.push(i);
  } else {
    if (current <= 3) {
      range.push(1, 2, 3, "...", total);
    } else if (current >= total - 2) {
      range.push(1, "...", total - 2, total - 1, total);
    } else {
      range.push(1, "...", current, "...", total);
    }
  }
  return range;
};

export default function AdminDashboard() {
  const [rows, setRows] = useState<any[]>([])
  const [currentPage, setCurrentPage] = useState(1)

  const [summary, setSummary] = useState({
    totalCustomer: 0,
    jumlahPO: 0,
    totalTagihan: 0,
    pengeluaran: 0,
    percentCustomer: "+0 %",
    percentPO: "+0 %",
    percentTagihan: "+0 %",
    percentPengeluaran: "+0 %"
  })

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [resBarang, resSummary] = await Promise.all([
          apiFetch("/status-barang"),
          apiFetch("/dashboard/summary"),
        ]);

        const jsonBarang = await resBarang.json();
        if (resBarang.ok && jsonBarang.data) {
          const formattedData = jsonBarang.data.map((item: any) => {
            let cucianText = item.jenis_cucian || "-";
            if (item.keterangan) {
              try {
                const parsed = JSON.parse(item.keterangan);
                if (parsed.length > 0) {
                  cucianText = parsed.map((k: any) => `${k.qty} ${k.type}`).join(", ");
                }
              } catch (e) {
                console.error("Gagal parse keterangan", e);
              }
            }

            let uiStatus = item.status === "Diproses" ? "Sedang diproses" : item.status;

            return {
              customer: item.customer_name || "-",
              barang: item.desc || item.jenis_barang || "-",
              qty: item.qty || "-",
              kode: item.code || "-",
              cucian: cucianText,
              status: uiStatus || "Belum diproses"
            };
          });
          setRows(formattedData);
        }

        const jsonSummary = await resSummary.json();
        if (resSummary.ok && jsonSummary.data) {
          const s = jsonSummary.data;
          setSummary({
            totalCustomer: s.total_customer || 0,
            jumlahPO: s.jumlah_po || 0,
            totalTagihan: s.total_tagihan || 0,
            pengeluaran: s.pengeluaran || 0,
            percentCustomer: s.percent_customer || "+0 %",
            percentPO: s.percent_po || "+0 %",
            percentTagihan: s.percent_tagihan || "+0 %",
            percentPengeluaran: s.percent_pengeluaran || "+0 %",
          });
        }
      } catch (error) {
        console.error("Gagal mengambil data dashboard admin:", error);
      }
    };
    fetchDashboardData();

    const intervalId = setInterval(() => {
      fetchDashboardData();
    }, 10000); 
    return () => clearInterval(intervalId);
  }, []);

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Selesai":
        return { bg: "bg-[#D1FAE5]", text: "text-[#059669]", dot: "bg-[#10B981]" }
      case "Sedang diproses":
        return { bg: "bg-[#FEF3C7]", text: "text-[#D97706]", dot: "bg-[#F59E0B]" }
      default:
        return { bg: "bg-[#EAEAEA]", text: "text-[#666666]", dot: "bg-[#777777]" }
    }
  }
  
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(angka);
  }

  const itemsPerPage = 20;
  const totalPages = Math.ceil(rows.length / itemsPerPage) || 1;
  const paginatedRows = rows.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <AdminHeader />
        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1200px] mx-auto flex-1 relative">
          
          <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] mb-8 tracking-tight">
            Admin Dashboard
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <DashboardCard
              title="Total Customer"
              icon={<Users size={20} />}
              value={summary.totalCustomer.toString()}
              unit="Customer"
              percent={summary.percentCustomer}
              color="bg-[#1A73E8]"
            />
            <DashboardCard
              title="Jumlah PO"
              icon={<ClipboardList size={20} />}
              value={summary.jumlahPO.toString()}
              unit="po diproses"
              percent={summary.percentPO}
              color="bg-[#2E8B57]"
            />
            <DashboardCard
              title="Total Tagihan"
              icon={<Receipt size={20} />}
              value={formatRupiah(summary.totalTagihan)}
              unit=""
              percent={summary.percentTagihan}
              color="bg-[#9C7539]"
            />
            <DashboardCard
              title="Pengeluaran"
              icon={<Wallet size={20} />}
              value={formatRupiah(summary.pengeluaran)}
              unit=""
              percent={summary.percentPengeluaran}
              color="bg-[#B22222]"
            />
          </div>

          <div className="bg-white rounded-[16px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-[#2F56A6] text-white">
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap">Customer</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Barang</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Banyak PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Kode/PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Cucian</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedRows.length > 0 ? (
                    paginatedRows.map((row, i) => {
                      const statusStyle = getStatusStyle(row.status)
                      return (
                        <tr key={i} className="border-b border-gray-50 hover:bg-[#F8FAFC] transition-colors">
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
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-gray-500 text-[14px]">
                        Belum ada data barang masuk.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-end items-center gap-1.5 mt-6">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-9 h-9 flex items-center justify-center rounded-[10px] bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} strokeWidth={2.5} />
              </button>
              {getPaginationRange(currentPage, totalPages).map((pageNum, idx) => (
                <Page 
                  key={idx} 
                  number={pageNum} 
                  active={pageNum === currentPage} 
                  onClick={() => typeof pageNum === 'number' && setCurrentPage(pageNum)}
                />
              ))}
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-9 h-9 flex items-center justify-center rounded-[10px] bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} strokeWidth={2.5} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

function DashboardCard({
  title,
  icon,
  value,
  unit,
  percent,
  color
}: {
  title: string,
  icon: any,
  value: string,
  unit: string,
  percent: string,
  color: string
}) {
  return (
    <div className={`${color} rounded-[16px] p-5 text-white shadow-md flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300`}>
      <div className="flex items-center gap-2 mb-6">
        <div className="opacity-90">{icon}</div>
        <span className="font-bold text-[15px] tracking-wide">{title}</span>
      </div>

      <div className="border-t border-white/20 pt-4 flex justify-between items-end">
        <div className="flex items-baseline gap-1.5">
          <h3 className="text-[24px] xl:text-[28px] font-extrabold leading-none tracking-tight">{value}</h3>
          {unit && <span className="text-[12px] font-medium opacity-90">{unit}</span>}
        </div>
        
        <div className="flex flex-col items-end text-[11px] opacity-90 font-medium">
          <span className="font-bold">{percent}</span>
          <span>Last Month</span>
        </div>
      </div>
      
    </div>
  )
}

function Page({ number, active, onClick }: { number: any, active?: boolean, onClick?: () => void }) {
  if (number === "...") {
    return (
      <div className="w-9 h-9 flex items-center justify-center font-bold text-gray-400 text-[14px]">
        {number}
      </div>
    )
  }

  return (
    <button 
      onClick={onClick}
      className={`w-9 h-9 flex items-center justify-center rounded-[10px] font-bold text-[13px] transition-colors ${
        active 
        ? "bg-[#2F56A6] text-white shadow-sm" 
        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
      }`}
    >
      {number}
    </button>
  )
}
