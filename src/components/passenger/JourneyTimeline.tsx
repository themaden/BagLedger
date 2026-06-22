import { CheckCircle2, Clock } from 'lucide-react';
import type { BaggageStatusType } from '../../store/useSimStore';

interface JourneyTimelineProps {
  baggageStatus: BaggageStatusType;
}

const journeySteps = [
  { id: 1, title: 'BAGAJ TESLİM EDİLDİ /', subtitle: 'BAGS CHECKED IN', desc: 'Edge AI Hasar Kontrolü: Normal Aşınma / Normal Wear', status: 'CHECKIN' as const, time: '10:15' },
  { id: 2, title: 'BAGAJ AYRIŞTIRILDI /', subtitle: 'BAGGAGE SORTING', desc: 'Dağıtım bandından geçti / Passed distribution line', status: 'XRAY_SCAN' as const, time: '10:30' },
  { id: 3, title: 'APRON TRANSFER /', subtitle: 'APRON TRANSPORT', desc: 'Kargo aracına yüklendi / Loaded to cargo vehicle', status: 'LOADING' as const, time: '11:00' },
  { id: 4, title: 'UÇAĞA YÜKLENDİ /', subtitle: 'LOADED TO AIRCRAFT', desc: 'Son barkod okuması bekleniyor / Awaiting barcode', status: 'IN_TRANSIT' as const, time: null },
  { id: 5, title: 'VARIŞ BANDINA YÖNLENDİRİLDİ /', subtitle: 'DIRECTED TO ARRIVAL CAROUSEL', desc: '', status: 'DELIVERED' as const, time: null },
];

const statusOrder: BaggageStatusType[] = ['CHECKIN', 'XRAY_SCAN', 'LOADING', 'IN_TRANSIT', 'ARRIVED', 'DELIVERED'];

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ baggageStatus }) => {
  const currentIdx = statusOrder.indexOf(baggageStatus);

  const getStepState = (stepStatus: string) => {
    const stepIdx = statusOrder.indexOf(stepStatus as BaggageStatusType);
    if (baggageStatus === 'IDLE') return 'pending';
    if (stepIdx < currentIdx) return 'completed';
    if (stepIdx === currentIdx) return 'active';
    return 'pending';
  };

  return (
    <>
      <div className="mx-3 mt-3 mb-1">
        <div className="text-[11px] font-black text-gray-800 tracking-wide">
          BAGAJ YOLCULUĞU / <span className="font-semibold text-gray-500">BAGGAGE JOURNEY</span>
        </div>
      </div>

      <div className="bg-white mx-3 rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {journeySteps.map((step, idx) => {
          const state = getStepState(step.status);
          const isCompleted = state === 'completed';
          const isActive = state === 'active';
          const isPending = state === 'pending';
          const isLast = idx === journeySteps.length - 1;
          const circleBg = isCompleted ? '#16a34a' : isActive ? '#007aff' : '#e5e7eb';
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
    </>
  );
};
