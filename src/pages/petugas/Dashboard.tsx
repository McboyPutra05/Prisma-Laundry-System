import { Card } from "@/components/ui/card";
import { Bell, Settings, User, Clock, ChevronRight } from "lucide-react";
import { PetugasNav } from "@/components/PetugasNav";
import { NotificationBell } from "@/components/NotificationBell";
import { useNavigate } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";

export default function DashboardPetugas() {
  const navigate = useNavigate();

  const [namaPetugas, setNamaPetugas] = useState("Loading...");
  
  // State untuk menampung daftar per kategori
  const [belumList, setBelumList] = useState<any[]>([]);
  const [diproses, setDiproses] = useState<any[]>([]);
  const [selesai, setSelesai] = useState<any[]>([]);
  
  const [counts, setCounts] = useState({
    belum: 0,
    diproses: 0,
    selesai: 0
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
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
    setNamaPetugas(savedName || "Petugas");

    const fetchDashboardData = async () => {
      try {
        const response = await fetch("https://prisma-backend-production-8869.up.railway.app/api/v1/status-barang");
        const result = await response.json();

        if (response.ok && result.data) {
          let countBelum = 0;
          let countDiproses = 0;
          let countSelesai = 0;

          const listBelum: any[] = [];
          const listDiproses: any[] = [];
          const listSelesai: any[] = [];

          result.data.forEach((item: any) => {
            // 1. Hitung Angka Card
            if (item.status === "Belum diproses") countBelum++;
            else if (item.status === "Diproses" || item.status === "Sedang diproses") countDiproses++;
            else if (item.status === "Selesai") countSelesai++;

            // 2. Parsing Keterangan
            let keteranganText = item.jenis_cucian || "-";
            if (item.keterangan) {
              try {
                const parsed = JSON.parse(item.keterangan);
                if (parsed.length > 0) {
                  keteranganText = parsed.map((k: any) => `${k.qty} ${k.type}`).join(", ");
                }
              } catch (e) {
                console.error("Gagal parse keterangan", e);
              }
            }

            const formattedItem = {
              qty: item.qty || "-",
              name: item.customer_name || "-",
              code: item.code || "",
              desc: keteranganText,
            };

            // 3. Masukkan ke List (limit 5 data per section)
            if (item.status === "Belum diproses" && listBelum.length < 5) {
              listBelum.push(formattedItem);
            } else if ((item.status === "Diproses" || item.status === "Sedang diproses") && listDiproses.length < 5) {
              listDiproses.push(formattedItem);
            } else if (item.status === "Selesai" && listSelesai.length < 5) {
              listSelesai.push(formattedItem);
            }
          });

          setCounts({ belum: countBelum, diproses: countDiproses, selesai: countSelesai });
          setBelumList(listBelum);
          setDiproses(listDiproses);
          setSelesai(listSelesai);
        }
      } catch (error) {
        console.error("Gagal mengambil data dashboard petugas:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-[#F4F6FA] flex font-sans">
      <PetugasNav />

      <div className="flex-1 flex flex-col md:ml-64 w-full relative">
        {/* HEADER */}
        <div className="sticky top-0 z-40 bg-[#2F56A6] text-white px-6 py-4 md:py-5 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-full border-[2px] border-white/30 bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <User size={22} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <p className="font-bold text-[16px] md:text-[17px] leading-tight tracking-wide">{namaPetugas}</p>
              <p className="text-[12px] md:text-[13px] text-blue-100 mt-0.5 font-medium">Selamat Datang</p>
            </div>
          </div>
          <div className="flex gap-2 md:gap-4 text-white items-center">
            <NotificationBell customerIdOverride="PETUGAS" />

            <div className="relative" ref={settingsRef}>
              <div 
                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                className="cursor-pointer hover:bg-white/10 p-2.5 rounded-full transition-colors"
              >
                <Settings size={22} strokeWidth={2} />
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

        <div className="p-6 md:p-8 max-w-5xl mx-auto w-full">
          <h2 className="text-[24px] md:text-[28px] font-bold text-[#1A1A1A] mb-6 tracking-tight">Dashboard</h2>

          {/* CARD SUMMARY */}
          <div className="grid grid-cols-3 gap-3 md:gap-5 mb-10">
            <Card className="p-4 md:p-5 bg-red-50 border-l-[4px] border-l-red-500 rounded-[16px] border-transparent shadow-sm">
              <div className="bg-[#FDE8E8] w-fit px-3 py-1 rounded-md mb-3">
                <p className="text-[11px] md:text-[13px] font-bold text-red-600">Belum diproses</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A]">{counts.belum} <span className="text-[16px] font-bold text-gray-400">po</span></p>
            </Card>

            <Card className="p-4 md:p-5 bg-orange-50 border-l-[4px] border-l-[#F59E0B] rounded-[16px] border-transparent shadow-sm">
              <div className="bg-[#FEF3C7] w-fit px-3 py-1 rounded-md mb-3">
                <p className="text-[11px] md:text-[13px] font-bold text-[#D97706]">Diproses</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A]">{counts.diproses} <span className="text-[16px] font-bold text-gray-400">po</span></p>
            </Card>

            <Card className="p-4 md:p-5 bg-green-50 border-l-[4px] border-l-[#10B981] rounded-[16px] border-transparent shadow-sm">
              <div className="bg-[#D1FAE5] w-fit px-3 py-1 rounded-md mb-3">
                <p className="text-[11px] md:text-[13px] font-bold text-[#059669]">Selesai</p>
              </div>
              <p className="text-[24px] md:text-[32px] font-black text-[#1A1A1A]">{counts.selesai} <span className="text-[16px] font-bold text-gray-400">po</span></p>
            </Card>
          </div>

          {/* =========================================
              ANTREAN (BELUM DIPROSES) - TERATAS
          ========================================= */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4 md:mb-5">
              <h3 className="font-bold text-[18px] md:text-[20px] text-[#1A1A1A]">Antrean Baru</h3>
              <span onClick={() => navigate({ to: "/petugas/daftar_barang" })} className="text-[13px] font-bold text-[#2F56A6] hover:underline cursor-pointer">Lihat lengkap</span>
            </div>
            <div className="flex flex-col gap-3.5">
              {belumList.length > 0 ? belumList.map((item, i) => (
                <div key={i} className="grid grid-cols-[1.2fr_1.5fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center rounded-[20px] p-4 bg-white shadow-sm border border-gray-100">
                  <div className="border-r border-gray-100 pr-4">
                    <p className="font-bold text-[16px] md:text-[18px]">{item.qty}</p>
                    <p className="text-[13px] font-bold text-gray-500 mt-1">{item.name}</p>
                  </div>
                  <div className="px-4 border-r border-gray-100">
                    <p className="text-[13px] font-bold">Cucian</p>
                    <p className="text-[11px] md:text-[13px] text-gray-500 line-clamp-1">{item.desc}</p>
                  </div>
                  <div className="flex justify-end pl-4">
                    <div className="bg-gray-100 text-gray-600 text-[11px] md:text-[12px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span> Belum diproses
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-6 text-gray-400 text-[14px]">Tidak ada antrean baru.</div>
              )}
            </div>
          </div>

          {/* DAFTAR BARANG DIPROSES */}
          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[18px] md:text-[20px]">Sedang Dikerjakan</h3>
              <span onClick={() => navigate({ to: "/petugas/daftar_barang" })} className="text-[13px] font-bold text-[#2F56A6] cursor-pointer">Lihat lengkap</span>
            </div>
            <div className="flex flex-col gap-3.5">
              {diproses.length > 0 ? diproses.map((item, i) => (
                <div key={i} className="grid grid-cols-[1.2fr_1.5fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center rounded-[20px] p-4 bg-white shadow-sm border border-gray-100">
                  <div className="border-r border-gray-100 pr-4">
                    <p className="font-bold text-[16px] md:text-[18px]">{item.qty}</p>
                    <p className="text-[13px] font-bold text-gray-500 mt-1">{item.name}</p>
                  </div>
                  <div className="px-4 border-r border-gray-100">
                    <p className="text-[13px] font-bold">Cucian</p>
                    <p className="text-[11px] md:text-[13px] text-gray-500 line-clamp-1">{item.desc}</p>
                  </div>
                  <div className="flex justify-end pl-4">
                    <div className="bg-[#FEF3C7] text-[#D97706] text-[11px] px-3 py-1.5 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#F59E0B] rounded-full"></span> Diproses
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-6 text-gray-400 text-[14px]">Belum ada barang yang dikerjakan.</div>
              )}
            </div>
          </div>

          {/* DAFTAR BARANG SELESAI */}
          <div className="pb-32 md:pb-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[18px] md:text-[20px]">Baru Selesai</h3>
              <span onClick={() => navigate({ to: "/petugas/daftar_barang" })} className="text-[13px] font-bold text-[#2F56A6] cursor-pointer">Lihat lengkap</span>
            </div>
            <div className="flex flex-col gap-3.5">
              {selesai.length > 0 ? selesai.map((item, i) => (
                <div key={i} className="grid grid-cols-[1.2fr_1.5fr_1fr] md:grid-cols-[1fr_2fr_1fr] items-center rounded-[20px] p-4 bg-white shadow-sm border border-gray-100">
                  <div className="border-r border-gray-100 pr-4">
                    <p className="font-bold text-[16px] md:text-[18px]">{item.qty}</p>
                    <p className="text-[13px] font-bold text-gray-500 mt-1">{item.name}</p>
                  </div>
                  <div className="px-4 border-r border-gray-100">
                    <p className="text-[13px] font-bold">Cucian</p>
                    <p className="text-[11px] md:text-[13px] text-gray-500 line-clamp-1">{item.desc}</p>
                  </div>
                  <div className="flex justify-end pl-4">
                    <div className="bg-[#D1FAE5] text-[#059669] text-[11px] px-3 py-1.5 rounded-full flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></span> Selesai
                    </div>
                  </div>
                </div>
              )) : (
                <div className="text-center py-6 text-gray-400 text-[14px]">Belum ada barang yang selesai.</div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
