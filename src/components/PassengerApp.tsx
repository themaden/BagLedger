import React, { useEffect, useState, useRef } from 'react';
import { useSimStore } from '../store/useSimStore';
import { ThreeBaggage } from './ThreeBaggage';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Settings, CheckCircle2, Clock, AlertCircle, X,
  Plane, Home, User, HelpCircle, ShieldCheck,
  Bell, AlertTriangle, FileText, ChevronRight, Cpu
} from 'lucide-react';

/* ─── types ─── */
type AnalysisPhase = 'idle' | 'scanning' | 'result_ok' | 'result_damaged';

/* ─── AnimatedDots ─── */
const AnimatedDots: React.FC = () => {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 400);
    return () => clearInterval(t);
  }, []);
  return <span>{dots}</span>;
};

/* ─── ScanProgressBar ─── */
const ScanProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(0,122,255,0.10)' }}>
    <motion.div
      className="h-full rounded-full"
      style={{ background: 'linear-gradient(90deg, #007aff, #34aadc)' }}
      initial={{ width: '0%' }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    />
  </div>
);

export const PassengerApp: React.FC = () => {
  const {
    baggageStatus,
    baggageDetails,
    activeNotification,
    clearNotification,
    claimStatus,
    rejectCompensation,
    timelineStep,
    currentScenario,
    isBaggageStuck,
    stuckConveyorSector,
    validateMilesSmiles,
    milesSmilesStatus,
    milesSmilesNumber,
    addBlock,
    setNotification,
    showCompareModel,
    failsafeAIResults,
    delayAlertActive,
  } = useSimStore();

  const [cardInput, setCardInput] = useState('');
  const [activeBottomTab, setActiveBottomTab] = useState<'home' | 'flights' | 'profile' | 'help'>('flights');
  const [analysisPhase, setAnalysisPhase] = useState<AnalysisPhase>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [reportOpen, setReportOpen] = useState(false);
  const analysisTriggered = useRef(false);

  // Reset analysis state when scenario resets
  useEffect(() => {
    if (baggageStatus === 'IDLE' || baggageStatus === 'CHECKIN') {
      setAnalysisPhase('idle');
      setScanProgress(0);
      analysisTriggered.current = false;
      setReportOpen(false);
    }
  }, [baggageStatus]);

  // Trigger AI analysis when baggage ARRIVES
  useEffect(() => {
    if (baggageStatus === 'ARRIVED' && !analysisTriggered.current) {
      analysisTriggered.current = true;
      setAnalysisPhase('scanning');
      setScanProgress(0);

      // Animate progress bar
      const steps = [15, 32, 48, 65, 80, 92, 100];
      steps.forEach((val, i) => {
        setTimeout(() => setScanProgress(val), i * 350);
      });

      // Complete analysis after ~2.8s
      setTimeout(() => {
        const isDamaged =
          currentScenario === 'DAMAGE' ||
          baggageDetails.hasPostflightDamage;

        if (isDamaged) {
          setAnalysisPhase('result_damaged');
          addBlock(
            'AI Hasar Tespiti',
            `HASARLI — Bagaj ${baggageDetails.id} varış taramasında yapısal hasar tespit edildi. Kanıt: 3D Mesh Delta v1.0`
          );
          setNotification(
            '⚠️ Bagajınızda Hasar Tespit Edildi',
            'Varış tüneli AI taraması yeni bir hasar saptadı. Lütfen raporu inceleyin.',
            'danger'
          );
        } else {
          setAnalysisPhase('result_ok');
          addBlock(
            'AI Hasar Taraması — Temiz',
            `HASARSIZ — Bagaj ${baggageDetails.id} varış taramasında hasar tespit edilmedi. Mesh uyumu: %99.2`
          );
          setNotification(
            '✅ Bagajınız Güvende',
            'Varış AI taraması tamamlandı. Bagajınızda hiçbir hasar saptanmadı.',
            'success'
          );
        }
      }, 2800);
    }
  }, [baggageStatus, currentScenario, baggageDetails, addBlock, setNotification]);

  // Auto clear notification after 5 seconds
  useEffect(() => {
    if (activeNotification) {
      const t = setTimeout(() => clearNotification(), 5500);
      return () => clearTimeout(t);
    }
  }, [activeNotification, clearNotification]);

  // Journey steps
  const journeySteps = [
    { id: 1, title: 'BAGAJ TESLİM EDİLDİ /', subtitle: 'BAGS CHECKED IN',   desc: 'Edge AI Hasar Kontrolü: Normal Aşınma / Normal Wear', status: 'CHECKIN',    time: '10:15' },
    { id: 2, title: 'BAGAJ AYRIŞTIRILDI /', subtitle: 'BAGGAGE SORTING',    desc: 'Dağıtım bandından geçti / Passed distribution line',  status: 'XRAY_SCAN', time: '10:30' },
    { id: 3, title: 'APRON TRANSFER /',    subtitle: 'APRON TRANSPORT',     desc: 'Kargo aracına yüklendi / Loaded to cargo vehicle',     status: 'LOADING',   time: '11:00' },
    { id: 4, title: 'UÇAĞA YÜKLENDİ /',   subtitle: 'LOADED TO AIRCRAFT',  desc: 'Son barkod okuması bekleniyor / Awaiting barcode',     status: 'IN_TRANSIT', time: null   },
    { id: 5, title: 'VARIŞ BANDINA YÖNLENDİRİLDİ /', subtitle: 'DIRECTED TO ARRIVAL CAROUSEL', desc: '', status: 'DELIVERED', time: null },
  ];

  const statusOrder = ['CHECKIN', 'XRAY_SCAN', 'LOADING', 'IN_TRANSIT', 'ARRIVED', 'DELIVERED'];
  const currentIdx = statusOrder.indexOf(baggageStatus);

  const getStepState = (stepStatus: string) => {
    const stepIdx = statusOrder.indexOf(stepStatus);
    if (baggageStatus === 'IDLE') return 'pending';
    if (stepIdx < currentIdx) return 'completed';
    if (stepIdx === currentIdx) return 'active';
    return 'pending';
  };

  const isDamaged = currentScenario === 'DAMAGE' || baggageDetails.hasPostflightDamage;

  return (
    <div
      className="w-full max-w-[370px] mx-auto z-10 relative flex flex-col select-none rounded-[44px] overflow-hidden"
      style={{
        height: '820px',
        background: '#1c1c1e',
        border: '8px solid #2c2c2e',
        boxShadow: '0 30px 80px -10px rgba(0,0,0,0.9), 0 0 0 1px rgba(255,255,255,0.06), inset 0 0 20px rgba(0,0,0,0.8)',
      }}
    >
      {/* Dynamic Island */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-50">
        <AnimatePresence>
          {analysisPhase === 'scanning' ? (
            <motion.div
              key="scanning"
              initial={{ width: 110, height: 28 }}
              animate={{ width: 200, height: 36 }}
              exit={{ width: 110, height: 28 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="flex items-center justify-center gap-2 overflow-hidden"
              style={{ background: '#000', borderRadius: '22px' }}
            >
              <div className="w-2 h-2 rounded-full bg-[#007aff] animate-pulse" />
              <span className="text-white text-[9px] font-bold">AI Analiz<AnimatedDots /></span>
              <Cpu className="w-3 h-3 text-[#007aff] animate-spin" />
            </motion.div>
          ) : analysisPhase === 'result_ok' ? (
            <motion.div
              key="ok"
              initial={{ width: 110, height: 28 }}
              animate={{ width: 190, height: 32 }}
              exit={{ width: 110, height: 28 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="flex items-center justify-center gap-2 overflow-hidden"
              style={{ background: '#000', borderRadius: '22px' }}
            >
              <CheckCircle2 className="w-3 h-3 text-[#28a745]" />
              <span className="text-white text-[9px] font-bold">Hasarsız — Kaydedildi</span>
            </motion.div>
          ) : analysisPhase === 'result_damaged' ? (
            <motion.div
              key="damaged"
              initial={{ width: 110, height: 28 }}
              animate={{ width: 190, height: 32 }}
              exit={{ width: 110, height: 28 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              className="flex items-center justify-center gap-2 overflow-hidden"
              style={{ background: '#000', borderRadius: '22px' }}
            >
              <AlertTriangle className="w-3 h-3 text-[#e30613] animate-pulse" />
              <span className="text-white text-[9px] font-bold">Hasar Tespit Edildi</span>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              className="flex items-center justify-center gap-2"
              style={{ width: 110, height: 28, background: '#000', borderRadius: '20px' }}
            >
              <div className="w-2 h-2 rounded-full bg-[#111]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#1a1a2e] flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-sky-500/80" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Phone Screen */}
      <div className="w-full h-full rounded-[36px] overflow-hidden flex flex-col bg-white relative" style={{ paddingTop: '14px' }}>

        {/* Status Bar */}
        <div className="flex items-center justify-between px-6 py-1" style={{ background: '#e30613' }}>
          <span className="text-[11px] text-white font-bold">9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-white font-bold">5G</span>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35"/>
              <rect x="1.5" y="1.5" width="19" height="9" rx="2.5" fill="white"/>
              <rect x="22" y="3.5" width="2.5" height="5" rx="1.25" fill="white" fillOpacity="0.4"/>
            </svg>
          </div>
        </div>

        {/* BLG Header */}
        <div style={{ background: 'linear-gradient(135deg, #e30613, #c0050f)' }} className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md shrink-0">
              <span className="text-[8px] font-black text-[#e30613] tracking-tight">BLG</span>
            </div>
            <div>
              <div className="text-white font-black text-[11px] tracking-wider leading-none">BAGAJIM GÜVENDE</div>
              <div className="text-white/75 text-[8px] font-semibold">MY BAGGAGE IS SAFE</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Bell className="w-5 h-5 text-white/80" />
              {activeNotification && <div className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-yellow-400 rounded-full" />}
            </div>
            <Settings className="w-5 h-5 text-white/80" />
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-[#f2f2f7]" style={{ scrollbarWidth: 'none' }}>

          {/* Active Notification Banner */}
          <AnimatePresence>
            {activeNotification && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mx-3 mt-3 overflow-hidden">
                <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${
                  activeNotification.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                  activeNotification.type === 'danger'  ? 'bg-red-50 border-red-200 text-red-800' :
                  activeNotification.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
                  'bg-blue-50 border-blue-200 text-blue-800'
                }`}>
                  {activeNotification.type === 'success' ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />}
                  <div className="flex-1">
                    <div className="text-[10px] font-black">{activeNotification.title}</div>
                    <div className="text-[9px] mt-0.5 leading-normal opacity-80">{activeNotification.message}</div>
                  </div>
                  <button onClick={() => clearNotification()} className="opacity-40 hover:opacity-100 p-0.5"><X className="w-3.5 h-3.5" /></button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* PNR Card */}
          <div className="bg-white mx-3 mt-3 rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                {[['PNR','ABCXYZ'],['Yolcu','JOHN DOE'],['Uçuş','TK 123 (IST → LHR)'],['Barkod','TR-987654321']].map(([k,v]) => (
                  <div key={k} className="flex items-center gap-2 text-[11px]">
                    <span className="text-gray-400 font-bold w-10 shrink-0">{k}:</span>
                    <span className="font-bold text-gray-800">{v}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <div className="w-14 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1e3a5f, #2d5986)' }}>
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <rect x="6" y="9" width="16" height="14" rx="3" stroke="white" strokeWidth="1.5"/>
                    <path d="M10 9V7C10 6.45 10.45 6 11 6H17C17.55 6 18 6.45 18 7V9" stroke="white" strokeWidth="1.5"/>
                    <line x1="14" y1="11" x2="14" y2="21" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
                    <line x1="9" y1="16" x2="19" y2="16" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
                  </svg>
                </div>
                <div className="px-1.5 py-0.5 rounded-md text-[7px] font-black text-center leading-tight" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)', color: 'white' }}>
                  AI GÜVENLİK<br/>KONTROLÜ<br/><span className="font-normal text-green-100">AI SECURITY CHECK</span>
                </div>
              </div>
            </div>
          </div>

          {/* Failsafe AI Panel */}
          <AnimatePresence>
            {failsafeAIResults && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="mx-3 mt-3 overflow-hidden rounded-2xl border-2 border-blue-500 bg-white shadow-md"
              >
                {/* High tech blue header */}
                <div className="px-4 py-3 flex items-center gap-2.5 bg-gradient-to-r from-blue-500 to-blue-700">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                    <Cpu className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-black text-[11px] tracking-wide">🔍 OTONOM KİMLİK EŞLEŞTİRME</div>
                    <div className="text-blue-100 text-[8px] font-semibold">FAILSAFE AI: PHYSICAL BAGGAGE MATCHING</div>
                  </div>
                  <div>
                    <span className="text-[8px] font-black bg-white/20 text-white px-2 py-0.5 rounded-full animate-pulse">AKTİF</span>
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-3 relative">
                  <div className="text-[9px] font-semibold text-gray-500 leading-normal">
                    Barkod yırtılması nedeniyle lazer okuyucu başarısız oldu. Yolcu bagaj fiziksel özellikleri (Renk, Ağırlık, Hacim) veritabanıyla eşleştiriliyor.
                  </div>

                  {/* Step lists with matches */}
                  <div className="flex flex-col gap-2">
                    {[
                      { 
                        label: 'Renk Analizi', 
                        value: failsafeAIResults.matchedDetails.colorMatch, 
                        active: failsafeAIResults.matchedDetails.colorMatch !== 'Aranıyor...' 
                      },
                      { 
                        label: 'Kantar Ağırlık Analizi', 
                        value: failsafeAIResults.matchedDetails.weightMatch, 
                        active: failsafeAIResults.matchedDetails.weightMatch !== 'Aranıyor...' 
                      },
                      { 
                        label: '3D Geometri Analizi', 
                        value: failsafeAIResults.matchedDetails.shapeMatch, 
                        active: failsafeAIResults.matchedDetails.shapeMatch !== 'Aranıyor...' 
                      },
                    ].map((step, sIdx) => (
                      <div key={sIdx} className={`rounded-xl p-2.5 flex items-center justify-between border ${step.active ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100'}`}>
                        <div>
                          <div className="text-[8px] text-gray-400 font-bold uppercase">{step.label}</div>
                          <div className="text-[10px] font-black text-gray-800 mt-0.5">{step.value}</div>
                        </div>
                        <div className="shrink-0">
                          {step.active ? (
                            <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center text-white text-[9px] font-black">✓</div>
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-blue-500 border-t-transparent animate-spin" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Confidence score & Match info */}
                  <div className="bg-blue-50 rounded-xl p-3 flex items-center justify-between border border-blue-200">
                    <div>
                      <div className="text-[8px] text-blue-800 font-bold">EŞLEŞEN YOLCU</div>
                      <div className="text-[11px] font-black text-blue-950 mt-0.5">
                        {failsafeAIResults.matchName || 'Yapay Zeka Arıyor...'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[8px] text-blue-800 font-bold">GÜVEN SKORU</div>
                      <div className="text-[13px] font-black text-blue-950 mt-0.5 animate-pulse">
                        {failsafeAIResults.confidence > 0 ? `%${failsafeAIResults.confidence}` : 'Hesaplanıyor...'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Delay / VIP Fast Track Panel */}
          <AnimatePresence>
            {delayAlertActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mx-3 mt-3 overflow-hidden rounded-2xl border-2 border-yellow-600 bg-white shadow-md"
              >
                <div className="px-4 py-3 flex items-center gap-2.5 bg-gradient-to-r from-yellow-600 to-yellow-700">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-white animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-black text-[11px] tracking-wide">⚡ KRİTİK ROTASYON AKTİF</div>
                    <div className="text-yellow-100 text-[8px] font-semibold">VIP BAGGAGE FAST TRACK SYSTEM</div>
                  </div>
                  <div>
                    <span className="text-[8px] font-black bg-white/20 text-white px-2 py-0.5 rounded-full">ALARM</span>
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-2.5">
                  <div className="text-[10px] font-black text-yellow-800">Uçuş Bağlantısı Sıkışık (15 Dk Kalan Rota)</div>
                  <div className="text-[9px] text-yellow-700 leading-normal">
                    Bagajınız uçağın kalkışına kalan az süre nedeniyle VIP yönlendirici ile otonom hızlı hatta alınmıştır.
                  </div>

                  {/* Progress details */}
                  <div className="rounded-xl p-3 flex items-start gap-2.5 bg-yellow-50 border border-yellow-200">
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-600 mt-1 animate-ping shrink-0" />
                    <div>
                      <div className="text-[9px] font-black text-yellow-900">Otonom Çekici Arabası Devrede</div>
                      <div className="text-[8px] text-yellow-800 leading-normal mt-0.5">
                        En kısa aprona yönlendirme rotası çizildi. VIP tünel transferi tahmini 4.5 dakika sürecektir.
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Journey Section */}
          <div className="mx-3 mt-3 mb-1">
            <div className="text-[11px] font-black text-gray-800 tracking-wide">
              BAGAJ YOLCULUĞU / <span className="font-semibold text-gray-500">BAGGAGE JOURNEY</span>
            </div>
          </div>

          <div className="bg-white mx-3 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {journeySteps.map((step, idx) => {
              const state = getStepState(step.status);
              const isCompleted = state === 'completed';
              const isActive    = state === 'active';
              const isPending   = state === 'pending';
              const isLast      = idx === journeySteps.length - 1;
              const circleBg    = isCompleted ? '#16a34a' : isActive ? '#007aff' : '#e5e7eb';
              return (
                <div key={step.id} className={`px-4 py-3 flex items-start gap-3 relative ${!isLast ? 'border-b border-gray-100' : ''} ${isActive ? 'bg-blue-50/30' : ''}`}>
                  {!isLast && <div className="absolute left-[28px] top-[44px] bottom-0 w-0.5" style={{ background: isCompleted ? '#16a34a' : '#e5e7eb' }} />}
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 z-10 shadow-sm" style={{ background: circleBg }}>
                    {isCompleted ? <CheckCircle2 className="w-4 h-4 text-white" /> : isActive ? <div className="w-2 h-2 rounded-full bg-white animate-pulse" /> : <div className="w-2 h-2 rounded-full bg-gray-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <div>
                        <div className={`text-[10px] font-black leading-tight ${isPending ? 'text-gray-400' : 'text-gray-800'}`}>{step.title}</div>
                        <div className={`text-[9px] font-semibold ${isPending ? 'text-gray-300' : 'text-gray-500'}`}>{step.subtitle}</div>
                      </div>
                      {step.time && isCompleted && (
                        <span className="text-[8px] font-black px-1.5 py-0.5 rounded-md shrink-0" style={{ background: '#dcfce7', color: '#16a34a' }}>{step.time} ✓</span>
                      )}
                      {isActive && (
                        <span className="text-[8px] font-black px-1.5 py-0.5 rounded-md shrink-0 animate-pulse" style={{ background: '#dbeafe', color: '#2563eb' }}>
                          <Clock className="w-2.5 h-2.5 inline mr-0.5" />Devam Ediyor
                        </span>
                      )}
                    </div>
                    {!isPending && step.desc && (
                      <div className="mt-0.5 text-[9px] text-gray-400 leading-normal">{step.desc}</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ══════════════════════════════════════════════
              AI ANALİZ KARTI — Ana Yeni Özellik
          ══════════════════════════════════════════════ */}
          <AnimatePresence mode="wait">
            {showCompareModel && (
              <motion.div key="compare_model" initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }} className="mx-3 mt-3">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-red-200" style={{ border: '1.5px solid #dc2626' }}>
                  {/* Red/Black header */}
                  <div className="px-4 py-3 flex items-center gap-2.5 bg-gradient-to-r from-red-600 to-red-800">
                    <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-white font-black text-[11px] uppercase tracking-wide">🚨 AI MEVCUT HASAR ÇAKIŞMASI</div>
                      <div className="text-red-100 text-[8px] font-semibold">PRE-EXISTING DAMAGE — CLAIM REJECTED</div>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    {/* Side-by-side 3D comparison */}
                    <div>
                      <div className="text-[9px] font-black text-gray-700 mb-2 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-red-600" />
                        3D Mesh Hizalama Analizi (Mesh Alignment)
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                          <div className="rounded-xl overflow-hidden relative" style={{ height: 100, background: '#fffbeb', border: '1.5px solid #fef3c7' }}>
                            <ThreeBaggage color={baggageDetails.color} hasPreflightDamage={true} hasPostflightDamage={false} showPreflightMarker={true} showPostflightMarker={false} preflightDamageLocation={baggageDetails.preflightDamageLocation} rotate={false} />
                            <div className="absolute top-1 left-1 rounded-full text-[7px] font-black px-1.5 py-0.5 bg-amber-500 text-white">CHECK-IN</div>
                          </div>
                          <div className="text-center py-1 rounded-lg text-[8px] font-black" style={{ background: '#fffbeb', color: '#d97706' }}>
                            DENT-04 (Sağ Alt Köşe)
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="rounded-xl overflow-hidden relative" style={{ height: 100, background: '#fff5f5', border: '1.5px solid #fee2e2' }}>
                            <ThreeBaggage color={baggageDetails.color} hasPreflightDamage={true} hasPostflightDamage={false} showPreflightMarker={true} showPostflightMarker={false} preflightDamageLocation={baggageDetails.preflightDamageLocation} rotate={false} />
                            <div className="absolute top-1 left-1 rounded-full text-[7px] font-black px-1.5 py-0.5 bg-red-600 text-white">VARIŞ</div>
                          </div>
                          <div className="text-center py-1 rounded-lg text-[8px] font-black" style={{ background: '#fff5f5', color: '#dc2626' }}>
                            DENT-04 (Sağ Alt Köşe)
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Fraud Metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Geometri Eşleşmesi', value: '%99.4', color: '#dc2626' },
                        { label: 'Hasar Değişimi', value: '%0.0 (Fark Yok)', color: '#16a34a' },
                        { label: 'Check-in Kaydı', value: 'Mevcut (DENT-04)', color: '#d97706' },
                        { label: 'Tazminat Kararı', value: 'REDDEDİLDİ', color: '#dc2626' },
                      ].map(({ label, value, color }) => (
                        <div key={label} className="rounded-xl px-3 py-2 bg-gray-50 border border-gray-100">
                          <div className="text-[8px] text-gray-500 font-medium">{label}</div>
                          <div className="text-[11px] font-black mt-0.5" style={{ color }}>{value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Warning Box */}
                    <div className="rounded-xl px-3 py-2.5 flex items-start gap-2 bg-red-50 border border-red-200">
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[9px] font-black text-red-800">Yapay Zeka Hasar Doğrulaması</div>
                        <div className="text-[8px] text-red-700 leading-normal mt-0.5">
                          Tarafınızca bildirilen hasarın uçuştan önce check-in sırasında zaten var olduğu 3D mesh çakıştırması ile kanıtlanmıştır. Tazminat talebiniz reddedilmiştir.
                        </div>
                      </div>
                    </div>

                    {/* Miles & Smiles section for claimStatus */}
                    <div className="rounded-2xl p-4 flex flex-col gap-3 bg-gray-50 border border-gray-100">
                      <div className="text-[10px] font-black text-gray-800">Hasar Dosyası Durumu</div>
                      {claimStatus === 'REJECTED' && (
                        <div className="rounded-xl p-3 flex items-center gap-2 bg-red-100 border border-red-200">
                          <X className="w-5 h-5 text-red-600 shrink-0" />
                          <div>
                            <div className="text-[9px] font-black text-red-800">Tazminat Reddedildi</div>
                            <div className="text-[8px] text-red-700 font-mono">Blockchain Kayıt Kodu: REJ-994</div>
                          </div>
                        </div>
                      )}
                      <button onClick={() => rejectCompensation()} className="w-full py-2 rounded-xl text-[9px] font-bold text-gray-500 cursor-pointer bg-white border border-gray-200 hover:bg-gray-100">
                        Kapat ve Temsilciye Yönlendir
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {analysisPhase === 'scanning' && !showCompareModel && (
              <motion.div key="scanning" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mx-3 mt-3">
                <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'rgba(0,122,255,0.08)' }}>
                      <Cpu className="w-4 h-4 text-[#007aff] animate-spin" />
                    </div>
                    <div>
                      <div className="text-[11px] font-black text-gray-800">AI Valiz Analizi<AnimatedDots /></div>
                      <div className="text-[9px] text-gray-500">Edge AI 3D Mesh Taraması — YOLOv8</div>
                    </div>
                  </div>
                  <ScanProgressBar progress={scanProgress} />
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {[
                      { label: 'Renk Analizi', done: scanProgress > 30 },
                      { label: 'Yüzey Tarama', done: scanProgress > 60 },
                      { label: 'Mesh Karşıl.', done: scanProgress > 90 },
                    ].map(({ label, done }) => (
                      <div key={label} className="rounded-xl py-2 px-1" style={{ background: done ? '#f0fdf4' : '#f9f9fe', border: `0.5px solid ${done ? '#86efac' : 'rgba(0,0,0,0.05)'}` }}>
                        <div className="text-[7px] font-semibold" style={{ color: done ? '#16a34a' : '#8e8e93' }}>{done ? '✓' : '⋯'}</div>
                        <div className="text-[7px] font-bold mt-0.5" style={{ color: done ? '#16a34a' : '#8e8e93' }}>{label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="text-[8px] text-gray-400 text-center font-medium">
                    Blockchain kaydı hazırlanıyor — Hyperledger Fabric
                  </div>
                </div>
              </motion.div>
            )}

            {analysisPhase === 'result_ok' && !showCompareModel && (
              <motion.div key="result_ok" initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }} className="mx-3 mt-3">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm" style={{ border: '0.5px solid rgba(22,163,74,0.2)' }}>
                  {/* Green header */}
                  <div className="px-4 py-3 flex items-center gap-2.5" style={{ background: 'linear-gradient(135deg, #16a34a, #15803d)' }}>
                    <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-black text-[12px]">✓ HASARSIZ ÇIKTI</div>
                      <div className="text-green-100 text-[8px] font-semibold">AI SECURITY SCAN — NO DAMAGE DETECTED</div>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-3">
                    {/* 3D model */}
                    <div className="rounded-xl overflow-hidden" style={{ height: 120, background: '#f0fdf4', border: '0.5px solid #86efac' }}>
                      <ThreeBaggage color={baggageDetails.color} hasPreflightDamage={false} hasPostflightDamage={false} showPreflightMarker={false} showPostflightMarker={false} rotate={true} />
                    </div>

                    {/* Metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Mesh Uyumu', value: '%99.2', color: '#16a34a' },
                        { label: 'Hasar Puanı', value: '0 / 100', color: '#16a34a' },
                        { label: 'Tarama Süresi', value: '2.8s', color: '#007aff' },
                        { label: 'Güven Skoru', value: '98.4%', color: '#007aff' },
                      ].map(({ label, value, color }) => (
                        <div key={label} className="rounded-xl px-3 py-2" style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.05)' }}>
                          <div className="text-[8px] text-gray-500 font-medium">{label}</div>
                          <div className="text-[13px] font-black mt-0.5" style={{ color }}>{value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Blockchain confirmation */}
                    <div className="rounded-xl px-3 py-2.5 flex items-start gap-2" style={{ background: '#f0fdf4', border: '0.5px solid #86efac' }}>
                      <div className="w-5 h-5 rounded-full bg-[#16a34a] flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      </div>
                      <div>
                        <div className="text-[9px] font-black text-green-800">Blockchain'e Kaydedildi</div>
                        <div className="text-[8px] text-green-700 font-mono mt-0.5">HASARSIZ — Hyperledger Fabric ✓</div>
                        <div className="text-[8px] text-green-600 mt-0.5">Yolcunuz bagajını güvenle alabilir.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {analysisPhase === 'result_damaged' && !showCompareModel && (
              <motion.div key="result_damaged" initial={{ opacity: 0, scale: 0.96, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 26 }} className="mx-3 mt-3">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm" style={{ border: '0.5px solid rgba(220,38,38,0.2)' }}>
                  {/* Red header */}
                  <div className="px-4 py-3 flex items-center gap-2.5" style={{ background: 'linear-gradient(135deg, #e30613, #900008)' }}>
                    <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-white animate-pulse" />
                    </div>
                    <div>
                      <div className="text-white font-black text-[12px]">⚠ HASAR TESPİT EDİLDİ</div>
                      <div className="text-red-200 text-[8px] font-semibold">AI SCAN — STRUCTURAL DAMAGE DETECTED</div>
                    </div>
                    <div className="ml-auto">
                      <div className="ios-badge text-[8px] font-black" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}>Blokzincire Kaydedildi</div>
                    </div>
                  </div>

                  <div className="p-4 flex flex-col gap-3">

                    {/* Side-by-side 3D comparison */}
                    <div>
                      <div className="text-[9px] font-black text-gray-700 mb-2 flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5 text-[#007aff]" />
                        AI 3D Karşılaştırma Analizi — Check-in vs Varış
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex flex-col gap-1">
                          <div className="rounded-xl overflow-hidden" style={{ height: 100, background: '#f0fdf4', border: '1.5px solid #86efac' }}>
                            <ThreeBaggage color={baggageDetails.color} hasPreflightDamage={false} hasPostflightDamage={false} showPreflightMarker={false} showPostflightMarker={false} rotate={false} />
                          </div>
                          <div className="text-center py-1 rounded-lg text-[8px] font-black" style={{ background: '#f0fdf4', color: '#16a34a' }}>
                            ✓ CHECK-IN (Hasarsız)
                          </div>
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="rounded-xl overflow-hidden relative" style={{ height: 100, background: '#fff5f5', border: '1.5px solid #fca5a5' }}>
                            <ThreeBaggage color={baggageDetails.color} hasPreflightDamage={false} hasPostflightDamage={true} showPreflightMarker={false} showPostflightMarker={true} postflightDamageLocation={baggageDetails.postflightDamageLocation} rotate={false} />
                            <div className="absolute top-1 right-1 rounded-full text-[7px] font-black px-1.5 py-0.5" style={{ background: '#e30613', color: 'white' }}>HASAR</div>
                          </div>
                          <div className="text-center py-1 rounded-lg text-[8px] font-black" style={{ background: '#fff5f5', color: '#e30613' }}>
                            ⚠ VARIŞ (Hasarlı)
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Damage metrics */}
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { label: 'Hasar Türü', value: 'Yapısal', color: '#e30613' },
                        { label: 'Hasar Puanı', value: '67 / 100', color: '#e30613' },
                        { label: 'Mesh Delta', value: '14.3%', color: '#d97706' },
                        { label: 'Konum', value: 'Ön Yüzey', color: '#d97706' },
                      ].map(({ label, value, color }) => (
                        <div key={label} className="rounded-xl px-3 py-2" style={{ background: '#fff5f5', border: '0.5px solid rgba(220,38,38,0.12)' }}>
                          <div className="text-[8px] text-gray-500 font-medium">{label}</div>
                          <div className="text-[12px] font-black mt-0.5" style={{ color }}>{value}</div>
                        </div>
                      ))}
                    </div>

                    {/* Blockchain proof */}
                    <div className="rounded-xl px-3 py-2.5 flex items-start gap-2" style={{ background: '#fff5f5', border: '0.5px solid rgba(220,38,38,0.15)' }}>
                      <AlertTriangle className="w-4 h-4 text-[#e30613] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[9px] font-black text-red-800">Hasar Kanıtı Blockchain'e Kaydedildi</div>
                        <div className="text-[8px] text-red-700 font-mono mt-0.5">HASARLI — Hyperledger Fabric ✓</div>
                        <div className="text-[8px] text-red-600 mt-0.5">Hasar raporu açabilir, tazminat başvurusu yapabilirsiniz.</div>
                      </div>
                    </div>

                    {/* Report button */}
                    <button
                      onClick={() => setReportOpen(r => !r)}
                      className="w-full py-3 rounded-2xl font-black text-[12px] text-white flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer"
                      style={{ background: 'linear-gradient(135deg, #e30613, #900008)', boxShadow: '0 4px 14px rgba(227,6,19,0.30)' }}
                    >
                      <FileText className="w-4 h-4" />
                      HASAR RAPORUNA BAŞVUR
                      <ChevronRight className={`w-4 h-4 transition-transform ${reportOpen ? 'rotate-90' : ''}`} />
                    </button>

                    {/* Inline Report Form */}
                    <AnimatePresence>
                      {reportOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="rounded-2xl p-4 flex flex-col gap-3" style={{ background: '#f9f9fe', border: '0.5px solid rgba(0,0,0,0.06)' }}>
                            <div className="text-[11px] font-black text-gray-800">Tazminat Talebi — Miles&Smiles</div>
                            <div className="text-[9px] text-gray-600 leading-normal">
                              1500 Mil tazminatınızı alabilmek için Miles&Smiles kart numaranızı girerek doğrulayın.
                            </div>

                            {claimStatus !== 'NONE' ? (
                              <>
                                {claimStatus === 'PENDING' && (
                                  <div className="flex gap-2">
                                    <input
                                      type="text"
                                      placeholder="Örn: TK123456789"
                                      value={cardInput}
                                      onChange={e => setCardInput(e.target.value.toUpperCase())}
                                      disabled={milesSmilesStatus === 'VALIDATING' || milesSmilesStatus === 'VALID'}
                                      className="flex-1 bg-white border border-gray-200 text-gray-800 rounded-xl px-3 py-2 text-xs font-bold font-mono focus:outline-none focus:border-red-400"
                                    />
                                    <button
                                      onClick={() => validateMilesSmiles(cardInput)}
                                      disabled={!cardInput || milesSmilesStatus === 'VALIDATING' || milesSmilesStatus === 'VALID'}
                                      className="px-3.5 py-2 rounded-xl font-black text-[10px] text-white cursor-pointer disabled:opacity-50"
                                      style={{ background: '#e30613' }}
                                    >
                                      {milesSmilesStatus === 'VALIDATING' ? '...' : 'Doğrula'}
                                    </button>
                                  </div>
                                )}
                                {milesSmilesStatus === 'VALIDATING' && <span className="text-[8px] text-amber-600 font-semibold animate-pulse">API üzerinden kart doğrulanıyor...</span>}
                                {milesSmilesStatus === 'VALID' && <span className="text-[8px] text-green-600 font-bold">✓ Doğrulandı. 1500 Mil aktarıldı.</span>}
                                {milesSmilesStatus === 'INVALID' && <span className="text-[8px] text-red-500 font-bold">"TK" ile başlayan 9 haneli kart no girin.</span>}
                                {claimStatus === 'ACCEPTED' && (
                                  <div className="rounded-xl p-3 flex items-center gap-2" style={{ background: '#f0fdf4', border: '0.5px solid #86efac' }}>
                                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                                    <div>
                                      <div className="text-[9px] font-black text-green-800">Talep Kabul Edildi</div>
                                      <div className="text-[8px] text-green-700">1500 Mil {milesSmilesNumber ? `(${milesSmilesNumber})` : ''} hesabına aktarıldı.</div>
                                    </div>
                                  </div>
                                )}
                                {claimStatus === 'REJECTED' && (
                                  <div className="rounded-xl p-3 flex items-center gap-2" style={{ background: '#fff5f5', border: '0.5px solid #fca5a5' }}>
                                    <X className="w-5 h-5 text-red-500 shrink-0" />
                                    <div>
                                      <div className="text-[9px] font-black text-red-800">Talep Reddedildi</div>
                                      <div className="text-[8px] text-red-700">Check-in kaydında hasar zaten mevcuttu.</div>
                                    </div>
                                  </div>
                                )}
                                <button onClick={() => rejectCompensation()} className="py-2 rounded-xl text-[9px] font-bold text-gray-500 cursor-pointer" style={{ background: 'rgba(0,0,0,0.04)', border: '0.5px solid rgba(0,0,0,0.08)' }}>
                                  Teklifi Reddet
                                </button>
                              </>
                            ) : (
                              <div className="text-[9px] text-gray-500 py-2 text-center">
                                Hasar raporu için önce simülasyondan HASAR & TAZMİNAT senaryosunu çalıştırın.
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stuck / Drone Intervention Panel */}
          <AnimatePresence>
            {isBaggageStuck && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="mx-3 mt-2 overflow-hidden rounded-2xl border-2 border-red-600 bg-white shadow-md"
              >
                {/* Warning Header */}
                <div className="px-4 py-3 flex items-center gap-2.5 bg-gradient-to-r from-red-600 to-red-800">
                  <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-white animate-bounce" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-black text-[11px] tracking-wide">🚨 BANT SIKIŞMA DETEKTÖRÜ</div>
                    <div className="text-red-100 text-[8px] font-semibold">CONVEYOR OBSTRUCTION DETECTED</div>
                  </div>
                  <div>
                    <div className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
                  </div>
                </div>

                <div className="p-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-[8px] text-gray-400 font-bold">ENGEL TESPİT EDİLEN ALAN</div>
                      <div className="text-[11px] font-black text-gray-800 mt-0.5">{stuckConveyorSector || 'Tünel Sektör 4B'}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[8px] text-gray-400 font-bold">MÜDAHALE DURUMU</div>
                      <div className="text-[9px] font-black text-red-600 mt-0.5">DRONE MÜDAHALESİ AKTİF</div>
                    </div>
                  </div>

                  {/* Animated spinner + drone detail */}
                  <div className="rounded-xl p-3 flex items-center gap-3 bg-red-50 border border-red-200">
                    <div className="shrink-0 relative w-6 h-6 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-2 border-red-500 border-t-transparent animate-spin" />
                      <Cpu className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[9px] font-black text-red-900">Otonom Drone Müdahalesi Devam Ediyor</div>
                      <div className="text-[8px] text-red-800 leading-normal mt-0.5">
                        Sıkışıklığı gidermek için mekanik itici drone tünele sevk edildi. İşlem sürüyor...
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* BİLDİRİMLER */}
          <div className="mx-3 mt-3 mb-1">
            <div className="text-[11px] font-black text-gray-800 tracking-wide">
              BİLDİRİMLER / <span className="font-semibold text-gray-500">NOTIFICATIONS</span>
            </div>
          </div>
          <div className="bg-white mx-3 mb-4 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            {baggageStatus === 'IDLE' ? (
              <div className="px-4 py-4 text-[9px] text-gray-400 text-center">Simülasyonu başlatınca bildirimler burada görünür.</div>
            ) : (
              <div className="px-4 py-2.5 flex items-start gap-2">
                <span className="text-[12px]">{analysisPhase === 'result_ok' ? '🟢' : analysisPhase === 'result_damaged' ? '🔴' : '🟡'}</span>
                <span className="text-[9px] text-gray-600 font-medium leading-normal">
                  {analysisPhase === 'result_ok' && 'Bagajınız AI taramasından hasarsız geçti. Teslim alabilirsiniz.'}
                  {analysisPhase === 'result_damaged' && 'Varış taramasında hasar saptandı. Lütfen raporu inceleyin.'}
                  {analysisPhase === 'scanning' && 'AI taraması devam ediyor...'}
                  {analysisPhase === 'idle' && `Bagajınız ${timelineStep}. adımda. Takip ediliyor.`}
                </span>
              </div>
            )}
          </div>

        </div>{/* end scroll */}

        {/* Bottom action buttons */}
        <div className="px-3 py-2 flex gap-2 bg-white border-t border-gray-100 shrink-0">
          <button
            onClick={() => {
              if (analysisPhase === 'result_damaged') {
                setReportOpen(true);
              } else {
                setNotification('Hasar Bildirimi', 'Varış taraması tamamlanmadan rapor açılamaz.', 'warning');
              }
            }}
            className="flex-1 py-2.5 rounded-2xl font-black text-[10px] text-white flex flex-col items-center justify-center active:scale-95 transition-all cursor-pointer"
            style={{ background: isDamaged && analysisPhase === 'result_damaged' ? 'linear-gradient(135deg, #e30613, #900008)' : '#8e8e93' }}
          >
            <AlertCircle className="w-4 h-4 mb-0.5" />
            HASAR BİLDİR
            <span className="font-normal text-[7px] opacity-80">REPORT DAMAGE</span>
          </button>
          <button
            onClick={() => {
              const state = useSimStore.getState();
              const last = state.blockchainLedger.slice(-1)[0];
              setNotification('Blockchain Kanıtı', `Son Blok: ${last?.hash || 'Henüz kayıt yok'} — ${last?.action || ''}`, 'info');
            }}
            className="flex-1 py-2.5 rounded-2xl font-black text-[10px] text-white flex flex-col items-center justify-center active:scale-95 transition-all cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #0058bc, #007aff)' }}
          >
            <ShieldCheck className="w-4 h-4 mb-0.5" />
            BLOCKCHAIN KANITI
            <span className="font-normal text-[7px] opacity-80">SEE BLOCKCHAIN PROOF</span>
          </button>
        </div>

        {/* Bottom Nav */}
        <div className="px-2 pt-2 pb-3 flex items-center justify-around shrink-0 bg-white" style={{ borderTop: '0.5px solid rgba(0,0,0,0.06)' }}>
          {[
            { id: 'home',    icon: Home,       label: 'Ana Sayfa' },
            { id: 'flights', icon: Plane,       label: 'Uçuşlarım' },
            { id: 'profile', icon: User,        label: 'Profil' },
            { id: 'help',    icon: HelpCircle,  label: 'Yardım' },
          ].map(({ id, icon: Icon, label }) => {
            const isActive = activeBottomTab === id;
            return (
              <button key={id} onClick={() => setActiveBottomTab(id as typeof activeBottomTab)} className="flex flex-col items-center gap-0.5 px-2 cursor-pointer">
                <Icon className="w-5 h-5" style={{ color: isActive ? '#007aff' : '#8e8e93' }} />
                <span className="text-[8px] font-bold" style={{ color: isActive ? '#007aff' : '#8e8e93' }}>{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
