import { motion } from 'framer-motion';

export const ScanProgressBar: React.FC<{ progress: number }> = ({ progress }) => (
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
