import { Card } from "@/components/ui/card";
import { Bell, Settings, User } from "lucide-react";
import { PetugasNav } from "@/components/PetugasNav";

export default function DashboardPetugas() {
  const diproses = [
    {
      qty: "70 Lusin",
      name: "Balcano",
      desc: "Bio scrb w, Bio blith, blue black, bio stone",
    },
    {
      qty: "45,6 Lusin",
      name: "Tk. Baru",
      desc: "abu tua scrb w, abu muda scrb w",
    },
    {
      qty: "855 pcs",
      name: "calbin/rohan po 32",
      desc: "bio blith spry, bio stone spry, blue black spry, blu blue spry",
    },
  ];

  const selesai = [
    {
      qty: "100 Lusin",
      name: "Udin/waong",
      code: "J 312",
      desc: "bio scrb w rkl, bio scrb w rkl sbk tbl",
    },
    { qty: "45,6 Lusin", name: "Tk. Baru", desc: "black black" },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <PetugasNav />

      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        
        {/* =========================================
            APP BAR / HEADER
        ========================================= */}
        <div className="sticky top-0 z-40 bg-[#2F56A6] text-white px-6 py-4 md:py-5 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full border-[2px] border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-inner">
              <User size={22} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-[16px] md:text-[17px] leading-tight tracking-wide">
                Ucil
              </p>
              <p className="text-[12px] md:text-[13px] text-blue-100 mt-0.5 font-medium">
                Selamat Datang
              </p>
            </div>
          </div>

          <div className="flex gap-2 md:gap-4">
            <div className="relative cursor-pointer hover:bg-white/10 p-2.5 rounded-full transition-colors">
              <Bell size={22} strokeWidth={2} />
              <span className="absolute top-2 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#2F56A6]"></span>
            </div>
            <div className="cursor-pointer hover:bg-white/10 p-2.5 rounded-full transition-colors">
              <Settings size={22} strokeWidth={2} />
            </div>
          </div>
        </div>

        {/* =========================================
            DASHBOARD CONTENT AREA (Ini yang tadi hilang)
        ========================================= */}
        <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
          
          {/* JUDUL DASHBOARD */}
          <h2 className="text-[24px] md:text-[28px] font-bold text-[#1A1A1A] mb-6 tracking-tight">
            Dashboard
          </h2>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-3 gap-3 md:gap-5 mb-10">
            <Card className="p-4 md:p-5 bg-red-50 border-l-[4px] md:border-l-[6px] border-l-red-500 rounded-[16px] border-transparent shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="bg-[#FDE8E8] w-fit px-3 py-1 rounded-md mb-3 md:mb-4">
                <p className="text-[11px] md:text-[13px] font-bold text-red-600">Belum diproses</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A] leading-none">
                80 <span className="text-[16px] font-bold text-gray-400">po</span>
              </p>
            </Card>

            <Card className="p-4 md:p-5 bg-orange-50 border-l-[4px] md:border-l-[6px] border-l-[#F59E0B] rounded-[16px] border-transparent shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="bg-[#FEF3C7] w-fit px-3 py-1 rounded-md mb-3 md:mb-4">
                <p className="text-[11px] md:text-[13px] font-bold text-[#D97706]">Diproses</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A] leading-none">
                39 <span className="text-[16px] font-bold text-gray-400">po</span>
              </p>
            </Card>

            <Card className="p-4 md:p-5 bg-green-50 border-l-[4px] md:border-l-[6px] border-l-[#10B981] rounded-[16px] border-transparent shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-shadow">
              <div className="bg-[#D1FAE5] w-fit px-3 py-1 rounded-md mb-3 md:mb-4">
                <p className="text-[11px] md:text-[13px] font-bold text-[#059669]">Selesai</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A] leading-none">
                52 <span className="text-[16px] font-bold text-gray-400">po</span>
              </p>
            </Card>
          </div>

          {/* SECTION: DIPROSES */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4 md:mb-5">
              <h3 className="font-bold text-[18px] md:text-[20px] text-[#1A1A1A]">Diproses</h3>
              <span className="text-[13px] md:text-[14px] font-bold text-[#2F56A6] hover:underline cursor-pointer transition-all">
                Lihat lengkap
              </span>
            </div>
            <div className="flex flex-col gap-3.5">
              {diproses.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1.2fr_1.5fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center rounded-[20px] p-4 md:p-5 bg-white shadow-[0_4px_15px_-4px_rgba(0,0,0,0.03)] border border-gray-100 hover:border-blue-100 transition-colors"
                >
                  <div className="border-r border-gray-100 pr-4">
                    <p className="font-bold text-[16px] md:text-[18px] text-[#1A1A1A]">
                      {item.qty}
                    </p>
                    <p className="text-[13px] md:text-[14px] font-bold text-gray-500 mt-1">
                      {item.name}
                    </p>
                  </div>
                  <div className="px-4 md:px-6 border-r border-gray-100 h-full flex flex-col justify-center">
                    <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">Cucian</p>
                    <p className="text-[11px] md:text-[13px] text-gray-500 leading-snug mt-1.5 line-clamp-2 md:line-clamp-none">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex justify-end pl-4">
                    <div className="bg-[#FEF3C7] text-[#D97706] text-[11px] md:text-[12px] font-bold px-3 md:px-4 py-1.5 md:py-2 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#F59E0B] rounded-full"></span>
                      Sedang diproses
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION: SELESAI */}
          <div className="pb-32 md:pb-10">
            <div className="flex justify-between items-center mb-4 md:mb-5">
              <h3 className="font-bold text-[18px] md:text-[20px] text-[#1A1A1A]">Selesai</h3>
              <span className="text-[13px] md:text-[14px] font-bold text-[#2F56A6] hover:underline cursor-pointer transition-all">
                Lihat lengkap
              </span>
            </div>
            <div className="flex flex-col gap-3.5">
              {selesai.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1.2fr_1.5fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center rounded-[20px] p-4 md:p-5 bg-white shadow-[0_4px_15px_-4px_rgba(0,0,0,0.03)] border border-gray-100 hover:border-blue-100 transition-colors"
                >
                  <div className="border-r border-gray-100 pr-4">
                    <p className="font-bold text-[16px] md:text-[18px] text-[#1A1A1A]">
                      {item.qty}
                    </p>
                    <p className="text-[13px] md:text-[14px] font-bold text-gray-500 mt-1">
                      {item.name}
                    </p>
                    {item.code && (
                      <p className="text-[12px] font-bold text-blue-500 mt-0.5">
                        {item.code}
                      </p>
                    )}
                  </div>
                  <div className="px-4 md:px-6 border-r border-gray-100 h-full flex flex-col justify-center">
                    <p className="text-[13px] md:text-[14px] font-bold text-[#1A1A1A]">Cucian</p>
                    <p className="text-[11px] md:text-[13px] text-gray-500 leading-snug mt-1.5 line-clamp-2 md:line-clamp-none">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex justify-end pl-4">
                    <div className="bg-[#D1FAE5] text-[#059669] text-[11px] md:text-[12px] font-bold px-3 md:px-4 py-1.5 md:py-2 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-[#10B981] rounded-full"></span>
                      Selesai
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}