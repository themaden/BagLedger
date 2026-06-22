import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Cpu } from 'lucide-react';

interface StuckPanelProps {
  isBaggageStuck: boolean;
  stuckConveyorSector: string;
}

export const StuckPanel: React.FC<StuckPanelProps> = ({ isBaggageStuck, stuckConveyorSector }) => (
  <AnimatePresence>
    {isBaggageStuck && (
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -15 }}
        className="mx-3 mt-2 overflow-hidden rounded-2xl border-2 border-red-600 bg-white shadow-md"
      >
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
);
