import React, { useRef, useEffect, useState } from 'react';
import { useSimStore } from '../store/useSimStore';
import { ThreeBaggage } from './ThreeBaggage';
import {
  AlertTriangle, Camera, CameraOff, Video, Bell,
  ChevronDown, Maximize2, Plus, Minus, Info,
  Home, Briefcase, User, Layout, Settings, LogOut, Wifi, Layers
} from 'lucide-react';

/* ─── helpers ─── */
const Stat: React.FC<{ label: string; value: React.ReactNode; sub?: string; }> = ({ label, value, sub }) => (
  <div
    className="flex flex-col gap-0.5 p-3 rounded-2xl"
    style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}
  >
    <span className="text-[9px] font-semibold uppercase tracking-wider" style={{ color: '#8e8e93' }}>{label}</span>
    <span className="text-2xl font-black leading-none mt-1" style={{ color: '#1a1c1f' }}>{value}</span>
    {sub && <span className="text-[9px] font-medium mt-1" style={{ color: '#8e8e93' }}>{sub}</span>}
  </div>
);

const SideIcon: React.FC<{ icon: React.ElementType; active?: boolean; onClick?: () => void }> = ({ icon: Icon, active, onClick }) => {
  const IconComp = Icon as React.FC<{ className?: string }>;
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer"
      style={{
        background: active ? 'rgba(227,6,19,0.08)' : 'transparent',
        color: active ? '#e30613' : '#8e8e93',
        borderLeft: active ? '2.5px solid #e30613' : '2.5px solid transparent',
      }}
    >
      <IconComp className="w-5 h-5" />
    </button>
  );
};

