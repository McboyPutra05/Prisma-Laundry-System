import { useState } from "react";
import {
  User,
  ChevronDown,
  Search,
  Plus,
  Download,
  Calendar,
} from "lucide-react";
import { AdminNav } from "@/components/AdminNav";
import { ModalObat } from "@/components/modals/admin/ModalObat";

export default function ObatAdmin() {
  const data = ["Januari", "Februari", "Maret", "April", "Mei"];

  // 🔥 STATE UNTUK FITUR SEARCH & FILTER BERFUNGSI
  const [searchText, setSearchText] = useState("");
  const [selectedBulan, setSelectedBulan] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Logika Filter Data
  const filteredData = data.filter((bulan) => {
    const matchesSearch = bulan
      .toLowerCase()
      .includes(searchText.toLowerCase());
    const matchesBulan =
      selectedBulan === "" ||
      selectedBulan === "Pilih Bulan" ||
      bulan === selectedBulan;
    return matchesSearch && matchesBulan;
  });

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      {/* SIDEBAR */}
      <AdminNav />

      <div className="flex-1 flex flex-col md:ml-[260px] w-full relative">
        {/* HEADER (TIDAK DIUBAH) */}
        <header className="hidden md:flex h-20 bg-white border-b border-gray-200 items-center justify-end px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <div className="flex flex-col text-right">
              <p className="font-bold text-[16px] text-black">Admin PL</p>
              <p className="text-[12px] text-gray-500">
                fahmiprismaputradani@gmail.com
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center">
                <User size={20} />
              </div>
              <ChevronDown size={16} className="text-gray-400" />
            </div>
          </div>
        </header>

        {/* 🔥 PADDING DISESUAIKAN UNTUK MOBILE (pt-24) 🔥 */}
        <div className="px-6 md:px-10 pt-24 md:pt-10 pb-24 md:pb-10 w-full max-w-[1100px] mx-auto">
          
          {/* JUDUL DAN TOMBOL TAMBAH (FLEX-COL DI MOBILE) */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
            <h1 className="text-[24px] md:text-[28px] font-bold text-black leading-tight">
              Kebutuhan Obat Bulanan
            </h1>

            {/* Tombol Tambah Data (Desktop) */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="hidden md:flex bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] hover:opacity-90 transition-opacity text-white px-6 py-3 rounded-xl items-center gap-2 font-medium shadow-sm active:scale-95"
            >
              <Plus size={18} />
              Tambah Data
            </button>
          </div>

          {/* SEARCH & FILTER (FLEX-COL DI MOBILE) */}
          <div className="flex flex-col md:flex-row justify-end items-stretch md:items-end gap-4 md:gap-5 mb-8 md:mb-10 w-full">
            
            {/* Search Input */}
            <div className="flex items-center border-[2px] border-[#4285F4] rounded-[12px] overflow-hidden bg-white h-[46px] md:h-[50px] w-full md:w-[320px] shadow-sm">
              <div className="bg-[#4285F4] w-[46px] md:w-[50px] h-full flex items-center justify-center text-white flex-shrink-0">
                <Search size={20} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                placeholder="Cari bulan..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="flex-1 px-3 text-[14px] outline-none text-gray-700 placeholder:text-gray-400 font-medium"
              />
            </div>

            {/* Select Bulan */}
            <div className="flex flex-col gap-1.5 w-full md:w-[200px]">
              <label className="text-[13px] font-extrabold text-[#1A1A1A] px-1">
                Bulan
              </label>
              <div className="relative h-[46px] md:h-[50px]">
                <select
                  value={selectedBulan}
                  onChange={(e) => setSelectedBulan(e.target.value)}
                  className="h-full w-full bg-white border border-gray-400 rounded-[10px] pl-3 pr-10 text-[14px] font-medium outline-none appearance-none cursor-pointer focus:ring-1 focus:ring-[#4285F4] focus:border-[#4285F4] transition-colors shadow-sm"
                >
                  <option value="">Pilih Bulan</option>
                  {data.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <Calendar
                  size={18}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 pointer-events-none"
                />
              </div>
            </div>

          </div>

          {/* LIST CARD EXPORT OBAT */}
          <div className="flex flex-col gap-4 md:gap-6">
            {filteredData.length > 0 ? (
              filteredData.map((bulan, index) => (
                <div
                  key={index}
                  className="bg-[#BFD8B8] rounded-2xl p-5 md:px-6 md:py-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
                >
                  <h2 className="text-[18px] md:text-[20px] font-semibold text-black leading-snug">
                    Kebutuhan Obat Bulan {bulan}
                  </h2>

                  <button className="w-full md:w-auto bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] text-white px-5 py-2.5 md:py-3 rounded-xl flex items-center justify-center gap-2 text-[14px] font-medium shadow-sm hover:opacity-90 transition-opacity active:scale-95">
                    <Download size={18} />
                    Export Data Obat
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 md:py-20 text-gray-500 font-medium text-[14px] md:text-[15px]">
                Data "{searchText || selectedBulan}" tidak ditemukan.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 🔥 TOMBOL TAMBAH MELAYANG (MOBILE) 🔥 */}
      <button 
        onClick={() => setIsModalOpen(true)}
        className="md:hidden fixed bottom-[90px] right-6 w-14 h-14 rounded-full bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] text-white shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus size={24} strokeWidth={2.5} />
      </button>

      <ModalObat 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}