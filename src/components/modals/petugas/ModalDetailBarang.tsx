import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ClipboardList, CheckCircle2, PlayCircle, XCircle } from "lucide-react"

interface ModalDetailBarangProps {
  isOpen: boolean
  onClose: () => void
  itemData: any
  onUpdateStatus?: () => void
  onShowToast?: (message: string, type: 'success' | 'error') => void
}

export function ModalDetailBarang({ isOpen, onClose, itemData, onUpdateStatus, onShowToast }: ModalDetailBarangProps) {
  if (!itemData) return null;
  const rincianList = itemData.keteranganList || [];

  const handleUpdateStatus = async (newStatus: string) => {
    try {
      const response = await fetch(`https://prisma-backend-production-8869.up.railway.app/api/v1/status-barang/${itemData.id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        if (onShowToast) onShowToast(`Status berhasil diubah menjadi ${newStatus}!`, 'success');
        if (onUpdateStatus) onUpdateStatus();
        onClose();
      } else {
        const errorData = await response.json();
        if (onShowToast) onShowToast(`Gagal mengubah status: ${errorData.error || "Server error"}`, 'error');
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
      if (onShowToast) onShowToast("Gagal terhubung ke server.", "error");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#F4F7FC] sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-6 rounded-[32px] border-none shadow-2xl [&>button]:hidden">
        
        {/* BADGE TITLE */}
        <div className="flex justify-center -mt-2 mb-2">
          <div className="bg-[#2F56A6] text-white flex items-center gap-2.5 px-6 py-3 rounded-xl shadow-md">
            <ClipboardList size={20} strokeWidth={2.5} />
            <span className="font-bold text-[17px] tracking-wide">Detail Cucian</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Customer</label>
            <Input 
              readOnly 
              value={itemData.customer} 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-bold focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Tukang Jahit</label>
            <Input 
              readOnly 
              value={itemData.tukangJahit || "-"} 
              className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-bold focus-visible:ring-0 shadow-sm pointer-events-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Total PO</label>
              <Input 
                readOnly 
                value={itemData.qty} 
                className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-bold focus-visible:ring-0 shadow-sm pointer-events-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Kode/PO</label>
              <Input 
                readOnly 
                value={itemData.code || "-"} 
                className="h-[48px] rounded-[14px] bg-[#E3E3E3] border-[#B0B0B0] text-[#555555] font-bold focus-visible:ring-0 shadow-sm pointer-events-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-1">
            <label className="text-[#1A1A1A] font-bold text-[15px] ml-1">Rincian Pekerjaan</label>
            
            <div className="flex flex-col gap-2.5 bg-white p-4 rounded-[16px] border border-gray-100 shadow-sm">
              {rincianList.length > 0 ? (
                rincianList.map((cucian: any, index: number) => (
                  <div key={index} className={`flex justify-between items-center ${index !== rincianList.length - 1 ? 'border-b border-gray-100 pb-2.5' : ''}`}>
                    <span className="font-extrabold text-[#1A1A1A] text-[15px]">{cucian.qty}</span>
                    <span className="font-medium text-gray-500 text-[14px]">{cucian.type}</span>
                  </div>
                ))
              ) : (
                <div className="text-center py-2 text-gray-400 font-medium text-[13px]">
                  Tidak ada rincian pekerjaan.
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8 pt-2">
          {itemData.status !== "Selesai" ? (
            <>
              <Button 
                onClick={onClose}
                className="w-1/2 h-[52px] bg-[#E3E3E3] hover:bg-[#D4D4D4] text-[#555555] rounded-xl font-bold text-[15px] shadow-sm transition-all active:scale-95"
              >
                Kembali
              </Button>
              {itemData.status === "Belum diproses" && (
                <Button 
                  onClick={() => handleUpdateStatus("Diproses")}
                  className="w-1/2 h-[52px] bg-[#3B82F6] hover:bg-[#2563EB] text-white rounded-xl font-bold text-[15px] shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <PlayCircle size={18} strokeWidth={2.5} />
                  Proses
                </Button>
              )}
              {itemData.status === "Sedang diproses" && (
                <Button 
                  onClick={() => handleUpdateStatus("Selesai")}
                  className="w-1/2 h-[52px] bg-[#10B981] hover:bg-[#059669] text-white rounded-xl font-bold text-[15px] shadow-md transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <CheckCircle2 size={18} strokeWidth={2.5} />
                  Selesai
                </Button>
              )}
            </>
          ) : (
            <Button 
              onClick={onClose}
              className="w-full h-[52px] bg-[#E3E3E3] hover:bg-[#D4D4D4] text-[#555555] rounded-xl font-bold text-[15px] shadow-sm transition-all active:scale-95"
            >
              Kembali
            </Button>
          )}
        </div>

      </DialogContent>
    </Dialog>
  )
}
