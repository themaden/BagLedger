import React, { useState } from 'react';
import { Plus, Minus, Maximize2 } from 'lucide-react';
import type { BaggageStatusType, BaggageDetails } from '../../store/useSimStore';

interface AirportMapProps {
  baggageStatus: BaggageStatusType;
  baggageDetails: BaggageDetails;
}

const getSuitcaseMapPosition = (status: BaggageStatusType) => {
  switch (status) {
    case 'CHECKIN':    return { x: 195, y: 155, label: 'Check-in Kontuarı' };
    case 'XRAY_SCAN':  return { x: 300, y: 140, label: 'Giriş Tüneli T1' };
    case 'LOADING':    return { x: 440, y: 175, label: 'Giriş Tüneli T1' };
    case 'IN_TRANSIT': return { x: 575, y: 135, label: 'Convens Tüneli T2' };
    case 'ARRIVED':    return { x: 490, y: 90,  label: 'Çiriş Tüneli T2' };
    case 'DELIVERED':  return { x: 380, y: 105, label: 'Çıkış Tüneli T1' };
    default: return null;
  }
};

export const AirportMap: React.FC<AirportMapProps> = ({ baggageStatus, baggageDetails }) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const currentPos = getSuitcaseMapPosition(baggageStatus);

  return (
    <div
      className="flex-1 rounded-xl relative overflow-hidden flex items-center justify-center"
      style={{ background: '#0d1117', minHeight: '280px', border: '0.5px solid rgba(255,255,255,0.06)' }}
    >
      <div className="absolute inset-0 hologram-grid pointer-events-none opacity-100" />
      <svg
        viewBox="0 0 800 400"
        className="w-full h-full"
        style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease' }}
      >
        <path d="M 50 200 L 750 200" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="8,6" />
        <path d="M 150 180 L 150 120 L 250 120 L 300 80 L 500 80 L 550 120 L 650 120 L 650 180 Z" fill="#161b22" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M 200 120 L 200 40 M 350 80 L 350 30 M 450 80 L 450 30 M 600 120 L 600 40" stroke="#94a3b8" strokeWidth="1.5" />
        <path d="M 195 155 C 220 150 240 120 280 135 S 330 160 380 140 T 440 175 C 490 170 520 120 575 135 S 520 70 490 90 T 380 105 T 195 155" fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,3" />
        {baggageStatus !== 'IDLE' && (
          <path d="M 195 155 C 220 150 240 120 280 135 S 330 160 380 140 T 440 175 C 490 170 520 120 575 135 S 520 70 490 90 T 380 105 T 195 155" fill="none" stroke="#007aff" strokeWidth="2" strokeOpacity="0.35" />
        )}
        <g fill="#64748b" fontSize="8" fontWeight="700" textAnchor="middle">
          <text x="200" y="28">APRON TÜNELİ T1</text>
          <text x="350" y="20">GİRİŞ TÜNELİ T1</text>
          <text x="450" y="20">ÇIKIŞ TÜNELİ T2</text>
          <text x="600" y="28">CONVENS TÜNELİ T2</text>
          <text x="240" y="112" fill="#94a3b8">GİRİŞ TÜNELİ T1</text>
          <text x="440" y="158" fill="#94a3b8">GİRİŞ TÜNELİ T1</text>
          <text x="490" y="76" fill="#94a3b8">ÇİRİŞ TÜNELİ T2</text>
          <text x="380" y="116" fill="#94a3b8">ÇIKIŞ TÜNELİ T1</text>
          <text x="180" y="172" fill="#94a3b8">Check-in</text>
          <text x="620" y="172" fill="#94a3b8">Apron</text>
        </g>
        <g>
          <circle cx="340" cy="150" r="4" fill="#e30613" />
          <circle cx="430" cy="145" r="4" fill="#007aff" />
          <circle cx="510" cy="140" r="4" fill="#28a745" />
          <circle cx="280" cy="135" r="4" fill="#f59e0b" />
          <circle cx="480" cy="110" r="4" fill="#f59e0b" />
        </g>
        {baggageStatus !== 'IDLE' && currentPos && (
          <g>
            <circle cx={currentPos.x} cy={currentPos.y} r="10" fill="#e30613" fillOpacity="0.2" className="animate-ping" />
            <circle cx={currentPos.x} cy={currentPos.y} r="6" fill="#e30613" stroke="#ffffff" strokeWidth="2" />
          </g>
        )}
      </svg>

      {baggageStatus !== 'IDLE' && currentPos && (
        <div
          className="absolute text-[8px] font-black text-white px-2 py-0.5 rounded-full pointer-events-none transition-all duration-300"
          style={{
            left: `${(currentPos.x / 800) * 100}%`,
            top: `${(currentPos.y / 400) * 100 - 12}%`,
            transform: 'translate(-50%,-100%)',
            background: '#e30613',
            boxShadow: '0 2px 8px rgba(227,6,19,0.30)',
          }}
        >
          {baggageDetails.id} — {currentPos.label}
        </div>
      )}

      <div className="absolute bottom-3 left-3 flex flex-col gap-1" style={{ background: 'rgba(22,27,34,0.85)', borderRadius: '10px', border: '0.5px solid rgba(255,255,255,0.08)', padding: '4px', backdropFilter: 'blur(8px)' }}>
        <button onClick={() => setZoomLevel(p => Math.min(p + 0.25, 2.5))} className="p-1 rounded-lg cursor-pointer hover:bg-[#1a1f27] text-[#eceff4] transition-colors">
          <Plus className="w-3.5 h-3.5" />
        </button>
        <button onClick={() => setZoomLevel(p => Math.max(p - 0.25, 0.75))} className="p-1 rounded-lg cursor-pointer hover:bg-[#1a1f27] text-[#eceff4] transition-colors">
          <Minus className="w-3.5 h-3.5" />
        </button>
      </div>
      <button className="absolute bottom-3 right-3 p-1.5 rounded-lg cursor-pointer text-[#8e8e93] hover:text-[#eceff4] transition-colors" style={{ background: 'rgba(255,255,255,0.9)', border: '0.5px solid rgba(255,255,255,0.08)' }}>
        <Maximize2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
