import React, { useRef, useEffect } from 'react';
import { CameraOff } from 'lucide-react';
import { useSimStore } from '../../store/useSimStore';

interface WebcamPanelProps {
  isWebcamActive: boolean;
  isWebcamScanning: boolean;
  setWebcamActive: (active: boolean) => void;
  setWebcamScanning: (scanning: boolean) => void;
}

export const WebcamPanel: React.FC<WebcamPanelProps> = ({ isWebcamActive, isWebcamScanning, setWebcamActive, setWebcamScanning }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let stream: MediaStream | null = null;
    if (isWebcamActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: { width: 480, height: 360 } })
        .then((s) => { stream = s; if (videoRef.current) videoRef.current.srcObject = s; })
        .catch(() => {
          setWebcamActive(false);
          useSimStore.getState().setNotification('Kamera Hatası', 'Kamera erişimi engellendi. Lütfen tarayıcı izinlerini kontrol edin.', 'danger');
        });
    }
    return () => { stream?.getTracks().forEach((t) => t.stop()); };
  }, [isWebcamActive, setWebcamActive]);

  return (
    <div className="flex-1 rounded-xl relative overflow-hidden flex items-center justify-center" style={{ background: '#0a0f1b', minHeight: '280px' }}>
      {isWebcamActive ? (
        <div className="w-full h-full relative flex items-center justify-center">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover opacity-80" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-x-0 h-0.5 bg-[#007aff]/40 scanline" />
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-44 h-32 border-2 border-dashed rounded-xl transition-all ${isWebcamScanning ? 'border-[#e30613]' : 'border-[#007aff]'}`} />
          </div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30">
            <button onClick={() => setWebcamScanning(true)} disabled={isWebcamScanning} className="px-4 py-2 rounded-xl font-bold text-xs text-white cursor-pointer ios-btn-secondary" style={{ background: 'rgba(0,122,255,0.85)', color: '#fff' }}>
              {isWebcamScanning ? 'AI Taraması Sürüyor...' : 'AI Otonom Tarama Başlat'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3">
          <CameraOff className="w-10 h-10 text-[#8e8e93]" />
          <div className="text-xs text-[#8e8e93] font-bold">Kamera Canlı Video Akışı Kapalı</div>
          <button onClick={() => setWebcamActive(true)} className="px-4 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-all" style={{ background: 'rgba(0,122,255,0.12)', color: '#007aff', border: '0.5px solid rgba(0,122,255,0.25)' }}>
            Webcam AI Taramasını Başlat
          </button>
        </div>
      )}
    </div>
  );
};
