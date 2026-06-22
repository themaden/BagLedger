import { create } from 'zustand';
import { runNormalScenario } from './scenarios/normalScenario';
import { runFraudScenario } from './scenarios/fraudScenario';
import { runDamageScenario } from './scenarios/damageScenario';
import { runFailsafeScenario } from './scenarios/failsafeScenario';
import { runDelayScenario } from './scenarios/delayScenario';
import { runStuckScenario } from './scenarios/stuckScenario';
import type { ScenarioContext } from './scenarios/types';

export interface Block {
  index: number;
  timestamp: string;
  previousHash: string;
  hash: string;
  data: string;
  action: string;
}

export interface BaggageDetails {
  id: string;
  owner: string;
  flightNo: string;
  weight: number;
  color: string;
  colorHex: string;
  brand: string;
  hasPreflightDamage: boolean;
  hasPostflightDamage: boolean;
  preflightDamageLocation?: { x: number; y: number; z: number };
  postflightDamageLocation?: { x: number; y: number; z: number };
}

export type ScenarioType = 'IDLE' | 'NORMAL' | 'FRAUD' | 'DAMAGE' | 'FAILSAFE' | 'DELAY' | 'STUCK';
export type BaggageStatusType = 'IDLE' | 'CHECKIN' | 'XRAY_SCAN' | 'LOADING' | 'IN_TRANSIT' | 'ARRIVED' | 'DELIVERED';

interface SimStore {
  currentScenario: ScenarioType;
  baggageStatus: BaggageStatusType;
  baggageDetails: BaggageDetails;
  blockchainLedger: Block[];
  activeNotification: {
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'danger';
  } | null;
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
  claimStatus: 'NONE' | 'PENDING' | 'ACCEPTED' | 'REJECTED';
  showCompareModel: boolean;
  isScanningBarcode: boolean;
  isBarcodeReadable: boolean;
  delayAlertActive: boolean;
  isBaggageStuck: boolean;
  stuckConveyorSector: string;
  timelineStep: number;
  financialStats: {
    fraudSaved: number;
    hoursSaved: number;
    co2Saved: number;
  };
  voiceTranscript: string;
  isRecordingVoice: boolean;
  isWebcamActive: boolean;
  isWebcamScanning: boolean;
  plcLogs: string[];
  milesSmilesNumber: string;
  milesSmilesStatus: 'IDLE' | 'VALIDATING' | 'VALID' | 'INVALID';
  isRadarActive: boolean;

  triggerScenario: (scenario: ScenarioType) => void;
  resetSim: () => void;
  addBlock: (action: string, data: string) => void;
  addPlcLog: (source: string, message: string) => void;
  setBaggageStatus: (status: BaggageStatusType) => void;
  setNotification: (title: string, message: string, type: 'info' | 'success' | 'warning' | 'danger') => void;
  clearNotification: () => void;
  acceptCompensation: () => void;
  rejectCompensation: () => void;
  setCompareModel: (show: boolean) => void;
  startVoiceRecording: () => void;
  setWebcamActive: (active: boolean) => void;
  setWebcamScanning: (scanning: boolean) => void;
  validateMilesSmiles: (num: string) => void;
  setRadarActive: (active: boolean) => void;
}

const calculateHash = (index: number, previousHash: string, timestamp: string, data: string): string => {
  const str = `${index}:${previousHash}:${timestamp}:${data}`;
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const combined = (h2 >>> 0) * 0x100000000 + (h1 >>> 0);
  return '0x' + combined.toString(16).padStart(16, '0');
};

const initialBaggage: BaggageDetails = {
  id: 'TK-849302',
  owner: 'Ahmet Yılmaz',
  flightNo: 'TK1903',
  weight: 22.4,
  color: 'Gece Mavisi',
  colorHex: '#1e293b',
  brand: 'Samsonite Hard Shell',
  hasPreflightDamage: false,
  hasPostflightDamage: false,
  preflightDamageLocation: { x: 0.5, y: -0.3, z: 0.4 },
  postflightDamageLocation: { x: -0.6, y: 0.2, z: -0.2 }
};

