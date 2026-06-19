import { Search, Plus } from "lucide-react"
import { AdminNav } from "@/components/AdminNav"
import { AdminHeader } from "@/components/AdminHeader"
import { useState, useEffect } from "react"
import { ModalTambahBarang } from "@/components/modals/admin/ModalTambahBarang"

export default function StatusBarangAdmin() {
  const [rows, setRows] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [customers, setCustomers] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCustomer, setSelectedCustomer] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("")

  const fetchStatusBarang = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/v1/status-barang", {
        headers: { "Content-Type": "application/json" }
      });
      const result = await response.json();

      if (response.ok && result.data) {
        const formattedData = result.data.map((item: any, index: number) => {
          
          let parsedKeterangan = [];
          if (item.keterangan) {
            try {
              parsedKeterangan = JSON.parse(item.keterangan);
            } catch (e) {
              console.error("Gagal parsing keterangan JSON", e);
            }
          }

          return {
            no: index + 1,
            tanggal: item.tanggal || "-",
            customer: item.customer_name || "-", 
            barang: item.jenis_barang || item.desc || "-", 
            qty: item.qty || "-",
            kode: item.code || "-",
            cucianList: parsedKeterangan, 
            status: item.status || "Belum diproses"
          }
        });
        
        setRows(formattedData);
      }
    } catch (error) {
      console.error("Gagal mengambil data status barang:", error);
    }
  };

  const fetchCustomers = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/v1/customers");
      const result = await response.json();

      if (response.ok && result.data) {
        setCustomers(result.data);
      }
    } catch (error) {
      console.error("Gagal mengambil data customer:", error);
    }
  }

  useEffect(() => {
    fetchStatusBarang();
    fetchCustomers();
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

  const filteredRows = rows.filter((row) => {
    const matchSearch = 
      row.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
      row.kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.barang.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchCustomer = selectedCustomer === "" || row.customer === selectedCustomer;
    
    let targetStatus = selectedStatus;
    if (selectedStatus === "belum") targetStatus = "Belum diproses";
    if (selectedStatus === "sedang") targetStatus = "Sedang diproses";
    if (selectedStatus === "selesai") targetStatus = "Selesai";
    
    const matchStatus = selectedStatus === "" || row.status === targetStatus;

    return matchSearch && matchCustomer && matchStatus;
  });

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        <AdminHeader />
        <div className="px-4 sm:px-6 md:px-10 pt-24 md:pt-8 pb-12 w-full max-w-[1200px] mx-auto flex-1 relative">
          
          <h1 className="text-[28px] md:text-[32px] font-extrabold text-[#1A1A1A] mb-6 md:mb-8 tracking-tight">
            Status Barang
          </h1>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative w-full md:w-[320px]">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} strokeWidth={2.5}/>
              <input
                type="text"
                placeholder="Cari Customer, PO, atau Kode..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-[46px] pl-10 pr-4 rounded-[12px] bg-white border border-gray-200 text-[#1A1A1A] text-[14px] font-medium outline-none focus:ring-2 focus:ring-[#2F56A6] focus:border-transparent transition-all placeholder:text-gray-400 shadow-sm"
              />
            </div>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="h-[46px] bg-[#2F56A6] hover:bg-[#203c75] text-white px-5 rounded-[12px] font-bold text-[14px] flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 whitespace-nowrap"
            >
              <Plus size={18} strokeWidth={2.5} />
              Tambah Barang
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <select 
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              className="h-[44px] bg-white border border-gray-200 rounded-[10px] px-4 text-[13px] font-bold text-[#1A1A1A] outline-none cursor-pointer hover:border-blue-400 transition-colors shadow-sm focus:ring-2 focus:ring-[#2F56A6]"
            >
              <option value="">Semua Customer</option>
              {customers.map((c: any, idx: number) => (
                <option key={idx} value={c.name}>{c.name}</option>
              ))}
            </select>

            {/* Filter Status */}
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="h-[44px] bg-white border border-gray-200 rounded-[10px] px-4 text-[13px] font-bold text-[#1A1A1A] outline-none cursor-pointer hover:border-blue-400 transition-colors shadow-sm focus:ring-2 focus:ring-[#2F56A6]"
            >
              <option value="">Semua Status</option>
              <option value="belum">Belum diproses</option>
              <option value="sedang">Sedang diproses</option>
              <option value="selesai">Selesai</option>
            </select>
          </div>

          <div className="bg-white rounded-[16px] shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto [&::-webkit-scrollbar]:hidden">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-[#2F56A6] text-white">
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap w-[60px] text-center">No</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Tanggal</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Customer</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Barang</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Banyak PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Kode/PO</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20">Jenis Cucian</th>
                    <th className="p-4 font-bold text-[14px] whitespace-nowrap border-l border-white/20 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRows.length > 0 ? (
                    filteredRows.map((row, i) => {
                      const statusStyle = getStatusStyle(row.status)
                      
                      // Filter keterangan yang valid
                      const validKeterangan = row.cucianList?.filter((k: any) => k.qty || k.type) || [];

                      return (
                        <tr key={i} className="border-b border-gray-50 hover:bg-[#F8FAFC] transition-colors">
                          <td className="p-4 text-[14px] font-bold text-[#1A1A1A] text-center border-r border-gray-100">{row.no}</td>
                          <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.tanggal}</td>
                          <td className="p-4 text-[14px] font-bold text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.customer}</td>
                          <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.barang}</td>
                          <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.qty}</td>
                          <td className="p-4 text-[14px] font-medium text-[#1A1A1A] whitespace-nowrap border-r border-gray-100">{row.kode}</td>
                          
                          {/* 🔥 TAMPILKAN KETERANGAN DI SINI */}
                          <td className="p-4 text-[14px] font-medium text-[#1A1A1A] border-r border-gray-100 min-w-[150px]">
                            {validKeterangan.length > 0 ? (
                              <div className="flex flex-col gap-1">
                                {validKeterangan.map((ket: any, idx: number) => (
                                  <span key={idx} className="whitespace-nowrap">
                                    {ket.qty} {ket.type}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>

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
                      <td colSpan={8} className="p-8 text-center text-gray-500 text-[14px]">
                        Data barang tidak ditemukan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex justify-end gap-1.5 mt-6">
            <Page number={1} active />
            <Page number={2} />
            <Page number={3} />
            <Page number="..." />
            <Page number={10} />
          </div>

        </div>
      </div>

      <ModalTambahBarang 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchStatusBarang}
      />

    </div>
  )
}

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