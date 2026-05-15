import { User, Users, Receipt, Wallet, ClipboardList, ChevronDown } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { useState, useEffect } from "react"

export default function AdminDashboard() {
  // 1. State untuk menampung data TABEL dari API
  const [rows, setRows] = useState<any[]>([])

  // 2. State untuk menampung data CARD SUMMARY
  const [summary, setSummary] = useState({
    totalCustomer: 0,
    jumlahPO: 0,
    totalTagihan: 0,
    pengeluaran: 0,
    // Data persentase perbandingan dengan bulan lalu (Statik sementara)
    percentCustomer: "+0 %",
    percentPO: "+0 %",
    percentTagihan: "+0 %",
    percentPengeluaran: "+0 %"
  })

  // 3. Mengambil data dari backend
  useEffect(() => {
    // 🔥 Fungsi disatukan agar bisa dipanggil berulang (Auto-Refresh) 🔥
    const fetchDashboardData = async () => {
      try {
        // --- A. Fetch Data Status Barang (Untuk Tabel & Summary PO) ---
        const resBarang = await fetch("http://localhost:8080/api/v1/status-barang", {
          headers: { "Content-Type": "application/json" }
        });
        const jsonBarang = await resBarang.json();

        if (resBarang.ok && jsonBarang.data) {
          const formattedData = jsonBarang.data.map((item: any) => {
            // Parsing keterangan cucian jika bentuknya JSON string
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

          // Update Angka Summary Jumlah PO berdasarkan total data di database
          setSummary(prev => ({ ...prev, jumlahPO: jsonBarang.data.length }));
        }

        // --- B. Fetch Data Customer (Untuk Summary Total Customer) ---
        const resCust = await fetch("http://localhost:8080/api/v1/customers");
        const jsonCust = await resCust.json();

        if (resCust.ok && jsonCust.data) {
          // Update Angka Summary Customer berdasarkan total user di database
          setSummary(prev => ({ ...prev, totalCustomer: jsonCust.data.length }));
        }

        /* Catatan: Untuk Total Tagihan & Pengeluaran, nilainya dibiarkan default 0 dulu 
          sampai API / tagihan / pengeluaran Golang-nya siap. 
          Nantinya tinggal tambahkan "fetch" ke endpoint tersebut di sini.
        */

      } catch (error) {
        console.error("Gagal mengambil data dashboard admin:", error);
      }
    };

    // Panggil pertama kali saat halaman dimuat
    fetchDashboardData();

    // 🔥 FITUR AUTO-REFRESH: Tarik data terbaru dari DB setiap 10 detik 🔥
    const intervalId = setInterval(() => {
      fetchDashboardData();
    }, 10000); 

    // Bersihkan interval saat berpindah halaman agar tidak memory leak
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

  // Helper untuk format Rupiah
  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(angka);
  }

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4 cursor-pointer hover:bg-gray-50 py-2 px-3 rounded-xl transition-colors">
            <div className="flex flex-col text-right">
              <p className="font-extrabold text-[15px] text-[#1A1A1A] leading-tight">Admin PL</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-11 h-11 rounded-full border-[2.5px] border-[#1A1A1A] flex items-center justify-center bg-transparent">
                <User size={22} className="text-[#1A1A1A]" strokeWidth={2.5} />
              </div>
              <ChevronDown size={16} className="text-gray-400" strokeWidth={3} />
            </div>
          </div>
        </header>

        <div className="px-6 pt-24 md:pt-8 md:px-8 max-w-7xl mx-auto w-full pb-10">
          
          <h1 className="text-[26px] md:text-[32px] font-bold text-[#1A1A1A] mb-8 tracking-tight">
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
                  {rows.length > 0 ? (
                    rows.map((row, i) => {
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