export const WorkerDashboard: React.FC = () => {
  const {
    baggageStatus, baggageDetails, blockchainLedger,
    delayAlertActive, isWebcamActive, isWebcamScanning,
    setWebcamActive, setWebcamScanning,
  } = useSimStore();

  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeTab, setActiveTab] = useState<'MAP' | 'WEBCAM'>('MAP');
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isWebcamActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { width: 480, height: 360 } })
        .then((s) => { stream = s; if (videoRef.current) videoRef.current.srcObject = s; })
        .catch(() => { setWebcamActive(false); alert('Kamera erişimi engellendi.'); });
    }
    return () => { stream?.getTracks().forEach((t) => t.stop()); };
  }, [isWebcamActive, setWebcamActive]);

  const getSuitcaseMapPosition = () => {
    switch (baggageStatus) {
      case 'CHECKIN':    return { x: 195, y: 155, label: 'Check-in Kontuarı' };
      case 'XRAY_SCAN':  return { x: 300, y: 140, label: 'Giriş Tüneli T1' };
      case 'LOADING':    return { x: 440, y: 175, label: 'Giriş Tüneli T1' };
      case 'IN_TRANSIT': return { x: 575, y: 135, label: 'Convens Tüneli T2' };
      case 'ARRIVED':    return { x: 490, y: 90,  label: 'Çiriş Tüneli T2' };
      case 'DELIVERED':  return { x: 380, y: 105, label: 'Çıkış Tüneli T1' };
      default: return null;
    }
  };
  const currentPos = getSuitcaseMapPosition();

  /* ─── Shared card style ─── */
  const card = {
    background: '#ffffff',
    borderRadius: '16px',
    border: '0.5px solid rgba(0,0,0,0.05)',
    boxShadow: '0px 2px 8px rgba(0,0,0,0.04)',
  } as React.CSSProperties;

  return (
    <div
      className="w-full flex overflow-hidden font-sans relative text-[#1a1c1f]"
      style={{
        background: '#f2f2f7',
        borderRadius: '20px',
        border: '0.5px solid rgba(0,0,0,0.06)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
        minHeight: '900px',
      }}
    >
      {/* ── Left Sidebar ── */}
      <div
        className="w-14 flex flex-col items-center py-4 justify-between shrink-0"
        style={{ background: '#ffffff', borderRight: '0.5px solid rgba(0,0,0,0.06)' }}
      >
        <div className="flex flex-col items-center gap-1 w-full">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-white text-[10px] tracking-wider mb-4 shadow-md"
            style={{ background: 'linear-gradient(145deg,#e30613,#900008)', boxShadow: '0 3px 10px rgba(227,6,19,0.30)' }}
          >
            BLG
          </div>
          <SideIcon icon={Home} />
          <SideIcon icon={Briefcase} active />
          <SideIcon icon={User} />
          <SideIcon icon={Layout} />
          <SideIcon icon={Settings} />
        </div>
        <SideIcon icon={LogOut} />
      </div>

      {/* ── Main content ── */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* Top Header */}
        <div
          className="px-5 py-3.5 flex items-center justify-between shrink-0"
          style={{ background: '#ffffff', borderBottom: '0.5px solid rgba(0,0,0,0.06)' }}
        >
          <div className="flex items-center gap-2.5">
            <span
              className="w-2 h-2 rounded-full bg-[#28a745]"
              style={{ boxShadow: '0 0 0 3px rgba(40,167,69,0.15)' }}
            />
            <span className="text-[12px] font-black tracking-wider text-[#1a1c1f]">TKBLG</span>
            <span
              className="ios-badge ios-badge-green text-[9px]"
            >
              ONLINE
            </span>
          </div>

          <h2 className="text-[11px] font-black tracking-widest text-[#1a1c1f] uppercase">
            AKILLI BAGAJ İZLEME VE ANALİTİK KONTROL PANELİ
          </h2>

          <div className="flex items-center gap-3">
            <div className="relative cursor-pointer">
              <Bell className="w-5 h-5 text-[#8e8e93]" />
              <span
                className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[8px] font-black text-white rounded-full flex items-center justify-center"
                style={{ background: '#e30613' }}
              >
                1
              </span>
            </div>
            <div className="flex items-center gap-1.5 pl-3" style={{ borderLeft: '0.5px solid rgba(0,0,0,0.08)' }}>
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-black text-white"
                style={{ background: '#e30613' }}
              >
                ✈
              </div>
              <span className="text-[9px] font-black tracking-widest text-[#1a1c1f] uppercase">BAGLEDGER</span>
            </div>
          </div>
        </div>

        {/* Sub-header / Tabs */}
        <div
          className="px-5 py-2 flex items-center justify-between text-[10px] font-bold shrink-0"
          style={{ background: 'rgba(242,242,247,0.80)', borderBottom: '0.5px solid rgba(0,0,0,0.05)' }}
        >
          <div className="flex items-center gap-1.5">
            {['GLOBAL', 'TÜM İSTASYONLAR', 'İSTANBUL HAVALİMANI (IST)'].map((t, i) => (
              <button
                key={t}
                className="px-3 py-1.5 rounded-lg text-[9px] font-bold cursor-pointer transition-all"
                style={{
                  background: i === 1 ? '#ffffff' : 'transparent',
                  color: i === 1 ? '#1a1c1f' : '#8e8e93',
                  border: i === 1 ? '0.5px solid rgba(0,0,0,0.08)' : 'none',
                  boxShadow: i === 1 ? '0 1px 3px rgba(0,0,0,0.06)' : 'none',
                }}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[9px] font-semibold text-[#8e8e93]">İşlem Filtre</span>
            <div
              className="px-2.5 py-1 rounded-lg text-[9px] font-bold text-[#1a1c1f] flex items-center gap-1.5 cursor-pointer"
              style={{ background: '#ffffff', border: '0.5px solid rgba(0,0,0,0.08)' }}
            >
              <span>İSTANBUL HAVALİMANI (IST)</span>
              <ChevronDown className="w-3 h-3 text-[#8e8e93]" />
            </div>
          </div>
        </div>

        {/* Scrollable Dashboard Grid */}
        <div className="flex-1 p-4 flex flex-col gap-4 overflow-y-auto" style={{ background: '#f2f2f7' }}>

          {/* ROW 1: Metrics | Airport Map | Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">

            {/* 1.1 Canlı Durum (3 cols) */}
            <div className="lg:col-span-3 flex flex-col gap-3">
              <div className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider ios-section-header">
                Canlı Durum ve Metrikler
              </div>

              {/* Tünel Geçişleri */}
              <Stat
                label="TÜNEL GEÇİŞLERİ"
                value={<span style={{ color: '#28a745' }}>{baggageStatus !== 'IDLE' ? '136' : '0'}</span>}
                sub="Tünel Geçişleri"
              />

              {/* Hasar Tespit Oranı — Donut */}
              <div className="p-3 rounded-2xl flex items-center justify-between gap-2"
                style={{ background: '#ffffff', border: '0.5px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8e8e93]">HASAR TESPİT ORANI</span>
                  <span className="text-[11px] font-bold text-[#1a1c1f]">Sistem Genel Hasar</span>
                  <span className="text-[9px] text-[#8e8e93]">Oran dengeli</span>
                </div>
                <div className="relative w-14 h-14 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#28a745" strokeWidth="6" strokeDasharray="125" strokeDashoffset="37" />
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#f59e0b" strokeWidth="6" strokeDasharray="125" strokeDashoffset="100" />
                    <circle cx="28" cy="28" r="20" fill="none" stroke="#e30613" strokeWidth="6" strokeDasharray="125" strokeDashoffset="112" />
                  </svg>
                  <span className="absolute text-[10px] font-black text-[#1a1c1f]">70%</span>
                </div>
              </div>

              {/* Gecikme Uyarıları */}
              <Stat
                label="GECİKME UYARILARI"
                value={
                  <span style={{ color: delayAlertActive ? '#e30613' : '#1a1c1f' }}>
                    {delayAlertActive ? '2' : '0'}
                  </span>
                }
              />

              {/* Sistem Sağlığı */}
              <div className="p-3 rounded-2xl flex flex-col gap-3"
                style={{ background: '#ffffff', border: '0.5px solid rgba(0,0,0,0.05)', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
              >
                <span className="text-[9px] font-semibold uppercase tracking-wider text-[#8e8e93]">SİSTEM SAĞLIĞI</span>
                {([['Edge AI', 99, '#28a745'], ['Blockchain', 90, '#007aff']] as [string, number, string][]).map(([label, pct, color]) => (
                  <div key={label as string} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between text-[9px] font-semibold">
                      <span className="text-[#1a1c1f]">{label}</span>
                      <span style={{ color: color as string }}>{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,0,0,0.06)' }}>
                      <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: color as string }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 1.2 Airport Map (6 cols) */}
            <div className="lg:col-span-6 flex flex-col" style={card}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#007aff,#34aadc)' }} />
              <div className="flex-1 p-4 flex flex-col">
                <div className="flex items-center justify-between mb-3" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider">
                    Havalimanı Haritası ve Bagaj Akışı
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[
                      { label: 'Harita Görünümü', id: 'MAP' },
                      { label: 'Kamera AI Tarayıcı', id: 'WEBCAM', icon: Camera },
                    ].map(({ label, id, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => setActiveTab(id as 'MAP' | 'WEBCAM')}
                        className="px-2.5 py-1.5 rounded-lg text-[9px] font-bold transition-all cursor-pointer flex items-center gap-1"
                        style={{
                          background: activeTab === id
                            ? (id === 'WEBCAM' ? '#e30613' : '#007aff')
                            : 'rgba(0,0,0,0.04)',
                          color: activeTab === id ? '#ffffff' : '#8e8e93',
                          border: activeTab === id ? 'none' : '0.5px solid rgba(0,0,0,0.08)',
                        }}
                      >
                        {Icon && <Icon className="w-3 h-3" />}
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {activeTab === 'MAP' ? (
                  <div
                    className="flex-1 rounded-xl relative overflow-hidden flex items-center justify-center"
                    style={{ background: '#f0f4f8', minHeight: '280px', border: '0.5px solid rgba(0,0,0,0.06)' }}
                  >
                    <div className="absolute inset-0 hologram-grid pointer-events-none opacity-100" />
                    <svg
                      viewBox="0 0 800 400"
                      className="w-full h-full"
                      style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease' }}
                    >
                      {/* Runway */}
                      <path d="M 50 200 L 750 200" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="8,6" />
                      {/* Terminal building */}
                      <path d="M 150 180 L 150 120 L 250 120 L 300 80 L 500 80 L 550 120 L 650 120 L 650 180 Z"
                        fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
                      {/* Gate fingers */}
                      <path d="M 200 120 L 200 40 M 350 80 L 350 30 M 450 80 L 450 30 M 600 120 L 600 40"
                        stroke="#94a3b8" strokeWidth="1.5" />
                      {/* Conveyor path */}
                      <path
                        d="M 195 155 C 220 150 240 120 280 135 S 330 160 380 140 T 440 175 C 490 170 520 120 575 135 S 520 70 490 90 T 380 105 T 195 155"
                        fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,3"
                      />
                      {baggageStatus !== 'IDLE' && (
                        <path
                          d="M 195 155 C 220 150 240 120 280 135 S 330 160 380 140 T 440 175 C 490 170 520 120 575 135 S 520 70 490 90 T 380 105 T 195 155"
                          fill="none" stroke="#007aff" strokeWidth="2" strokeOpacity="0.35"
                        />
                      )}
                      {/* Labels */}
                      <g fill="#64748b" fontSize="8" fontWeight="700" textAnchor="middle">
                        <text x="200" y="28">APRON TÜNELİ T1</text>
                        <text x="350" y="20">GİRİŞ TÜNELİ T1</text>
                        <text x="450" y="20">ÇIKIŞ TÜNELİ T2</text>
                        <text x="600" y="28">CONVENS TÜNELİ T2</text>
                        <text x="240" y="112" fill="#94a3b8">GİRİŞ TÜNELİ T1</text>
                        <text x="440" y="158" fill="#94a3b8">GİRİŞ TÜNELİ T1</text>
                        <text x="490" y="76"  fill="#94a3b8">ÇİRİŞ TÜNELİ T2</text>
                        <text x="380" y="116" fill="#94a3b8">ÇIKIŞ TÜNELİ T1</text>
                        <text x="180" y="172" fill="#94a3b8">Check-in</text>
                        <text x="620" y="172" fill="#94a3b8">Apron</text>
                      </g>
                      {/* Static suitcase dots */}
                      <g>
                        <circle cx="340" cy="150" r="4" fill="#e30613" />
                        <circle cx="430" cy="145" r="4" fill="#007aff" />
                        <circle cx="510" cy="140" r="4" fill="#28a745" />
                        <circle cx="280" cy="135" r="4" fill="#f59e0b" />
                        <circle cx="480" cy="110" r="4" fill="#f59e0b" />
                      </g>
                      {/* Live animated suitcase */}
                      {baggageStatus !== 'IDLE' && currentPos && (
                        <g>
                          <circle cx={currentPos.x} cy={currentPos.y} r="10" fill="#e30613" fillOpacity="0.2" className="animate-ping" />
                          <circle cx={currentPos.x} cy={currentPos.y} r="6" fill="#e30613" stroke="#ffffff" strokeWidth="2" />
                        </g>
                      )}
                    </svg>

                    {/* Live position label */}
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

                    {/* Zoom controls */}
                    <div className="absolute bottom-3 left-3 flex flex-col gap-1"
                      style={{ background: 'rgba(255,255,255,0.9)', borderRadius: '10px', border: '0.5px solid rgba(0,0,0,0.08)', padding: '4px', backdropFilter: 'blur(8px)' }}
                    >
                      <button onClick={() => setZoomLevel(p => Math.min(p + 0.25, 2.5))} className="p-1 rounded-lg cursor-pointer hover:bg-[#f2f2f7] text-[#1a1c1f] transition-colors">
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => setZoomLevel(p => Math.max(p - 0.25, 0.75))} className="p-1 rounded-lg cursor-pointer hover:bg-[#f2f2f7] text-[#1a1c1f] transition-colors">
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      className="absolute bottom-3 right-3 p-1.5 rounded-lg cursor-pointer text-[#8e8e93] hover:text-[#1a1c1f] transition-colors"
                      style={{ background: 'rgba(255,255,255,0.9)', border: '0.5px solid rgba(0,0,0,0.08)' }}
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  /* Webcam */
                  <div
                    className="flex-1 rounded-xl relative overflow-hidden flex items-center justify-center"
                    style={{ background: '#0a0f1b', minHeight: '280px' }}
                  >
                    {isWebcamActive ? (
                      <div className="w-full h-full relative flex items-center justify-center">
                        <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-80" />
                        <div className="absolute inset-0 pointer-events-none">
                          <div className="absolute inset-x-0 h-0.5 bg-[#007aff]/40 scanline" />
                          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-32 border-2 border-dashed rounded-xl transition-all ${isWebcamScanning ? 'border-[#e30613]' : 'border-[#007aff]'}`} />
                        </div>
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
                          <button
                            onClick={() => setWebcamScanning(true)}
                            disabled={isWebcamScanning}
                            className="px-4 py-2 rounded-xl font-bold text-xs text-white cursor-pointer ios-btn-secondary"
                            style={{ background: 'rgba(0,122,255,0.85)', color: '#fff' }}
                          >
                            {isWebcamScanning ? 'AI Taraması Sürüyor...' : 'AI Otonom Tarama Başlat'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <CameraOff className="w-10 h-10 text-[#8e8e93]" />
                        <div className="text-xs text-[#8e8e93] font-bold">Kamera Canlı Video Akışı Kapalı</div>
                        <button
                          onClick={() => setWebcamActive(true)}
                          className="px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all"
                          style={{ background: 'rgba(0,122,255,0.12)', color: '#007aff', border: '0.5px solid rgba(0,122,255,0.25)' }}
                        >
                          Webcam AI Taramasını Başlat
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* 1.3 Kritik Uyarılar (3 cols) */}
            <div className="lg:col-span-3 flex flex-col" style={card}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#e30613,#ff6b6b)' }} />
              <div className="flex-1 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider">Kritik Uyarılar</span>
                  <span className="ios-badge ios-badge-red text-[9px]">ALARM PANELİ</span>
                </div>

                <div
                  className="rounded-xl px-3 py-2 flex items-center justify-between cursor-pointer"
                  style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}
                >
                  <span className="text-[9px] font-semibold text-[#1a1c1f]">At riskler at-risk bagaj</span>
                  <ChevronDown className="w-3.5 h-3.5 text-[#8e8e93]" />
                </div>

                <div className="flex flex-col gap-2.5 flex-1 overflow-y-auto max-h-[220px]">
                  {/* Alert 1 */}
                  <div
                    className="p-3 rounded-xl flex flex-col gap-1 relative"
                    style={{ background: '#ffffff', border: '0.5px solid rgba(0,0,0,0.05)', borderLeft: '3px solid #28a745' }}
                  >
                    <div className="absolute top-2.5 right-2.5">
                      <Info className="w-3 h-3 text-[#28a745]" />
                    </div>
                    <div className="text-[10px] font-black text-[#1a1c1f]">TK BLG R. ABCXYZ</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: TK 123 (IST → LHR)</div>
                    <div className="text-[9px] text-[#8e8e93]">Barkod: TR-FFR-NUN-IS83525</div>
                    <div className="text-[9px] font-bold text-[#e30613] uppercase tracking-wide">Barkod: GECİKME</div>
                  </div>

                  {/* Alert 2 */}
                  <div
                    className="p-3 rounded-xl flex flex-col gap-1 relative"
                    style={{ background: '#fff5f3', border: '0.5px solid rgba(227,6,19,0.12)', borderLeft: '3px solid #e30613' }}
                  >
                    <div className="absolute top-2.5 right-2.5">
                      <AlertTriangle className="w-3 h-3 text-[#e30613]" />
                    </div>
                    <div className="text-[10px] font-black text-[#1a1c1f]">TK BLG R. ABCXYZ</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: İSTANBUL HAVALİMANI (IST)</div>
                    <div className="text-[9px] text-[#8e8e93]">Uçuş: TK 123 (IST → LHR)</div>
                    <div className="text-[9px] text-[#8e8e93]">Barkod: TR-HER-987694321</div>
                    <div className="text-[9px] font-bold text-[#e30613] uppercase tracking-wide">Sartlar: Bagajrannar</div>
                  </div>

                  {/* T1 alert */}
                  <div
                    className="p-3 rounded-xl"
                    style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}
                  >
                    <div className="text-[10px] font-black text-[#1a1c1f]">T1: ASKBCZYS</div>
                    <div className="text-[9px] text-[#8e8e93]">T1: Kılıck Azep Bagaj</div>
                  </div>

                  {delayAlertActive && (
                    <div
                      className="p-3 rounded-xl flex flex-col gap-1 animate-pulse"
                      style={{ background: '#fff8e6', border: '0.5px solid rgba(245,158,11,0.3)', borderLeft: '3px solid #f59e0b' }}
                    >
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

            {/* 2.1 Hasar Analitiği (7 cols) */}
            <div className="lg:col-span-7 flex flex-col" style={card}>
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider">Hasar Analitiği ve Kök Neden</span>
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
                  {/* Chart 1: Hasar Türleri */}
                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}>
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

                  {/* Chart 2: Hasar Konumları */}
                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}>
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

                  {/* Chart 3: AI Performansı */}
                  <div className="rounded-2xl p-3 flex flex-col" style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[8px] font-bold text-[#8e8e93] uppercase tracking-wider">AI PERFORMANSI</span>
                      <span className="ios-badge ios-badge-green text-[7px]">AI</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1 items-center flex-1">
                      <div className="h-28 relative">
                        <svg viewBox="0 0 100 100" className="w-full h-full">
                          <line x1="0" y1="20" x2="100" y2="20" stroke="#e2e8f0" strokeWidth="0.5" />
                          <line x1="0" y1="50" x2="100" y2="50" stroke="#e2e8f0" strokeWidth="0.5" />
                          <line x1="0" y1="80" x2="100" y2="80" stroke="#e2e8f0" strokeWidth="0.5" />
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
                      <div className="h-28 rounded-xl overflow-hidden" style={{ border: '0.5px solid rgba(0,0,0,0.05)', background: '#f2f2f7' }}>
                        <ThreeBaggage color="Gece Mavisi" hasPreflightDamage={false} hasPostflightDamage={false} showPreflightMarker={false} showPostflightMarker={false} rotate={true} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2.2 Blockchain Veri Akışı (5 cols) */}
            <div className="lg:col-span-5 flex flex-col relative overflow-hidden" style={{ ...card, minHeight: '320px' }}>
              <div className="h-1 rounded-t-2xl" style={{ background: 'linear-gradient(90deg,#28a745,#34d058)' }} />
              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.06)', paddingBottom: '10px' }}>
                  <span className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider flex items-center gap-1.5">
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
                      <tr style={{ borderBottom: '0.5px solid rgba(0,0,0,0.08)' }}>
                        {['BAGAJ ID','İŞLEM TÜRÜ','DURUM','ZAMAN','DURUM KANITI'].map(h => (
                          <th key={h} className="py-2 pr-2 text-[8px] font-black text-[#8e8e93] uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {blockchainLedger.slice(-3).reverse().map(block => (
                        <tr key={block.index} style={{ borderBottom: '0.5px solid rgba(0,0,0,0.05)' }}>
                          <td className="py-2.5 pr-2 font-semibold text-[#28a745] font-mono text-[8px] truncate max-w-[80px]">
                            0x{block.hash.substring(2,8).toUpperCase()}...
                          </td>
                          <td className="py-2.5 pr-2 font-bold text-[#1a1c1f]">{block.action.substring(0,16)}</td>
                          <td className="py-2.5 pr-2">
                            <span className="ios-badge ios-badge-green text-[8px]">On time</span>
                          </td>
                          <td className="py-2.5 pr-2 text-[#8e8e93] font-mono text-[8px]">{block.timestamp}</td>
                          <td className="py-2.5 text-[#8e8e93] font-semibold">Edge AI</td>
                        </tr>
                      ))}
                      {/* Static rows */}
                      {[
                        ['Entrance Scan','On time','18.8.2023, 8:17:33','green'],
                        ['Entrance Scan','On time','23.0.2023, 1:57:36','green'],
                        ['Sort Pass','Yüksek','23.0.2023, 1:25:14','red'],
                        ['Apron Load','On time','23.0.2023, 1:23:55','green'],
                      ].map(([action, status, time, color], i) => (
                        <tr key={i} style={{ borderBottom: '0.5px solid rgba(0,0,0,0.05)' }}>
                          <td className="py-2.5 pr-2 text-[#8e8e93] text-[8px] font-mono">Anonymized Hash ID:</td>
                          <td className="py-2.5 pr-2 font-bold text-[#1a1c1f]">{action}</td>
                          <td className="py-2.5 pr-2">
                            <span className={`ios-badge text-[8px] ${color === 'green' ? 'ios-badge-green' : 'ios-badge-red'}`}>{status}</span>
                          </td>
                          <td className="py-2.5 pr-2 text-[#8e8e93] font-mono text-[8px]">{time}</td>
                          <td className="py-2.5 text-[#8e8e93] font-semibold">Edge AI</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 3: Edge Donanım Tablosu */}
          <div style={card}>
            <div className="p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between" style={{ borderBottom: '0.5px solid rgba(0,0,0,0.06)', paddingBottom: '10px' }}>
                <span className="text-[10px] font-black text-[#1a1c1f] uppercase tracking-wider">
                  EDGE DONANIM VE YAZILIM DURUMU
                </span>
                <button className="text-[#8e8e93] hover:text-[#1a1c1f] transition-colors text-lg font-black leading-none cursor-pointer">…</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-[10px]">
                  <thead>
                    <tr style={{ borderBottom: '0.5px solid rgba(0,0,0,0.08)' }}>
                      {['TÜNEL ID','STATUS','KAMERAR','SENSOR OLAGU','BLOCKCHAIN NODE'].map(h => (
                        <th key={h} className="py-2.5 pr-4 text-[8px] font-black text-[#8e8e93] uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'TUNEL UNITT 1', iconType: 'wifi',  nodeExtra: ' (Barlan)' },
                      { name: 'TUNEL UNITT 2', iconType: 'video', nodeExtra: '' },
                      { name: 'CAMER UNITT 3', iconType: 'wifi',  nodeExtra: '' },
                      { name: 'SENSOR UNIT 4', iconType: 'wifi',  nodeExtra: '' },
                    ].map((row, i) => (
                      <tr key={i} style={{ borderBottom: '0.5px solid rgba(0,0,0,0.05)' }}>
                        <td className="py-3 pr-4 font-black text-[#1a1c1f]">{row.name}</td>
                        <td className="py-3 pr-4">
                          <span className="flex items-center gap-1.5 font-semibold" style={{ color: '#28a745' }}>
                            <span className="w-2 h-2 rounded-full bg-[#28a745]" />
                            Status
                          </span>
                        </td>
                        <td className="py-3 pr-4 text-[#8e8e93]">
                          {row.iconType === 'video'
                            ? <Video className="w-4 h-4" />
                            : <Wifi className="w-4 h-4" />}
                        </td>
                        <td className="py-3 pr-4 font-bold" style={{ color: '#007aff' }}>Yazılım</td>
                        <td className="py-3 text-[#8e8e93] font-mono">
                          Blockchain Node{row.nodeExtra}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

        </div>{/* end scrollable grid */}
      </div>{/* end main content */}
    </div>
  );
};
