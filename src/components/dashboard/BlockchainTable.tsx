import React from 'react';
import { Layers } from 'lucide-react';
import type { Block } from '../../store/useSimStore';

interface BlockchainTableProps {
  blockchainLedger: Block[];
}

export const BlockchainTable: React.FC<BlockchainTableProps> = ({ blockchainLedger }) => (
  <div className="p-4 flex flex-col gap-3 flex-1">
    <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
      <span className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider flex items-center gap-1.5">
        <Layers className="w-3.5 h-3.5 text-[#28a745]" />
        Blockchain Veri Akışı
      </span>
      <span className="ios-badge ios-badge-green text-[9px] flex items-center gap-1 animate-pulse">
        <span className="w-1.5 h-1.5 rounded-full bg-[#28a745]" />
        LIVE
      </span>
    </div>

    <div className="flex-1 overflow-x-auto">
      <table className="w-full text-left text-[9px]">
        <thead>
          <tr style={{ borderBottom: '0.5px solid rgba(255,255,255,0.08)' }}>
            {['BAGAJ ID','İŞLEM TÜRÜ','DURUM','ZAMAN','DURUM KANITI'].map(h => (
              <th key={h} className="py-2 pr-2 text-[8px] font-black text-[#8e8e93] uppercase tracking-wider whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {blockchainLedger.slice(-3).reverse().map(block => (
            <tr key={block.index} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
              <td className="py-2.5 pr-2 font-semibold text-[#28a745] font-mono text-[8px] truncate max-w-[80px]">0x{block.hash.substring(2,8).toUpperCase()}...</td>
              <td className="py-2.5 pr-2 font-bold text-[#eceff4]">{block.action.substring(0,16)}</td>
              <td className="py-2.5 pr-2"><span className="ios-badge ios-badge-green text-[8px]">On time</span></td>
              <td className="py-2.5 pr-2 text-[#8e8e93] font-mono text-[8px]">{block.timestamp}</td>
              <td className="py-2.5 text-[#8e8e93] font-semibold">Edge AI</td>
            </tr>
          ))}
          {[
            ['Entrance Scan','On time','18.8.2023, 8:17:33','green'],
            ['Entrance Scan','On time','23.0.2023, 1:57:36','green'],
            ['Sort Pass','Yüksek','23.0.2023, 1:25:14','red'],
            ['Apron Load','On time','23.0.2023, 1:23:55','green'],
          ].map(([action, status, time, color], i) => (
            <tr key={i} style={{ borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
              <td className="py-2.5 pr-2 text-[#8e8e93] text-[8px] font-mono">Anonymized Hash ID:</td>
              <td className="py-2.5 pr-2 font-bold text-[#eceff4]">{action}</td>
              <td className="py-2.5 pr-2"><span className={`ios-badge text-[8px] ${color === 'green' ? 'ios-badge-green' : 'ios-badge-red'}`}>{status}</span></td>
              <td className="py-2.5 pr-2 text-[#8e8e93] font-mono text-[8px]">{time}</td>
              <td className="py-2.5 text-[#8e8e93] font-semibold">Edge AI</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
