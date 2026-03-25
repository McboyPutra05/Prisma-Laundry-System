import { User, Users, Receipt, Wallet, ClipboardList, ChevronDown } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"

export default function AdminDashboard() {
  const rows = [
    {
      customer: "Bp.Udin /RT",
      barang: "celana panjang dws",
      qty: "100 Lsn",
      kode: "J.390",
      cucian: "celana panjang dws",
      status: "Belum diproses"
    },
    {
      customer: "Balcano",
      barang: "celana panjang dws",
      qty: "40 Lsn",
      kode: "po 25",
      cucian: "celana panjang dws",
      status: "Belum diproses"
    },
    {
      customer: "Calbin /Tajudin",
      barang: "celana pendek dws",
      qty: "673 Pcs",
      kode: "po 77",
      cucian: "celana pendek dws",
      status: "Belum diproses"
    },
    {
      customer: "Tk.Baru",
      barang: "celana panjang katun dws",
      qty: "45 Lsn 5 Pcs",
      kode: "-",
      cucian: "celana panjang katun dws",
      status: "Sedang diproses"
    },
    {
      customer: "Jcc /FF",
      barang: "celana panjang katun dws",
      qty: "900 Psc",
      kode: "po 298",
      cucian: "celana panjang katun dws",
      status: "Selesai"
    }
  ]

  // Helper untuk warna Badge Status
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
            TOPBAR / HEADER (REVISI BARU!)
            Sekarang membentang penuh dengan background putih
        ========================================= */}
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          
          {/* Profil User dengan efek hover interaktif */}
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
        {/* Jarak atas (pt) disesuaikan karena sekarang ada header statis */}
        <div className="px-6 pt-24 md:pt-8 md:px-8 max-w-7xl mx-auto w-full pb-10">
          
          <h1 className="text-[26px] md:text-[32px] font-bold text-[#1A1A1A] mb-8 tracking-tight">
            Admin Dashboard
          </h1>

          {/* DASHBOARD CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <DashboardCard
              title="Total Customer"
              icon={<Users size={20} />}
              value="12"
              unit="Customer"
              percent="+0 %"
              color="bg-[#1A73E8]" // Biru
            />
            <DashboardCard
              title="Jumlah PO"
              icon={<ClipboardList size={20} />}
              value="58"
              unit="po diproses"
              percent="+10 %"
              color="bg-[#2E8B57]" // Hijau
            />
            <DashboardCard
              title="Total Tagihan"
              icon={<Receipt size={20} />}
              value="Rp 500.000.000"
              unit=""
              percent="+10 %"
              color="bg-[#9C7539]" // Coklat Emas
            />
            <DashboardCard
              title="Pengeluaran"
              icon={<Wallet size={20} />}
              value="Rp 6.000.000"
              unit=""
              percent="+10 %"
              color="bg-[#B22222]" // Merah
            />
          </div>

          {/* TABLE */}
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
                  {rows.map((row, i) => {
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

// =========================================
// KOMPONEN CARD KHUSUS ADMIN
// =========================================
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
      
      {/* Bagian Atas: Icon + Title */}
      <div className="flex items-center gap-2 mb-6">
        <div className="opacity-90">{icon}</div>
        <span className="font-bold text-[15px] tracking-wide">{title}</span>
      </div>

      {/* Bagian Bawah: Data (dengan border atas tipis) */}
      <div className="border-t border-white/20 pt-4 flex justify-between items-end">
        <div className="flex items-baseline gap-1.5">
          <h3 className="text-[24px] xl:text-[28px] font-extrabold leading-none tracking-tight">{value}</h3>
          {unit && <span className="text-[12px] font-medium opacity-90">{unit}</span>}
        </div>
        
        <div className="flex flex-col items-end text-[11px] opacity-90 font-medium">
          <span>{percent}</span>
          <span>Last Month</span>
        </div>
      </div>
      
    </div>
  )
}