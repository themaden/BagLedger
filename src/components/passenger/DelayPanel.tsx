import { AnimatePresence, motion } from 'framer-motion';
import { Clock } from 'lucide-react';

interface DelayPanelProps {
  delayAlertActive: boolean;
}

export const DelayPanel: React.FC<DelayPanelProps> = ({ delayAlertActive }) => (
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
);
