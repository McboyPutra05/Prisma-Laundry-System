import { useEffect } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
  duration?: number;
}

export function Toast({ message, type, onClose, duration = 2500 }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed top-5 right-5 z-[9999] bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100/80 p-4 min-w-[320px] max-w-[400px] flex items-start gap-3 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
      <style>{`
        @keyframes shrinkBar {
          from { width: 100%; }
          to { width: 0%; }
        }
        .animate-shrink {
          animation: shrinkBar ${duration}ms linear forwards;
        }
      `}</style>
      
      {type === 'success' ? (
        <CheckCircle2 className="text-[#10B981] flex-shrink-0 mt-0.5" size={20} strokeWidth={2.5} />
      ) : (
        <XCircle className="text-[#EF4444] flex-shrink-0 mt-0.5" size={20} strokeWidth={2.5} />
      )}
      
      <div className="flex-1 flex flex-col pr-2">
        <span className="text-[#1A1A1A] font-bold text-[14px] leading-tight">
          {type === 'success' ? 'Berhasil' : 'Gagal'}
        </span>
        <span className="text-gray-500 text-[13px] mt-0.5 leading-snug">
          {message}
        </span>
      </div>
      
      {/* Progress Bar Countdown */}
      <div className="absolute bottom-0 left-0 w-full h-[4px] bg-gray-50">
        <div 
          className={`h-full animate-shrink ${type === 'success' ? 'bg-[#10B981]' : 'bg-[#EF4444]'}`}
        />
      </div>
    </div>
  );
}
