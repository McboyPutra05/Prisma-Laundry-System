import { useState, useEffect } from "react";
import {
  ChevronLeft,
  Calendar,
  ChevronDown,
  Wallet,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export default function RiwayatKasbonCustomer() {
  const customerId = localStorage.getItem("userId") || "";

  const [riwayatData, setRiwayatData] = useState<any[]>([]);

  const [selectedMonth, setSelectedMonth] = useState("Semua Bulan");
  const [selectedYear, setSelectedYear] = useState("Semua Tahun");
  const months = [
    "Semua Bulan",
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];
  const years = ["Semua Tahun", "2026", "2025", "2024"];

  // Mengambil data dari Backend
  useEffect(() => {
    const fetchRiwayat = async () => {
      try {
        const response = await fetch(
          `https://prisma-backend-production-8869.up.railway.app/api/v1/pembayaran/customer/${customerId}`,
        );
        const result = await response.json();

        if (response.ok && result.data) {
          setRiwayatData(result.data);
        }
      } catch (error) {
        console.error("Gagal mengambil riwayat pembayaran:", error);
      }
    };

    fetchRiwayat();
  }, []);
  const filteredRiwayat = riwayatData.filter((item) => {
    const matchYear =
      selectedYear === "Semua Tahun" || item.year === selectedYear;
    const matchMonth =
      selectedMonth === "Semua Bulan" || item.month === selectedMonth;
    return matchYear && matchMonth;
  });
  const totalPembayaran = filteredRiwayat.reduce(
    (sum, item) => sum + item.amount,
    0,
  );

  const formatRupiah = (angka: number) => {
    return new Intl.NumberFormat("id-ID").format(angka);
  };

  const getStatusStyle = (status: string) => {
    if (status === "Verified")
      return {
        bg: "bg-[#E3F2D9]",
        text: "text-[#059669]",
        icon: (
          <CheckCircle2 size={14} className="text-[#059669]" strokeWidth={3} />
        ),
      };
    return {
      bg: "bg-[#FDE8E8]",
      text: "text-[#E02424]",
      icon: (
        <AlertCircle size={14} className="text-[#E02424]" strokeWidth={3} />
      ),
    };
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] md:bg-[#F4F6FA] flex flex-col font-sans">
      <div className="flex-1 flex flex-col w-full relative">
        <div className="w-full max-w-3xl mx-auto md:bg-white md:shadow-xl md:my-10 md:rounded-[32px] md:overflow-hidden md:border md:border-gray-100">
          <div className="flex items-center gap-4 px-6 pt-10 pb-6 md:pt-8 bg-white z-10 sticky top-0">
            <button
              onClick={() => window.history.back()}
              className="w-10 h-10 bg-[#EFEFEF] hover:bg-[#E5E5E5] rounded-full flex items-center justify-center cursor-pointer transition-colors active:scale-95"
            >
              <ChevronLeft
                size={24}
                className="text-[#1A1A1A] mr-0.5"
                strokeWidth={2.5}
              />
            </button>
            <h1 className="text-[24px] md:text-[26px] font-extrabold text-[#1A1A1A] tracking-tight">
              Riwayat Pembayaran
            </h1>
          </div>

          <div className="px-6 pb-20 md:pb-10 bg-[#FFFFFF]">
            {/* TOTAL PEMBAYARAN CARD */}
            <div className="mb-6">
              <div className="rounded-[20px] p-6 text-white bg-[#1A1A1A] shadow-[0_8px_30px_rgba(0,0,0,0.15)] relative overflow-hidden">
                <div className="absolute -right-6 -top-10 w-40 h-40 bg-white/5 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 flex justify-between items-center">
                  <div className="flex flex-col">
                    <p className="text-[14px] font-medium text-white/70 mb-1">
                      Total{" "}
                      {selectedMonth !== "Semua Bulan" ? selectedMonth : ""}{" "}
                      {selectedYear !== "Semua Tahun" ? selectedYear : ""}
                    </p>
                    <h2 className="text-[30px] font-extrabold tracking-wide">
                      Rp {formatRupiah(totalPembayaran)}
                    </h2>
                  </div>
                  <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    <Wallet
                      size={28}
                      className="text-[#FACC15]"
                      strokeWidth={2}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* FILTER BULAN & TAHUN */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <div className="flex flex-col gap-1.5">
                <span className="text-[14px] font-bold text-[#1A1A1A]">
                  Bulan
                </span>
                <div className="relative">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(e.target.value)}
                    className="h-[48px] w-full border-[1.5px] border-[#2F56A6] rounded-[14px] pl-4 pr-10 bg-white text-[14px] font-bold text-[#1A1A1A] appearance-none cursor-pointer shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:border-[#1d3670]"
                  >
                    {months.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="text-[#2F56A6] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={2.5}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-[14px] font-bold text-[#1A1A1A]">
                  Tahun
                </span>
                <div className="relative">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="h-[48px] w-full border-[1.5px] border-[#2F56A6] rounded-[14px] pl-4 pr-10 bg-white text-[14px] font-bold text-[#1A1A1A] appearance-none cursor-pointer shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:border-[#1d3670]"
                  >
                    {years.map((y) => (
                      <option key={y} value={y}>
                        {y}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="text-[#2F56A6] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={2.5}
                  />
                </div>
              </div>
            </div>

            {/* LIST DATA PEMBAYARAN */}
            <div>
              <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-4">
                Rincian Pembayaran
              </h2>

              <div className="flex flex-col gap-4">
                {filteredRiwayat.length === 0 ? (
                  <div className="text-center py-10 bg-gray-50 rounded-[24px] border border-dashed border-gray-300">
                    <p className="text-gray-500 font-medium text-[14px]">
                      Tidak ada riwayat pembayaran pada periode ini.
                    </p>
                  </div>
                ) : (
                  filteredRiwayat.map((item, index) => {
                    const style = getStatusStyle(item.status);

                    return (
                      <div
                        key={index}
                        className="bg-white rounded-[24px] p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] border border-gray-100 relative overflow-hidden animate-in fade-in slide-in-from-bottom-2 duration-300 hover:shadow-md transition-shadow cursor-default"
                      >
                        <div
                          className={`absolute left-0 top-0 bottom-0 w-1.5 ${item.status === "Verified" ? "bg-[#059669]" : "bg-[#E02424]"}`}
                        />

                        <div className="flex justify-between items-start">
                          <div className="flex gap-3.5">
                            <div className="w-10 h-10 rounded-full bg-[#F4F6FA] flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Calendar
                                size={18}
                                className="text-[#2F56A6]"
                                strokeWidth={2}
                              />
                            </div>
                            <div className="flex flex-col">
                              <span className="text-[#1A1A1A] font-extrabold text-[16px]">
                                Rp {formatRupiah(item.amount)}
                              </span>
                              <span className="text-gray-500 font-medium text-[13px] mt-0.5">
                                {item.desc}
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-col items-end gap-2">
                            <div
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${style.bg}`}
                            >
                              {style.icon}
                              <span
                                className={`font-bold text-[11px] ${style.text}`}
                              >
                                {item.status}
                              </span>
                            </div>
                            <div className="flex items-center gap-1 text-gray-500 mt-1">
                              <Clock size={12} strokeWidth={2.5} />
                              <span className="font-bold text-[11px]">
                                {item.date}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
