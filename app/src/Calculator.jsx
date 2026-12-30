import { useState } from 'react';

export default function Calculator() {
  const [roomCount, setRoomCount] = useState(3);
  const [paintType, setPaintType] = useState('standard'); // standard, premium, silinebilir
  const [includeCeiling, setIncludeCeiling] = useState(true);

  // Simple pricing algorithm
  const basePricePerRoom = 2500;
  const multipliers = {
    standard: 1,
    premium: 1.35,
    silinebilir: 1.5,
  };
  
  const ceilingCost = includeCeiling ? roomCount * 600 : 0;
  const estimatedCost = Math.round(roomCount * basePricePerRoom * multipliers[paintType] + ceilingCost);

  return (
    <div className="rounded-2xl bg-white/10 p-6 backdrop-blur-md border border-white/20 text-white shadow-2xl">
      <h3 className="text-xl font-semibold mb-4 text-orange-400">Hızlı Boya Maliyet Hesaplama</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Oda Sayısı ({roomCount} Oda)</label>
          <input 
            type="range" 
            min="1" 
            max="10" 
            value={roomCount} 
            onChange={(e) => setRoomCount(Number(e.target.value))}
            className="w-full accent-orange-500 cursor-pointer"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Boya Kalitesi / Türü</label>
          <select 
            value={paintType} 
            onChange={(e) => setPaintType(e.target.value)}
            className="w-full rounded-lg bg-slate-900/80 border border-slate-700 px-3 py-2 text-white outline-none focus:border-orange-500"
          >
            <option value="standard">Standart Akrilik Boya</option>
            <option value="premium">1. Sınıf Mat / Sedef Boya</option>
            <option value="silinebilir">Tam Silinebilir Premium Boya</option>
          </select>
        </div>

        <div className="flex items-center gap-3">
          <input 
            type="checkbox" 
            id="ceiling" 
            checked={includeCeiling} 
            onChange={(e) => setIncludeCeiling(e.target.checked)}
            className="w-4 h-4 rounded accent-orange-500 cursor-pointer"
          />
          <label htmlFor="ceiling" className="text-sm cursor-pointer select-none">Tavan Boyama Dahil Edilsin</label>
        </div>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-300 block">Tahmini Bütçe Aralığı</span>
            <p className="text-[10px] text-slate-400 mt-1 italic leading-tight">* Bu bir örnek tahmindir, kesin fiyat keşiften sonra belirlenir.</p>
            <span className="text-2xl font-bold text-orange-400">~{estimatedCost.toLocaleString('tr-TR')} ₺</span>
          </div>
          <a 
            href="#iletisim" 
            className="rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 transition shadow-lg shadow-orange-600/30"
          >
            Hemen Teklif Al
          </a>
        </div>
      </div>
    </div>
  );
}
