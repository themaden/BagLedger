import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Cpu } from 'lucide-react';
import { AnimatedDots } from './AnimatedDots';

export type AnalysisPhase = 'idle' | 'scanning' | 'result_ok' | 'result_damaged';

interface DynamicIslandProps {
  analysisPhase: AnalysisPhase;
}

export const DynamicIsland: React.FC<DynamicIslandProps> = ({ analysisPhase }) => (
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
);