const scenarioBaggage: Record<string, Partial<BaggageDetails>> = {
  NORMAL: { id: 'TK-849302', owner: 'Ahmet Yılmaz', flightNo: 'TK1903', weight: 22.4, color: 'Gece Mavisi', colorHex: '#1e293b', brand: 'Samsonite Hard Shell' },
  FRAUD: { id: 'TK-661045', owner: 'Mehmet Kaya', flightNo: 'TK0712', weight: 18.7, color: 'Bordo', colorHex: '#7f1d1d', brand: 'Rimowa Classic' },
  DAMAGE: { id: 'TK-503218', owner: 'Elif Demir', flightNo: 'TK2045', weight: 24.1, color: 'Antrasit', colorHex: '#374151', brand: 'American Tourister' },
  FAILSAFE: { id: 'TK-778901', owner: 'Can Özkan', flightNo: 'TK1456', weight: 19.8, color: 'Lacivert', colorHex: '#1e3a5f', brand: 'Delsey Chatelet' },
  DELAY: { id: 'TK-392744', owner: 'Zeynep Arslan', flightNo: 'TK0834', weight: 26.3, color: 'Kum Beji', colorHex: '#92400e', brand: 'Briggs & Riley' },
  STUCK: { id: 'TK-115067', owner: 'Burak Şen', flightNo: 'TK1122', weight: 21.0, color: 'Haki Yeşil', colorHex: '#365314', brand: 'Travelpro Crew' },
};

const initialBlock: Block = {
  index: 0,
  timestamp: new Date().toLocaleTimeString(),
  previousHash: '0x00000000000000000000000000000000',
  hash: '0x3a9f8e21',
  data: 'Genesis Block - BagTrack AI Ağı Başlatıldı',
  action: 'Sistem Başlatma'
};

const initialState = {
  currentScenario: 'IDLE' as ScenarioType,
  baggageStatus: 'IDLE' as BaggageStatusType,
  baggageDetails: { ...initialBaggage },
  blockchainLedger: [initialBlock],
  activeNotification: null,
  failsafeAIResults: null,
  claimStatus: 'NONE' as const,
  showCompareModel: false,
  isScanningBarcode: false,
  isBarcodeReadable: true,
  delayAlertActive: false,
  isBaggageStuck: false,
  stuckConveyorSector: '',
  timelineStep: 0,
  financialStats: { fraudSaved: 18600, hoursSaved: 245, co2Saved: 120 },
  voiceTranscript: '',
  isRecordingVoice: false,
  isWebcamActive: false,
  isWebcamScanning: false,
  plcLogs: ['[SYS-INFO] BHS PLC & Donanım Arayüzü Hazır.'],
  milesSmilesNumber: '',
  milesSmilesStatus: 'IDLE' as const,
  isRadarActive: false,
};

