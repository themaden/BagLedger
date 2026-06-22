import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface NotificationBannerProps {
  notification: {
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'danger';
  } | null;
  onClear: () => void;
}

export const NotificationBanner: React.FC<NotificationBannerProps> = ({ notification, onClear }) => (
  <AnimatePresence>
    {notification && (
      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mx-3 mt-3 overflow-hidden">
        <div className={`p-3 rounded-2xl border flex items-start gap-2.5 ${
          notification.type === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
          notification.type === 'danger' ? 'bg-red-50 border-red-200 text-red-800' :
          notification.type === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
          'bg-blue-50 border-blue-200 text-blue-800'
        }`}>
          {notification.type === 'success' ? <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" /> : <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />}
          <div className="flex-1">
            <div className="text-[10px] font-black">{notification.title}</div>
            <div className="text-[9px] mt-0.5 leading-normal opacity-80">{notification.message}</div>
          </div>
          <button onClick={onClear} className="opacity-40 hover:opacity-100 p-0.5"><X className="w-3.5 h-3.5" /></button>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
