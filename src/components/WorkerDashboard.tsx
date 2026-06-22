import React, { useState } from 'react';
import { useSimStore } from '../store/useSimStore';
import { ThreeBaggage } from './ThreeBaggage';
import {
  AlertTriangle, Camera, Bell, ChevronDown, Info,
  Home, Briefcase, User, Layout, Settings, LogOut
} from 'lucide-react';
import { AirportMap } from './dashboard/AirportMap';
import { WebcamPanel } from './dashboard/WebcamPanel';
import { BlockchainTable } from './dashboard/BlockchainTable';
import { EdgeHardwareTable } from './dashboard/EdgeHardwareTable';

const Stat: React.FC<{ label: string; value: React.ReactNode; sub?: string }> = ({ label, value, sub }) => (
  <div className="flex flex-col gap-0.5 p-3 rounded-2xl" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
    <span className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: '#8e8e93' }}>{label}</span>
    <span className="text-2xl font-black leading-none mt-1" style={{ color: '#e8eaed' }}>{value}</span>
    {sub && <span className="text-[9px] font-medium mt-1" style={{ color: '#8e8e93' }}>{sub}</span>}
  </div>
);

const SideIcon: React.FC<{ icon: React.ElementType; active?: boolean; onClick?: () => void }> = ({ icon: Icon, active, onClick }) => {
  const IconComp = Icon as React.FC<{ className?: string }>;
  return (
    <button onClick={onClick} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer" style={{ background: active ? 'rgba(227,6,19,0.08)' : 'transparent', color: active ? '#e30613' : '#8e8e93', borderLeft: active ? '2.5px solid #e30613' : '2.5px solid transparent' }}>
      <IconComp className="w-5 h-5" />
    </button>
  );
};

const card: React.CSSProperties = {
  background: '#161b22',
  borderRadius: '16px',
  border: '0.5px solid rgba(255,255,255,0.05)',
  boxShadow: '0px 2px 8px rgba(0,0,0,0.25)',
};