export const useSimStore = create<SimStore>((set, get) => {
  const activeTimeouts: ReturnType<typeof setTimeout>[] = [];

  const scheduleTimeout = (fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    activeTimeouts.push(id);
    return id;
  };

  const clearExistingTimeouts = () => {
    activeTimeouts.forEach(id => clearTimeout(id));
    activeTimeouts.length = 0;
  };

  return {
    ...initialState,

    resetSim: () => {
      clearExistingTimeouts();
      set({
        ...initialState,
        plcLogs: ['[SYS-INFO] BHS PLC & Donanım Arayüzü Sıfırlandı.'],
      });
    },

    addBlock: (action: string, data: string) => {
      set((state) => {
        const lastBlock = state.blockchainLedger[state.blockchainLedger.length - 1];
        const newIndex = lastBlock.index + 1;
        const timestamp = new Date().toLocaleTimeString();
        const hash = calculateHash(newIndex, lastBlock.hash, timestamp, data);
        return {
          blockchainLedger: [...state.blockchainLedger, { index: newIndex, timestamp, previousHash: lastBlock.hash, hash, data, action }]
        };
      });
    },

    addPlcLog: (source: string, message: string) => {
      set((state) => {
        const timestamp = new Date().toLocaleTimeString();
        return { plcLogs: [...state.plcLogs.slice(-49), `[${timestamp}] [${source}] ${message}`] };
      });
    },

    setBaggageStatus: (status: BaggageStatusType) => {
      const stepMap: Record<BaggageStatusType, number> = {
        'IDLE': 0, 'CHECKIN': 1, 'XRAY_SCAN': 2, 'LOADING': 3, 'IN_TRANSIT': 4, 'ARRIVED': 5, 'DELIVERED': 6
      };
      set({ baggageStatus: status, timelineStep: stepMap[status] });
    },

    setNotification: (title, message, type) => set({ activeNotification: { title, message, type } }),
    clearNotification: () => set({ activeNotification: null }),
    setCompareModel: (show) => set({ showCompareModel: show }),
    setRadarActive: (active) => set({ isRadarActive: active }),

    startVoiceRecording: () => {
      const { addBlock, setNotification, addPlcLog } = get();
      set({ isRecordingVoice: true, voiceTranscript: 'Dinleniyor...' });
      addPlcLog('VOICE-AI', 'Ses kayıt kanalı açıldı. Konuşma bekleniyor...');

      scheduleTimeout(() => {
        set({ voiceTranscript: '"Valizimin tekerleği ve kilidi kırılmış..."' });
        addPlcLog('VOICE-AI', 'Ses sinyali metne dönüştürüldü: "Valizimin tekerleği ve kilidi kırılmış..."');

        scheduleTimeout(() => {
          set({ isRecordingVoice: false });
          addBlock('Ses Raporlama AI Analizi', 'Yolcu sesli hasar bildirimi yapay zeka ile metne döküldü. Tespit edilen hasarlar: Tekerlek Hasarı, Kilit Hasarı. Form dolduruldu.');
          addPlcLog('NLP-ENGINE', 'Doğal Dil İşleme: Tekerlek Hasarı (%94), Kilit Hasarı (%98) etiketleri çıkarıldı. Form veritabanına atandı.');
          setNotification('Sesli Hasar Raporu Hazır', 'Sesli komutunuz analiz edildi: Tekerlek ve kilit hasarı formunuza otomatik aktarıldı.', 'success');
        }, 1500);
      }, 1500);
    },

    setWebcamActive: (active) => {
      const { addBlock, setNotification, addPlcLog } = get();
      set({ isWebcamActive: active });
      if (active) {
        addBlock('Kamera Sistemi Arayüz Entegrasyonu', 'Çalışan Web Dashboard kamerasını aktif etti. Edge AI Canlı Video Beslemesi hazır.');
        addPlcLog('CAMERA-API', 'RTSP stream bağlandı: Dev: laptop_webcam_1. FPS=30.0');
        setNotification('Kamera Aktif Edildi', 'Laptop kamerası Edge AI görüntü işlemcisine bağlandı.', 'success');
      } else {
        set({ isWebcamScanning: false });
        addPlcLog('CAMERA-API', 'Kamera stream bağlantısı çalışan tarafından kapatıldı.');
        addBlock('Kamera Sistemi Bağlantısı Kesildi', 'Kamera bağlantısı çalışan tarafından kapatıldı.');
      }
    },

    setWebcamScanning: (scanning) => {
      const { addBlock, setNotification, setBaggageStatus, addPlcLog } = get();
      set({ isWebcamScanning: scanning });

      if (scanning) {
        setBaggageStatus('XRAY_SCAN');
        addBlock('Edge AI Video Tarama', 'Kamera görüntüsü üzerinden valiz tespiti başlatıldı. Bounding Box kilitleniyor...');
        addPlcLog('YOLO-ENGINE', 'Canlı video karesi besleniyor. Nesne sınıfı aranıyor...');

        scheduleTimeout(() => {
          const state = get();
          if (state.isWebcamScanning) {
            set({ isWebcamScanning: false, isWebcamActive: false });
            setBaggageStatus('LOADING');
            addBlock('Edge AI Video Tarama Başarılı', 'Bagaj otonom olarak doğrulandı. Sınıf: LUGGAGE, Güven Skoru: 95.8%, Durum: Hasarsız.');
            addPlcLog('YOLO-ENGINE', 'Sınıf: LUGGAGE (%95.8), Renk: GECE MAVİSİ, Ebat: 55x40x23cm. Hasar: Yok.');
            addPlcLog('BHS-PLC', 'Diverter 4 aktif. Bagaj kargo rampasına yönlendirildi.');
            setNotification('Bagaj Başarıyla Doğrulandı', 'Yapay zeka valizinizi canlı yayından algıladı ve uçağa yükledi.', 'success');
          }
        }, 3500);
      }
    },

    validateMilesSmiles: (num) => {
      const { addBlock, setNotification, addPlcLog } = get();
      set({ milesSmilesNumber: num, milesSmilesStatus: 'VALIDATING' });
      addPlcLog('BLG-API', `Miles&Smiles üyelik doğrulama isteği gönderildi: Kart No ${num}`);

      scheduleTimeout(() => {
        const isValid = /^TK\d{9}$/i.test(num);
        if (isValid) {
          set({ milesSmilesStatus: 'VALID', claimStatus: 'ACCEPTED' });
          addBlock('Akıllı Sözleşme Onayı', `Miles&Smiles API doğrulandı (${num}). 1500 Mil otomatik transfer emri verildi.`);
          addPlcLog('SMART-CONTRACT', `Akıllı sigorta tazminatı onaylandı. Hesap: ${num}. Miktar: 1500 Mil.`);
          setNotification('Tazminat Aktarıldı', '1500 Mil hesabınıza anında aktarılmıştır.', 'success');
        } else {
          set({ milesSmilesStatus: 'INVALID' });
          addPlcLog('BLG-API', `HATA: Geçersiz kart numarası formatı (${num}). İstek reddedildi.`);
          setNotification('Hata: Geçersiz Kart Numarası', 'Lütfen kart numaranızı kontrol edin (Örn: TK123456789).', 'danger');
        }
      }, 2000);
    },

    acceptCompensation: () => {
      const { addBlock, setNotification, addPlcLog } = get();
      addBlock('Akıllı Sözleşme Onayı', 'Yolcu 1500 Mil tazminat teklifini kabul etti. Hasar dosyası kapatıldı.');
      addPlcLog('SMART-CONTRACT', 'Yolcu tazminatı kabul etti. İşlem blokzincire işleniyor.');
      set({ claimStatus: 'ACCEPTED' });
      setNotification('Tazminat Aktarıldı', '1500 Mil hesabınıza anında aktarılmıştır. BagLedger\'ı tercih ettiğiniz için teşekkür ederiz.', 'success');
    },

    rejectCompensation: () => {
      const { addBlock, setNotification, addPlcLog } = get();
      addBlock('Akıllı Sözleşme Reddi', 'Yolcu otomatik tazminat teklifini reddetti. Müşteri ilişkilerine yönlendirildi.');
      addPlcLog('SMART-CONTRACT', 'Tazminat reddedildi. Hasar dosyası rücu/itiraz servisine sevk edildi.');
      set({ claimStatus: 'REJECTED' });
      setNotification('Talep Müşteri İlişkilerine İletildi', 'Otomatik teklifi reddettiniz. İstasyon Müşteri İlişkileri temsilcimiz sizinle iletişime geçecektir.', 'info');
    },

    triggerScenario: (scenario: ScenarioType) => {
      clearExistingTimeouts();
      const { resetSim } = get();
      resetSim();

      const scenarioData = scenarioBaggage[scenario];
      set({
        currentScenario: scenario,
        baggageDetails: { ...initialBaggage, ...scenarioData },
      });

      const bag = get().baggageDetails;
      const { addBlock, addPlcLog, setNotification, setBaggageStatus } = get();

      const ctx: ScenarioContext = {
        bag,
        set: set as unknown as ScenarioContext['set'],
        get: get as unknown as ScenarioContext['get'],
        addBlock,
        addPlcLog,
        setNotification,
        setBaggageStatus,
        schedule: scheduleTimeout,
      };

      const scenarioRunners: Record<string, (ctx: ScenarioContext) => void> = {
        NORMAL: runNormalScenario,
        FRAUD: runFraudScenario,
        DAMAGE: runDamageScenario,
        FAILSAFE: runFailsafeScenario,
        DELAY: runDelayScenario,
        STUCK: runStuckScenario,
      };

      scenarioRunners[scenario]?.(ctx);
    }
  };
});
