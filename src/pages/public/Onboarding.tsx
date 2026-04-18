import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";

type Slide = {
  title: string;
  desc: string;
  image: string;
};

const slides: Slide[] = [
  {
    title: "Selamat Datang di\nPrisma Laundry",
    desc: "Kami menghadirkan layanan laundry jeans dengan standar kualitas tinggi, menjaga konsistensi warna, detail motif, dan hasil akhir yang rapi dengan harga yang tetap bersaing.",
    image: "/images/celana-2.jpeg",
  },
  {
    title: "Perawatan Jeans\nLebih Profesional",
    desc: "Teknologi pencucian khusus menjaga warna denim tetap tajam serta tekstur kain tetap nyaman digunakan.",
    image: "/images/celana-1.webp",
  },
  {
    title: "Cepat, Rapi\nDan Terpercaya",
    desc: "Proses pengerjaan cepat dengan hasil akhir yang rapi sehingga jeans favorit Anda tetap terlihat seperti baru.",
    image: "/images/celana-3.jpg",
  },
];

export default function Onboarding() {
  const [index, setIndex] = useState<number>(0);

  const bgBlue = "#2b509d";
  const darkDot = "#142446";

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#2b509d] selection:bg-white selection:text-[#2b509d] overflow-hidden">
      
      {/* 1. IMAGE AREA (Tinggi dikembalikan ke aslinya: 60vh) */}
      <div className="relative w-full md:w-1/2 h-[60vh] md:h-screen overflow-hidden bg-[#1a2e59]">
        {slides.map((s, i) => (
          <div
            key={i}
            className={`absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out ${
              i === index
                ? "opacity-100 scale-105 z-10"
                : "opacity-0 scale-100 z-0"
            }`}
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10 pointer-events-none" />

        {/* REVISI: FRAME LOGO DIPERBAIKI */}
        {/* Menggunakan left-1/2 dan -translate-x-1/2 agar presisi di tengah, ditambah w-max agar tidak terpotong */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 md:top-12 md:left-12 md:translate-x-0 bg-white/95 backdrop-blur-sm rounded-full px-4 py-2.5 md:px-5 md:py-2.5 flex items-center shadow-2xl z-20 w-max">
          <img src="/images/Logo-PL.png" alt="Logo" className="w-12 h-auto mr-2 md:mr-0 md:w-18 md:h-20" />
          <span className="text-[16px] md:text-[20px] font-bold text-gray-800 tracking-tight">
            Prisma Laundry
          </span>
        </div>

        <div className="absolute bottom-[-2px] left-0 right-0 w-full z-20 md:hidden pointer-events-none">
          <svg
            viewBox="0 0 1440 220"
            className="w-full h-auto"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,96 C280,180 500,60 720,90 C1000,120 1200,180 1440,110 L1440,225 L0,225 Z"
              fill={bgBlue}
            />
          </svg>
        </div>
      </div>

      {/* 2. CONTENT AREA */}
      {/* Margin vertikal di HP (py, mt) sedikit dirapatkan agar tombol login muat di layar tanpa merubah tinggi gambar */}
      <div className="flex-1 flex flex-col justify-center items-center md:items-start text-center md:text-left px-8 md:px-16 lg:px-24 py-4 md:py-12 text-white z-20 relative">
        <div className="max-w-[420px] w-full flex flex-col items-center md:items-start mt-[-10px] md:mt-0">
          <div className="grid grid-cols-1 grid-rows-1 w-full">
            {slides.map((s, i) => {
              let positionClass = "";

              if (i === index) {
                positionClass = "opacity-100 translate-x-0 blur-none z-10";
              } else if (i === (index - 1 + slides.length) % slides.length) {
                positionClass =
                  "opacity-0 -translate-x-16 blur-[2px] -z-10 pointer-events-none";
              } else {
                positionClass =
                  "opacity-0 translate-x-16 blur-[2px] -z-10 pointer-events-none";
              }

              return (
                <div
                  key={i}
                  className={`col-start-1 row-start-1 flex flex-col items-center md:items-start transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] ${positionClass}`}
                >
                  <h1 className="text-[26px] md:text-4xl lg:text-[42px] font-bold leading-tight whitespace-pre-line tracking-wide">
                    {s.title}
                  </h1>
                  <p className="mt-3 md:mt-5 text-[14px] md:text-[16px] text-white/90 leading-[1.7] font-medium px-2 md:px-0">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* DOT INDICATOR */}
          <div className="flex justify-center md:justify-start items-center gap-2.5 mt-5 md:mt-10 w-full z-20 relative">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`rounded-full transition-all duration-700 ease-in-out ${
                  i === index
                    ? "w-9 h-2.5 shadow-sm"
                    : "w-2.5 h-2.5 bg-white/70 hover:bg-white cursor-pointer"
                }`}
                style={{ backgroundColor: i === index ? darkDot : undefined }}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          {/* LOGIN BUTTON */}
          <div className="mt-8 md:mt-12 w-full z-20 relative">
            <Button
              asChild
              className="w-full h-[52px] rounded-full text-[#2b509d] bg-white hover:bg-[#f8f9fa] hover:-translate-y-1 hover:shadow-xl active:scale-[0.97] transition-all duration-300 ease-out text-[16px] font-bold shadow-lg"
            >
              <Link to="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}