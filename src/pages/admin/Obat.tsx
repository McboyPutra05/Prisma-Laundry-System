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

      <div className="flex-1 flex flex-col md:ml-[260px] w-full">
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

        <div className="px-10 pt-10 pb-10 w-full max-w-[1100px] mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-[28px] font-bold text-black">
              Kebutuhan Obat Bulanan
            </h1>

            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] text-white px-6 py-3 rounded-xl flex items-center gap-2 font-medium shadow-sm"
            >
              <Plus size={18} />
              Tambah Data
            </button>
          </div>

          <div className="flex justify-end items-end gap-5 mb-10">
            <div className="flex items-center border-[2px] border-[#4285F4] rounded-[12px] overflow-hidden bg-white h-[46px] w-[320px]">
              <div className="bg-[#4285F4] w-[46px] h-full flex items-center justify-center text-white flex-shrink-0">
                <Search size={20} strokeWidth={2.5} />
              </div>
              <input
                type="text"
                placeholder="search"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="flex-1 px-3 text-[14px] outline-none text-gray-700 placeholder:text-gray-400 font-medium"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-extrabold text-[#1A1A1A] px-1">
                Bulan
              </label>
              <div className="relative h-[46px]">
                <select
                  value={selectedBulan}
                  onChange={(e) => setSelectedBulan(e.target.value)}
                  className="h-full w-[200px] bg-white border border-gray-400 rounded-[10px] pl-3 pr-10 text-[14px] font-medium outline-none appearance-none cursor-pointer focus:ring-1 focus:ring-[#4285F4] focus:border-[#4285F4] transition-colors"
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

          <div className="flex flex-col gap-6">
            {filteredData.length > 0 ? (
              filteredData.map((bulan, index) => (
                <div
                  key={index}
                  className="bg-[#BFD8B8] rounded-2xl px-6 py-6 flex justify-between items-center"
                >
                  <h2 className="text-[20px] font-semibold text-black">
                    Kebutuhan Obat Bulan {bulan}
                  </h2>

                  <button className="bg-gradient-to-r from-[#4F7CF3] to-[#3A66E0] text-white px-5 py-2.5 rounded-xl flex items-center gap-2 text-sm font-medium shadow-sm">
                    <Download size={16} />
                    Export Data Obat
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-gray-500 font-medium text-[15px]">
                Data "{searchText || selectedBulan}" tidak ditemukan.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Konten lain... */}

      <ModalObat 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
