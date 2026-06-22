import { AnimatePresence, motion } from 'framer-motion';
import { Cpu } from 'lucide-react';

interface FailsafePanelProps {
  failsafeAIResults: {
    scanning: boolean;
    confidence: number;
    matchName: string;
    matchedDetails: {
      colorMatch: string;
      weightMatch: string;
      shapeMatch: string;
    };
  } | null;
}

export const FailsafePanel: React.FC<FailsafePanelProps> = ({ failsafeAIResults }) => (
  <AnimatePresence>
    {failsafeAIResults && (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        className="mx-3 mt-3 overflow-hidden rounded-2xl border-2 border-blue-500 bg-white shadow-md"
      >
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

          <div className="flex flex-col gap-2">
            {[
              { label: 'Renk Analizi', value: failsafeAIResults.matchedDetails.colorMatch, active: failsafeAIResults.matchedDetails.colorMatch !== 'Aranıyor...' },
              { label: 'Kantar Ağırlık Analizi', value: failsafeAIResults.matchedDetails.weightMatch, active: failsafeAIResults.matchedDetails.weightMatch !== 'Aranıyor...' },
              { label: '3D Geometri Analizi', value: failsafeAIResults.matchedDetails.shapeMatch, active: failsafeAIResults.matchedDetails.shapeMatch !== 'Aranıyor...' },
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
);
