import React from 'react';
import { Video, Wifi } from 'lucide-react';

export const EdgeHardwareTable: React.FC = () => (
  <div className="p-4 flex flex-col gap-3">
    <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
      <span className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider">EDGE DONANIM VE YAZILIM DURUMU</span>
      <button className="text-[#8e8e93] hover:text-[#eceff4] transition-colors text-lg font-black leading-none cursor-pointer">…</button>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-[10px]">
        <thead>
          <tr style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
            {['TÜNEL ID','STATUS','KAMERAR','SENSOR OLAGU','BLOCKCHAIN NODE'].map(h => (
              <th key={h} className="py-2.5 pr-4 text-[8px] font-black text-[#8e8e93] uppercase tracking-wider">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { name: 'TUNEL UNITT 1', iconType: 'wifi', nodeExtra: ' (Barlan)' },
            { name: 'TUNEL UNITT 2', iconType: 'video', nodeExtra: '' },
            { name: 'CAMER UNITT 3', iconType: 'wifi', nodeExtra: '' },
            { name: 'SENSOR UNIT 4', iconType: 'wifi', nodeExtra: '' },
          ].map((row, i) => (
            <tr key={i} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
              <td className="py-3 pr-4 font-black text-[#eceff4]">{row.name}</td>
              <td className="py-3 pr-4">
                <span className="flex items-center gap-1.5 font-semibold" style={{ color: '#28a745' }}>
                  <span className="w-2 h-2 rounded-full bg-[#28a745]" />
                  Status
                </span>
              </td>
              <td className="py-3 pr-4 text-[#8e8e93]">
                {row.iconType === 'video' ? <Video className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
              </td>
              <td className="py-3 pr-4 font-bold" style={{ color: '#007aff' }}>Yazılım</td>
              <td className="py-3 text-[#8e8e93] font-mono">Blockchain Node{row.nodeExtra}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
