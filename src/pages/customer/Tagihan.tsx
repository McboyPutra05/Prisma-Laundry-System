import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Calendar,
  Upload,
  MoreVertical,
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Wallet,
} from "lucide-react";
import { CustomerNav } from "@/components/CustomerNav";
import { Link } from "@tanstack/react-router";

export default function TagihanCustomer() {
  const tagihanData: Record<string, string[]> = {
    "2026": ["Bulan Januari", "Bulan Februari", "Bulan Maret", "Bulan April"],
    "2025": [
      "Bulan Januari",
      "Bulan Februari",
      "Bulan Maret",
      "Bulan April",
      "Bulan Mei",
      "Bulan Juni",
      "Bulan Juli",
      "Bulan Agustus",
      "Bulan September",
      "Bulan Oktober",
      "Bulan November",
      "Bulan Desember",
    ],
    "2024": ["Bulan Oktober", "Bulan November", "Bulan Desember"],
  };

  const availableYears = Object.keys(tagihanData).sort(
    (a, b) => parseInt(b) - parseInt(a),
  );

  const [selectedYear, setSelectedYear] = useState<string>(availableYears[0]);
  const currentMonths = tagihanData[selectedYear] || [];

  return (
    <div className="min-h-screen bg-[#FFFFFF] md:bg-[#F4F6FA] flex font-sans">
      {/* PANGGIL KOMPONEN NAVIGASI */}
      <CustomerNav />

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        <div className="w-full max-w-4xl mx-auto">
          {/* HEADER */}
          <div className="flex justify-between items-center px-6 pt-10 pb-6">
            <h1 className="text-[28px] font-extrabold text-[#1A1A1A] tracking-tight">
              Tagihan
            </h1>
            <div className="w-10 h-10 bg-[#EFEFEF] hover:bg-[#E5E5E5] rounded-full flex items-center justify-center cursor-pointer transition-colors">
              <MoreVertical size={20} className="text-[#1A1A1A]" />
            </div>
          </div>

          {/* TOTAL TAGIHAN CARD */}
          <div className="px-6 mb-5">
            <div className="rounded-[16px] p-6 text-white bg-gradient-to-br from-[#2F56A6] via-[#4A6EB3] to-[#9CB3D6] shadow-[0_8px_20px_rgba(47,86,166,0.2)]">
              <p className="text-[14px] font-semibold text-white/90">
                Total Tagihan Februari
              </p>
              <h2 className="text-[28px] font-bold mt-1 tracking-wide">
                Rp 226.906.000
              </h2>
              <p className="text-[12px] text-[#A7F3D0] font-bold mt-2">
                + 10%{" "}
                <span className="font-medium text-white/90">dari januari</span>
              </p>
            </div>
          </div>

          {/* STATUS CARDS (Belum / Sudah Dibayar) */}
          <div className="px-6 grid grid-cols-2 gap-3 mb-6">
            <Card className="p-4 bg-[#FDE8E8] rounded-[16px] border-none shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle
                  size={18}
                  className="text-[#E02424]"
                  strokeWidth={2.5}
                />
                <p className="text-[13px] font-bold text-[#1A1A1A]">
                  Belum Dibayar
                </p>
              </div>
              <p className="text-[16px] font-extrabold text-[#1A1A1A]">
                Rp 200.000.000
              </p>
            </Card>

            <Card className="p-4 bg-[#E3F2D9] rounded-[16px] border-none shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2
                  size={18}
                  className="text-[#059669]"
                  strokeWidth={2.5}
                />
                <p className="text-[13px] font-bold text-[#1A1A1A]">
                  Sudah Dibayar
                </p>
              </div>
              <p className="text-[16px] font-extrabold text-[#1A1A1A]">
                Rp 26.906.000
              </p>
            </Card>
          </div>

          {/* =========================================
              FILTER PERIODE (TAHUN) & RIWAYAT KASBON
          ========================================= */}
          <div className="px-6 grid grid-cols-[1fr_auto] gap-3 mb-8">
            <div className="flex flex-col gap-1.5">
              <span className="text-[14px] font-bold text-[#1A1A1A]">
                Pilih Periode
              </span>
              <div className="relative">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="h-[48px] w-full border-[1.5px] border-[#2F56A6] rounded-[14px] pl-4 pr-10 bg-white text-[14px] font-bold text-[#1A1A1A] appearance-none cursor-pointer shadow-sm hover:bg-gray-50 transition-colors focus:outline-none focus:border-[#1d3670]"
                >
                  {availableYears.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={20}
                  className="text-[#666666] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  strokeWidth={2.5}
                />
              </div>
            </div>

            <div className="flex flex-col justify-end">
              <Link
                to="/customer/Riwayat-kasbon"
                className="h-[48px] bg-[#D6E0F1] hover:bg-[#C2D1E8] rounded-[14px] px-5 flex items-center gap-2.5 transition-colors shadow-sm active:scale-95"
              >
                <Wallet
                  size={18}
                  className="text-[#2F56A6]"
                  strokeWidth={2.5}
                />
                <span className="text-[14px] font-bold text-[#1A1A1A]">
                  Riwayat Kasbon
                </span>
              </Link>
            </div>
          </div>

          {/* =========================================
              DATA TAGIHAN LENGKAP LIST (DINAMIS)
          ========================================= */}
          <div className="px-6 pb-32 md:pb-10">
            {/* Judul akan otomatis berubah sesuai tahun yang dipilih */}
            <h2 className="text-[18px] font-bold text-[#1A1A1A] mb-4">
              Data Tagihan Lengkap {selectedYear}
            </h2>

            <div className="flex flex-col gap-3.5">
              {currentMonths.length === 0 ? (
                <div className="text-center py-8 text-gray-400 font-medium">
                  Belum ada data tagihan untuk tahun {selectedYear}.
                </div>
              ) : (
                currentMonths.map((month, index) => (
                  <div
                    key={index}
                    // Efek animate-in agar saat pindah tahun, datanya muncul dengan transisi halus
                    className="px-5 py-4 rounded-[16px] bg-[#FDF6EA] flex justify-between items-center border border-[#F3E5CD] shadow-sm hover:shadow-md transition-shadow cursor-pointer animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <div className="flex items-center gap-3">
                      <Calendar
                        size={18}
                        className="text-[#1A1A1A]"
                        strokeWidth={2.5}
                      />
                      <span className="font-bold text-[15px] text-[#1A1A1A]">
                        {month}
                      </span>
                    </div>

                    <button className="flex items-center gap-2 bg-[#EFE9DC] hover:bg-[#E5DFD2] transition-colors rounded-full px-4 py-1.5 shadow-sm active:scale-95">
                      <Upload
                        size={14}
                        className="text-[#1A1A1A]"
                        strokeWidth={2.5}
                      />
                      <span className="text-[12px] font-bold text-[#1A1A1A]">
                        export data
                      </span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
