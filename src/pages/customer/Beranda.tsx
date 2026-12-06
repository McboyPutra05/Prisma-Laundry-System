import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, Settings, Clock, User, ChevronRight, ChevronLeft } from "lucide-react";
import { CustomerNav } from "@/components/CustomerNav";
import { NotificationBell } from "@/components/NotificationBell";
import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "@tanstack/react-router"; 
import { apiFetch } from "@/lib/api";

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

export default function HomeCustomer() {
  const navigate = useNavigate();
  const [items, setItems] = useState<any[]>([]);
  const [namaCustomer, setNamaCustomer] = useState<string>("Loading...");
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const settingsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (settingsRef.current && !settingsRef.current.contains(event.target as Node)) {
        setIsSettingsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setNamaCustomer(savedName);
    } else {
      setNamaCustomer("Customer");
    }

    const fetchBarangMasuk = async () => {
      try {
        const userId = localStorage.getItem("userId") || "";
        const response = await apiFetch(`/status-barang?customer_id=${userId}`);
        const result = await response.json();

        if (response.ok && result.data) {
          const formattedData = result.data.map((item: any) => {
            const dateObj = new Date(item.created_at);
            const formattedDate = dateObj.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "short",
              year: "numeric",
            });

            let parsedKeterangan = [];
            if (item.keterangan) {
              try {
                parsedKeterangan = JSON.parse(item.keterangan);
              } catch (e) {
                console.error("Gagal parsing keterangan JSON", e);
              }
            }
            let uiStatus =
              item.status === "Diproses" ? "Sedang diproses" : item.status;

            return {
              id: item.id,
              name: item.jenis_barang || item.desc || "Cucian",
              qty: item.qty,
              date: formattedDate,
              customer: item.customer_name,
              tukangJahit: item.tukang_jahit || "-",
              code: item.code,
              status: uiStatus || "Belum diproses",
              keteranganList: parsedKeterangan,
            };
          });

          setItems(formattedData);
        }
      } catch (error) {
        console.error("Gagal mengambil data barang:", error);
      }
    };

    fetchBarangMasuk();
  }, []);

  const bgBlue = "#2F56A6";

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Belum diproses":
        return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" };
      case "Sedang diproses":
        return { bg: "bg-[#FEF3C7]", dot: "bg-[#F59E0B]", text: "text-[#D97706]" };
      case "Selesai":
        return { bg: "bg-[#D1FAE5]", dot: "bg-[#10B981]", text: "text-[#059669]" };
      default:
        return { bg: "bg-[#EAEAEA]", dot: "bg-[#777777]", text: "text-[#666666]" };
    }
  };

  const filteredItems = items.filter((item) => {
    const lowerQuery = searchQuery.toLowerCase();
    if (!lowerQuery) return true;
    return (
      item.name.toLowerCase().includes(lowerQuery) ||
      item.code.toLowerCase().includes(lowerQuery) ||
      item.date.toLowerCase().includes(lowerQuery) ||
      item.customer.toLowerCase().includes(lowerQuery)
    );
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const itemsPerPage = 10;
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = filteredItems.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <CustomerNav />
      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        <div
          className="sticky top-0 z-40 w-full px-6 py-4 flex justify-between items-center shadow-sm"
          style={{ backgroundColor: bgBlue }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-[1.5px] border-white flex items-center justify-center text-white">
              <User size={20} />
            </div>
            <div className="text-white">
              <p className="font-bold text-[15px] leading-tight tracking-wide">
                {namaCustomer}
              </p>
              <p className="text-[12px] opacity-80 mt-0.5">Selamat Datang</p>
            </div>
          </div>

          <div className="flex gap-3 text-white items-center">
            <NotificationBell />

            <div className="relative" ref={settingsRef}>
              <div 
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
              >
                <Settings size={22} strokeWidth={1.5} />
              </div>

              {isSettingsOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200 text-[#1A1A1A]">
                  <div className="p-2">
                    <div className="px-3 py-2 hover:bg-red-50 text-red-600 rounded-lg cursor-pointer font-bold text-[14px] transition-colors" onClick={() => { localStorage.clear(); navigate({ to: "/login" }); }}>
                      Keluar
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div
          className="w-full pt-4 pb-[64px]"
          style={{ backgroundColor: bgBlue }}
        ></div>
        <div className="px-6 -mt-10 relative z-10 w-full max-w-4xl mx-auto">
          <Card className="rounded-[16px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-5 border-none bg-white">
            <p className="font-bold text-[#1A1A1A] mb-3 text-[15px]">
              Cari Barang
            </p>
            <div className="relative">
              <Input
                placeholder="Masukkan PO/kode/tgl masuk barang"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-[46px] rounded-full pl-4 pr-14 border-[#A3B8E0] focus-visible:ring-0 focus-visible:border-[#2F56A6] text-[13px] placeholder:text-gray-400 shadow-none bg-white"
              />
              <div className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#C2D4F8] p-2 rounded-full cursor-pointer hover:bg-[#A8C1F5] transition-colors">
                <Search
                  size={16}
                  className="text-[#2F56A6]"
                  strokeWidth={2.5}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="px-6 mt-8 flex-1 w-full max-w-4xl mx-auto pb-28 md:pb-10">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-[20px] font-bold text-[#1A1A1A]">
              Barang Masuk
            </h2>

            <Link
              to={"/customer/daftar_barang" as any}
              className="flex items-center gap-1 text-[#F59E0B] text-[13px] font-bold cursor-pointer hover:opacity-80 transition-opacity"
            >
              Lihat Lengkap <ChevronRight size={16} strokeWidth={3} />
            </Link>
          </div>

          <div className="flex flex-col gap-4">
            {paginatedItems.length === 0 ? (
              <div className="text-center py-10 text-gray-400 font-medium">
                {searchQuery !== ""
                  ? `Tidak ada barang yang cocok dengan "${searchQuery}"`
                  : "Tidak ada data barang masuk."}
              </div>
            ) : (
              paginatedItems.map((item, index) => {
                const statusStyle = getStatusStyle(item.status);
                const validKeterangan =
                  item.keteranganList?.filter((k: any) => k.qty || k.type) || [];

                return (
                  <div
                    key={index}
                    className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] border border-gray-50 relative overflow-hidden"
                  >
                    <div className="absolute top-0 left-0 w-[55%] h-[85px] bg-gradient-to-r from-[#E6EEFD] to-transparent rounded-br-[60px] z-0" />

                    <div className="relative z-10">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 text-4xl drop-shadow-sm flex-shrink-0">
                            📦
                          </div>
                          <div className="flex flex-col mt-1">
                            <span className="text-[#1A1A1A] font-bold text-[16px] leading-tight mb-1">
                              {item.name}
                            </span>
                            <span className="text-[#1A1A1A] font-bold text-[13px]">
                              {item.qty}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-2 mt-1">
                          <div className="flex items-center gap-1.5 text-[#1A1A1A] font-bold text-[12px]">
                            <Clock size={13} strokeWidth={2.5} />
                            {item.date}
                          </div>
                          <div
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full ${statusStyle.bg}`}
                          >
                            <div
                              className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}
                            />
                            <span
                              className={`font-semibold text-[11px] ${statusStyle.text}`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-4 mt-6 gap-2">
                        <div className="flex flex-col gap-1.5">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">
                            Customer
                          </span>
                          <div className="flex items-center gap-1.5 text-[#2F56A6]">
                            <User
                              size={15}
                              strokeWidth={2.5}
                              className="flex-shrink-0"
                            />
                            <span className="text-[13px] font-medium truncate">
                              {item.customer}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col gap-1.5 pl-2">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">
                            Tukang Jahit
                          </span>
                          <span className="text-[#2F56A6] text-[13px] font-medium pl-0.5">
                            {item.tukangJahit}
                          </span>
                        </div>

                        <div className="flex flex-col gap-1.5 pl-2">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">
                            Kode/PO
                          </span>
                          <span className="text-[#2F56A6] text-[13px] font-medium pl-0.5">
                            {item.code}
                          </span>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <span className="text-[#1A1A1A] font-bold text-[14px]">
                            Keterangan
                          </span>

                          <div className="flex flex-col gap-0.5 pl-0.5">
                            {validKeterangan.length > 0 ? (
                              validKeterangan.map((ket: any, i: number) => (
                                <span
                                  key={i}
                                  className="text-[#2F56A6] text-[13px] font-bold"
                                >
                                  {ket.qty} {ket.type}
                                </span>
                              ))
                            ) : (
                              <span className="text-[#2F56A6] text-[13px] font-bold">
                                -
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-end items-center gap-1.5 mt-4">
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
    </div>
  );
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
  );
}