export const WorkerDashboard: React.FC = () => {
  const {
    baggageStatus, baggageDetails, blockchainLedger,
    delayAlertActive, isWebcamActive, isWebcamScanning,
    setWebcamActive, setWebcamScanning,
  } = useSimStore();

  const [activeTab, setActiveTab] = useState<'MAP' | 'WEBCAM'>('MAP');

  return (
    <div
      className="w-full flex overflow-hidden font-sans relative text-[#eceff4]"
      style={{ background: '#0d1117', borderRadius: '20px', border: '0.5px solid rgba(255,255,255,0.06)', boxShadow: '0 4px 24px rgba(255,255,255,0.06)', minHeight: '900px' }}
    >
      {/* Left Sidebar */}
      <div className="w-14 flex flex-col items-center py-4 justify-between shrink-0" style={{ background: '#161b22', borderRight: '0.5px solid rgba(255,255,255,0.06)' }}>
        <div className="flex flex-col items-center gap-1 w-full">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-white text-[10px] tracking-wider mb-4 shadow-md" style={{ background: 'linear-gradient(145deg,#e30613,#900008)', boxShadow: '0 3px 10px rgba(227,6,19,0.30)' }}>BLG</div>
          <SideIcon icon={Home} />
          <SideIcon icon={Briefcase} active />
          <SideIcon icon={User} />
          <SideIcon icon={Layout} />
          <SideIcon icon={Settings} />
        </div>
        <SideIcon icon={LogOut} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top Header */}
        <div className="px-5 py-3.5 flex items-center justify-between shrink-0" style={{ background: '#161b22', borderBottom: '0.5px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#28a745]" style={{ boxShadow: '0 0 0 3px rgba(40,167,69,0.15)' }} />
            <span className="text-[12px] font-black tracking-wider text-[#eceff4]">TKBLG</span>
            <span className="ios-badge ios-badge-green text-[9px]">ONLINE</span>
          </div>
          <h2 className="text-[11px] font-black tracking-widest text-[#eceff4] uppercase">AKILLI BAGAJ İZLEME VE ANALİTİK KONTROL PANELİ</h2>
          <div className="flex items-center gap-3">
            <div className="relative cursor-pointer">
              <Bell className="w-5 h-5 text-[#8e8e93]" />
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[8px] font-black text-white rounded-full flex items-center justify-center" style={{ background: '#e30613' }}>1</span>
            </div>
            <div className="flex items-center gap-1.5 pl-3" style={{ borderLeft: '0.5px solid rgba(255,255,255,0.08)' }}>
              <div className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black text-white" style={{ background: '#e30613' }}>✈</div>
              <span className="text-[9px] font-black tracking-widest text-[#eceff4] uppercase">BAGLEDGER</span>
            </div>
          </div>
        </div>

        {/* Sub-header / Tabs */}
        <div className="px-5 py-2 flex items-center justify-between text-[10px] font-bold shrink-0" style={{ background: 'rgba(22,27,34,0.80)', borderBottom: '0.5px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-1.5">
            {['GLOBAL', 'TÜM İSTASYONLAR', 'İSTANBUL HAVALİMANI (IST)'].map((t, i) => (
              <button key={t} className="px-3 py-1.5 rounded-lg text-[9px] font-bold cursor-pointer transition-all" style={{ background: i === 1 ? 'rgba(255,255,255,0.10)' : 'transparent', color: i === 1 ? '#eceff4' : '#8b949e', border: i === 1 ? '0.5px solid rgba(255,255,255,0.08)' : 'none', boxShadow: i === 1 ? '0 1px 3px rgba(255,255,255,0.06)' : 'none' }}>
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-semibold text-[#8e8e93]">İşlem Filtre</span>
            <div className="px-2.5 py-1 rounded-lg text-[9px] font-bold text-[#eceff4] flex items-center gap-1.5 cursor-pointer" style={{ background: '#161b22', border: '0.5px solid rgba(255,255,255,0.08)' }}>
              <span>İSTANBUL HAVALİMANI (IST)</span>
              <ChevronDown className="w-3 h-3 text-[#8e8e93]" />
            </div>
          </div>
        </div>

        {/* Scrollable Dashboard Grid */}
        <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto" style={{ background: '#0d1117' }}>

          {/* ROW 1: Metrics | Airport Map | Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

            {/* 1.1 Canlı Durum */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <div className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider ios-section-header">Canlı Durum ve Metrikler</div>
              <Stat label="TÜNEL GEÇİŞLERİ" value={<span style={{ color: '#28a745' }}>{baggageStatus !== 'IDLE' ? '136' : '0'}</span>} sub="Tünel Geçişleri" />

              <div className="p-3 rounded-2xl flex items-center justify-between gap-2" style={{ background: '#161b22', border: '0.5px solid rgba(255,255,255,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.25)' }}>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8e8e93]">HASAR TESPİT ORANI</span>
                  <span className="text-[11px] font-bold text-[#eceff4]">Sistem Genel Hasar</span>
                  <span className="text-[9px] text-[#8e8e93]">Oran dengeli</span>
                </div>
                <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#28a745" strokeWidth="6" strokeDasharray="125" strokeDashoffset="37" />
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray="125" strokeDashoffset="100" />
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#e30613" strokeWidth="6" strokeDasharray="125" strokeDashoffset="112" />
                  </svg>
                  <span className="absolute text-[10px] font-black text-[#eceff4]">70%</span>
                </div>
              </div>

              <Stat label="GECİKME UYARILARI" value={<span style={{ color: delayAlertActive ? '#e30613' : '#eceff4' }}>{delayAlertActive ? '2' : '0'}</span>} />

              <div className="p-3 rounded-2xl flex flex-col gap-3" style={{ background: '#161b22', border: '0.5px solid rgba(255,255,255,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.25)' }}>
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8e8e93]">SİSTEM SAĞLIĞI</span>
                {([['Edge AI', 99, '#28a745'], ['Blockchain', 90, '#007aff']] as [string, number, string][]).map(([label, pct, color]) => (
                  <div key={label as string} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[9px] font-semibold">
                      <span className="text-[#eceff4]">{label}</span>
                      <span style={{ color: color as string }}>{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color as string }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 1.2 Airport Map */}
            <div className="lg:col-span-6 flex flex-col" style={card}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#007aff,#34aadc)' }} />
              <div className="flex-1 p-4 flex flex-col">
                <div className="flex items-center justify-between mb-3" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider">Havalimanı Haritası ve Bagaj Akışı</span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { label: 'Harita Görünümü', id: 'MAP' as const },
                      { label: 'Kamera AI Tarayıcı', id: 'WEBCAM' as const, icon: Camera },
                    ].map(({ label, id, icon: Icon }) => (
                      <button key={id} onClick={() => setActiveTab(id)} className="px-2.5 py-1.5 rounded-lg text-[9px] font-bold transition-all cursor-pointer flex items-center gap-1" style={{ background: activeTab === id ? (id === 'WEBCAM' ? '#e30613' : '#007aff') : 'rgba(0,0,0,0.25)', color: activeTab === id ? '#ffffff' : '#8e8e93', border: activeTab === id ? 'none' : '0.5px solid rgba(255,255,255,0.08)' }}>
                        {Icon && <Icon className="w-3 h-3" />}
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {activeTab === 'MAP' ? (
                  <AirportMap baggageStatus={baggageStatus} baggageDetails={baggageDetails} />
                ) : (
                  <WebcamPanel isWebcamActive={isWebcamActive} isWebcamScanning={isWebcamScanning} setWebcamActive={setWebcamActive} setWebcamScanning={setWebcamScanning} />
                )}
              </div>
            </div>

            {/* 1.3 Kritik Uyarılar */}
            <div className="lg:col-span-3 flex flex-col" style={card}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#e30613,#ff6b6b)' }} />
              <div className="flex-1 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider">Kritik Uyarılar</span>
                  <span className="ios-badge ios-badge-red text-[9px]">ALARM PANELİ</span>
                </div>

                <div className="rounded-xl px-3 py-2 flex items-center justify-between cursor-pointer" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
                  <span className="text-[9px] font-semibold text-[#eceff4]">At riskler at-risk bagaj</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#8e8e93]" />
                </div>

                <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto max-h-[220px]">
                  <div className="p-3 rounded-xl flex flex-col gap-1 relative" style={{ background: '#161b22', border: '0.5px solid rgba(255,255,255,0.05)', borderLeft: '3px solid #28a745' }}>
                    <div className="absolute top-2.5 right-2.5"><Info className="w-3 h-3 text-[#28a745]" /></div>
                    <div className="text-[10px] font-black text-[#eceff4]">TK BLG R. ABCXYZ</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: TK 123 (IST → LHR)</div>
                    <div className="text-[9px] text-[#8e8e93]">Barkod: TR-FFR-NUN-IS83525</div>
                    <div className="text-[9px] font-bold text-[#e30613] uppercase tracking-wide">Barkod: GECİKME</div>
                  </div>

                  <div className="p-3 rounded-xl flex flex-col gap-1 relative" style={{ background: 'rgba(227,6,19,0.08)', border: '0.5px solid rgba(227,6,19,0.12)', borderLeft: '3px solid #e30613' }}>
                    <div className="absolute top-2.5 right-2.5"><AlertTriangle className="w-3 h-3 text-[#e30613]" /></div>
                    <div className="text-[10px] font-black text-[#eceff4]">TK BLG R. ABCXYZ</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: İSTANBUL HAVALİMANI (IST)</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: TK 123 (IST → LHR)</div>
                    <div className="text-[9px] text-[#8e8e93]">Barkod: TR-HER-987694321</div>
                    <div className="text-[9px] font-bold text-[#e30613] uppercase tracking-wide">Sartlar: Bagajrannar</div>
                  </div>

                  <div className="p-3 rounded-xl" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
                    <div className="text-[10px] font-black text-[#eceff4]">T1: ASKBCZYS</div>
                    <div className="text-[9px] text-[#8e8e93]">T1: Kılıck Azep Bagaj</div>
                  </div>

                  {delayAlertActive && (
                    <div className="p-3 rounded-xl flex flex-col gap-1 animate-pulse" style={{ background: 'rgba(245,158,11,0.08)', border: '0.5px solid rgba(245,158,11,0.3)', borderLeft: '3px solid #f59e0b' }}>
                      <div className="text-[10px] font-black text-[#d97706] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        DİKKAT: Sıkışık Transfer
                      </div>
                      <div className="text-[9px] text-[#8e8e93]">Bagaj sahibi: Ahmet Yılmaz</div>
                      <div className="text-[9px] text-[#8e8e93]">Uçuş: TK1903. Son 15 Dakika!</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2: Hasar Analitiği + Blockchain */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

            {/* 2.1 Hasar Analitiği */}
            <div className="lg:col-span-7 flex flex-col" style={card}>
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(255,255,255,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#eceff4] uppercase tracking-wider">Hasar Analitiği ve Kök Neden</span>
                  <div className="flex items-center gap-3 text-[9px] font-semibold">
                    {[['#28a745','On time'],['#f59e0b','Minor'],['#e30613','Delay alarm'],['#007aff','Transfer']].map(([c,l]) => (
                      <span key={l} className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full" style={{ background: c }} />
                        <span className="text-[#8e8e93]">{l}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 flex-1 items-stretch">
                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-[8px] font-bold text-[#8e8e93] uppercase tracking-wider mb-2">HASAR TÜRLERİ</span>
                    <div className="h-28 w-full flex items-end justify-around gap-2 px-1 pb-1">
                      {([['cosmetic','#007aff',40],['yiructural','#e30613',85],['gesik','#f59e0b',70]] as [string,string,number][]).map(([l,c,h]) => (
                        <div key={l as string} className="flex flex-col items-center flex-1 h-full justify-end">
                          <div className="w-full rounded-t transition-all" style={{ height: `${h}%`, background: c as string }} />
                          <span className="text-[7px] font-semibold mt-1 text-[#8e8e93] whitespace-nowrap scale-90">{l}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-[8px] font-bold text-[#8e8e93] uppercase tracking-wider mb-2">HASAR KONUMLARI</span>
                    <div className="h-28 w-full flex items-end justify-around gap-2 px-1 pb-1">
                      {([['Apron','#007aff',90],['Sorting','#e30613',20],['Aircraft','#28a745',50]] as [string,string,number][]).map(([l,c,h]) => (
                        <div key={l as string} className="flex flex-col items-center flex-1 h-full justify-end">
                          <div className="w-full rounded-t transition-all" style={{ height: `${h}%`, background: c as string }} />
                          <span className="text-[7px] font-semibold mt-1 text-[#8e8e93] whitespace-nowrap scale-90">{l}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#1a1f27', border: '0.5px solid rgba(255,255,255,0.06)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[8px] font-bold text-[#8e8e93] uppercase tracking-wider">AI PERFORMANSI</span>
                      <span className="ios-badge ios-badge-green text-[7px]">AI</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 items-center flex-1">
                      <div className="h-28 relative">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <line x1="0" y1="20" x2="100" y2="20" stroke="#262d37" strokeWidth="0.5" />
                          <line x1="0" y1="50" x2="100" y2="50" stroke="#262d37" strokeWidth="0.5" />
                          <line x1="0" y1="80" x2="100" y2="80" stroke="#262d37" strokeWidth="0.5" />
                          <path d="M 0 50 L 33 45 L 66 15 L 100 12" fill="none" stroke="#28a745" strokeWidth="2.5" />
                          <circle cx="100" cy="12" r="2.5" fill="#28a745" />
                          <path d="M 0 90 L 33 80 L 66 82 L 100 85" fill="none" stroke="#e30613" strokeWidth="2.5" />
                          <circle cx="100" cy="85" r="2.5" fill="#e30613" />
                        </svg>
                        <div className="absolute bottom-0 left-0 text-[6px] font-semibold flex flex-col gap-0.5">
                          <span style={{ color: '#28a745' }}>● True positive</span>
                          <span style={{ color: '#e30613' }}>● False positive</span>
                        </div>
                      </div>
                      <div className="h-28 rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(255,255,255,0.05)', background: '#0d1117' }}>
                        <ThreeBaggage color="Gece Mavisi" hasPreflightDamage={false} hasPostflightDamage={false} showPreflightMarker={false} showPostflightMarker={false} rotate={true} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2.2 Blockchain Veri Akışı */}
            <div className="lg:col-span-5 flex flex-col relative overflow-hidden" style={{ ...card, minHeight: '320px' }}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#28a745,#34d058)' }} />
              <BlockchainTable blockchainLedger={blockchainLedger} />
            </div>
          </div>

          {/* ROW 3: Edge Donanım Tablosu */}
          <div style={card}>
            <EdgeHardwareTable />
          </div>

        </div>
      </div>
    </div>
  );
};
