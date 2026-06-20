import { create } from 'zustand';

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
  
  // PLC & BHS Hardware Simulation Fields
  plcLogs: string[];
  milesSmilesNumber: string;
  milesSmilesStatus: 'IDLE' | 'VALIDATING' | 'VALID' | 'INVALID';
  isRadarActive: boolean;
  
  // Actions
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

// Helper to generate hash
const calculateHash = (index: number, previousHash: string, timestamp: string, data: string): string => {
  const str = index + previousHash + timestamp + data;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0; // Convert to 32bit integer
  }
  return '0x' + Math.abs(hash).toString(16).padStart(8, '0');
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
  preflightDamageLocation: { x: 0.5, y: -0.3, z: 0.4 }, // Side dent
  postflightDamageLocation: { x: -0.6, y: 0.2, z: -0.2 } // Front scratch
};

const initialBlock: Block = {
  index: 0,
  timestamp: new Date().toLocaleTimeString(),
  previousHash: '0x00000000000000000000000000000000',
  hash: '0x3a9f8e21',
  data: 'Genesis Block - BagTrack AI Ağı Başlatıldı',
  action: 'Sistem Başlatma'
};

export const useSimStore = create<SimStore>((set, get) => {
  let simTimeout: any = null;

  const clearExistingTimeouts = () => {
    if (simTimeout) {
      clearTimeout(simTimeout);
      simTimeout = null;
    }
  };

  return {
    currentScenario: 'IDLE',
    baggageStatus: 'IDLE',
    baggageDetails: { ...initialBaggage },
    blockchainLedger: [initialBlock],
    activeNotification: null,
    failsafeAIResults: null,
    claimStatus: 'NONE',
    showCompareModel: false,
    isScanningBarcode: false,
    isBarcodeReadable: true,
    delayAlertActive: false,
    isBaggageStuck: false,
    stuckConveyorSector: '',
    timelineStep: 0,
    financialStats: {
      fraudSaved: 18600,
      hoursSaved: 245,
      co2Saved: 120
    },
    voiceTranscript: '',
    isRecordingVoice: false,
    isWebcamActive: false,
    isWebcamScanning: false,
    
    // PLC & BHS Simulation Initial state
    plcLogs: ['[SYS-INFO] BHS PLC & Donanım Arayüzü Hazır.'],
    milesSmilesNumber: '',
    milesSmilesStatus: 'IDLE',
    isRadarActive: false,

    resetSim: () => {
      clearExistingTimeouts();
      set({
        currentScenario: 'IDLE',
        baggageStatus: 'IDLE',
        baggageDetails: { ...initialBaggage },
        blockchainLedger: [initialBlock],
        activeNotification: null,
        failsafeAIResults: null,
        claimStatus: 'NONE',
        showCompareModel: false,
        isScanningBarcode: false,
        isBarcodeReadable: true,
        delayAlertActive: false,
        isBaggageStuck: false,
        stuckConveyorSector: '',
        timelineStep: 0,
        voiceTranscript: '',
        isRecordingVoice: false,
        isWebcamActive: false,
        isWebcamScanning: false,
        plcLogs: ['[SYS-INFO] BHS PLC & Donanım Arayüzü Sıfırlandı.'],
        milesSmilesNumber: '',
        milesSmilesStatus: 'IDLE',
        isRadarActive: false
      });
    },

    addBlock: (action: string, data: string) => {
      set((state) => {
        const lastBlock = state.blockchainLedger[state.blockchainLedger.length - 1];
        const newIndex = lastBlock.index + 1;
        const timestamp = new Date().toLocaleTimeString();
        const hash = calculateHash(newIndex, lastBlock.hash, timestamp, data);
        
        const newBlock: Block = {
          index: newIndex,
          timestamp,
          previousHash: lastBlock.hash,
          hash,
          data,
          action
        };
        
        return {
          blockchainLedger: [...state.blockchainLedger, newBlock]
        };
      });
    },

    addPlcLog: (source: string, message: string) => {
      set((state) => {
        const timestamp = new Date().toLocaleTimeString();
        const newLog = `[${timestamp}] [${source}] ${message}`;
        return {
          plcLogs: [...state.plcLogs.slice(-49), newLog] // Keep last 50 logs
        };
      });
    },

    setBaggageStatus: (status: BaggageStatusType) => {
      const stepMap: Record<BaggageStatusType, number> = {
        'IDLE': 0,
        'CHECKIN': 1,
        'XRAY_SCAN': 2,
        'LOADING': 3,
        'IN_TRANSIT': 4,
        'ARRIVED': 5,
        'DELIVERED': 6
      };
      set({ baggageStatus: status, timelineStep: stepMap[status] });
    },

    setNotification: (title: string, message: string, type: 'info' | 'success' | 'warning' | 'danger') => {
      set({ activeNotification: { title, message, type } });
    },

    clearNotification: () => set({ activeNotification: null }),

    setCompareModel: (show: boolean) => set({ showCompareModel: show }),

    setRadarActive: (active: boolean) => set({ isRadarActive: active }),

    startVoiceRecording: () => {
      const { addBlock, setNotification, addPlcLog } = get();
      set({ isRecordingVoice: true, voiceTranscript: 'Dinleniyor...' });
      addPlcLog('VOICE-AI', 'Ses kayıt kanalı açıldı. Konuşma bekleniyor...');
      
      setTimeout(() => {
        set({ voiceTranscript: '"Valizimin tekerleği ve kilidi kırılmış..."' });
        addPlcLog('VOICE-AI', 'Ses sinyali metne dönüştürüldü: "Valizimin tekerleği ve kilidi kırılmış..."');
        
        setTimeout(() => {
          set({ isRecordingVoice: false });
          addBlock('Ses Raporlama AI Analizi', 'Yolcu sesli hasar bildirimi yapay zeka ile metne döküldü. Tespit edilen hasarlar: Tekerlek Hasarı, Kilit Hasarı. Form dolduruldu.');
          addPlcLog('NLP-ENGINE', 'Doğal Dil İşleme: Tekerlek Hasarı (%94), Kilit Hasarı (%98) etiketleri çıkarıldı. Form veritabanına atandı.');
          setNotification(
            'Sesli Hasar Raporu Hazır',
            'Sesli komutunuz analiz edildi: Tekerlek ve kilit hasarı formunuza otomatik aktarıldı.',
            'success'
          );
        }, 1500);
      }, 1500);
    },

    setWebcamActive: (active: boolean) => {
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

    setWebcamScanning: (scanning: boolean) => {
      const { addBlock, setNotification, setBaggageStatus, addPlcLog } = get();
      set({ isWebcamScanning: scanning });
      
      if (scanning) {
        setBaggageStatus('XRAY_SCAN');
        addBlock('Edge AI Video Tarama', 'Kamera görüntüsü üzerinden valiz tespiti başlatıldı. Bounding Box kilitleniyor...');
        addPlcLog('YOLO-ENGINE', 'Canlı video karesi besleniyor. Nesne sınıfı aranıyor...');
        
        // After 3 seconds, complete the scan otonomously
        setTimeout(() => {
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

    validateMilesSmiles: (num: string) => {
      const { addBlock, setNotification, addPlcLog } = get();
      set({ milesSmilesNumber: num, milesSmilesStatus: 'VALIDATING' });
      addPlcLog('BLG-API', `Miles&Smiles üyelik doğrulama isteği gönderildi: Kart No ${num}`);
      
      setTimeout(() => {
        // Simple regex to check formatting (e.g., TK followed by 9 digits)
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
      setNotification(
        'Tazminat Aktarıldı',
        '1500 Mil hesabınıza anında aktarılmıştır. BagLedger\'ı tercih ettiğiniz için teşekkür ederiz.',
        'success'
      );
    },

    rejectCompensation: () => {
      const { addBlock, setNotification, addPlcLog } = get();
      addBlock('Akıllı Sözleşme Reddi', 'Yolcu otomatik tazminat teklifini reddetti. Müşteri ilişkilerine yönlendirildi.');
      addPlcLog('SMART-CONTRACT', 'Tazminat reddedildi. Hasar dosyası rücu/itiraz servisine sevk edildi.');
      set({ claimStatus: 'REJECTED' });
      setNotification(
        'Talep Müşteri İlişkilerine İletildi',
        'Otomatik teklifi reddettiniz. İstasyon Müşteri İlişkileri temsilcimiz sizinle iletişime geçecektir.',
        'info'
      );
    },

    triggerScenario: (scenario: ScenarioType) => {
      clearExistingTimeouts();
      const { addBlock, setNotification, resetSim, addPlcLog } = get();
      
      // First reset simulation state to defaults but set active scenario
      resetSim();
      set({ currentScenario: scenario });

      if (scenario === 'NORMAL') {
        // Step 1: Check-in
        set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
        addBlock('Bagaj Check-In', 'Bagaj teslim alındı. Sahibi: Ahmet Yılmaz. Ağırlık: 22.4kg.');
        addPlcLog('BHS-PLC', 'Check-in tartı aktif: 22.4kg. Motor çalıştırıldı: Hız = 1.2m/s.');
        setNotification('Bagaj Teslim Alındı', 'Bagajınız başarıyla check-in yapıldı. Takip başladı.', 'success');

        // Step 2: X-Ray Scan (after 3s)
        simTimeout = setTimeout(() => {
          set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, isScanningBarcode: true, isBarcodeReadable: true });
          addBlock('Edge AI X-Ray Taraması', 'X-Ray Tüneli: Barkod başarıyla okundu (TK-849302). Fiziksel anomali tespit edilmedi.');
          addPlcLog('OCR-READER', 'Optik tarayıcı: Barkod TK-849302 algılandı. Bilet: Ahmet Yılmaz.');
          addPlcLog('YOLO-ENGINE', 'Hacimsel model analizi yapıldı. Yüzey anomalisi saptanmadı.');
          
          simTimeout = setTimeout(() => {
            set({ isScanningBarcode: false });
            addPlcLog('BHS-PLC', 'Diverter 4 komutu alındı: Bagaj TK1903 yükleme hattına yönlendiriliyor.');
            
            // Step 3: Loading (after 3s)
            simTimeout = setTimeout(() => {
              set({ baggageStatus: 'LOADING', timelineStep: 3 });
              addBlock('Uçağa Yükleme', 'Bagaj TK1903 sefer sayılı uçağın kargo bölümüne yüklendi.');
              addPlcLog('BHS-PLC', 'Valiz rampa konveyörüne ulaştı. Kargo yükleme onaylandı.');
              setNotification('Uçağa Yüklendi', 'Bagajınız uçağın kargo bölümüne yüklenmiştir.', 'info');

              // Step 4: In Transit (after 3s)
              simTimeout = setTimeout(() => {
                set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
                addBlock('Uçuş Modu', 'Uçak kalkış yaptı. Bagaj transit sürecinde.');
                addPlcLog('BHS-PLC', 'Uçuş modu aktif. Rampa bantları pasifize edildi.');

                // Step 5: Arrived (after 3s)
                simTimeout = setTimeout(() => {
                  set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
                  addBlock('Varış Tüneli Taraması', 'Uçak varış yaptı. Bagaj varış X-Ray tünelinde tarandı. Hasar tespit edilmedi.');
                  addPlcLog('ARR-PLC', 'Varış konveyör bandı çalıştırıldı. X-Ray taraması aktif.');
                  addPlcLog('YOLO-ENGINE', 'Hasar analizi: Anomali saptanmadı. Valiz bütünlüğü doğrulanmıştır.');
                  setNotification('Uçak İniş Yaptı', 'Bagajınız varış havalimanı kargo tüneline ulaştı.', 'info');

                  // Step 6: Delivered (after 3s)
                  simTimeout = setTimeout(() => {
                    set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
                    addBlock('Bagaj Teslim', 'Bagaj teslim bandına ulaştı. Süreç başarıyla tamamlandı.');
                    addPlcLog('ARR-PLC', 'Bagaj teslim bandı 4 diverter tetiklendi. Valiz teslim bandına bırakıldı.');
                    setNotification('Teslime Hazır', 'Bagajınızı 4 numaralı banttan teslim alabilirsiniz.', 'success');
                  }, 3000);
                }, 3000);
              }, 3000);
            }, 3000);
          }, 1500);
        }, 3000);
      } 
      
      else if (scenario === 'FRAUD') {
        // In Fraud scenario, baggage has a preflight damage.
        set({
          baggageStatus: 'CHECKIN',
          timelineStep: 1,
          baggageDetails: {
            ...initialBaggage,
            hasPreflightDamage: true,
            hasPostflightDamage: false
          }
        });
        addBlock('Bagaj Check-In', 'Bagaj teslim alındı. Edge AI 3D Mesh Tarayıcı: Mevcut hasar (Sağ alt köşe çöküntüsü) algılandı ve kaydedildi.');
        addPlcLog('BHS-PLC', 'Check-in tartı aktif. Edge 3D tarayıcı hasar kodu üretti: DENT-04 (Sağ Alt Köşe).');
        setNotification('Bagaj Teslim Alındı', 'Bagajınız hasar kaydı (Check-in 3D model) ile birlikte kabul edildi.', 'warning');

        // Travel through X-ray, loading, arrived, delivered rapidly
        simTimeout = setTimeout(() => {
          set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2 });
          addBlock('Edge AI X-Ray Taraması', 'X-Ray Tüneli: Barkod okundu. 3D Model doğrulandı. Hasar değişmedi.');
          addPlcLog('YOLO-ENGINE', 'Hasar karşılaştırma: DENT-04 mevcut durumu koruyor. Ek hasar yok.');

          simTimeout = setTimeout(() => {
            set({ baggageStatus: 'LOADING', timelineStep: 3 });
            
            simTimeout = setTimeout(() => {
              set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });

              simTimeout = setTimeout(() => {
                set({ baggageStatus: 'ARRIVED', timelineStep: 5 });

                simTimeout = setTimeout(() => {
                  set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
                  addBlock('Bagaj Teslim', 'Bagaj teslim bandına ulaştı.');
                  addPlcLog('ARR-PLC', 'Bagaj teslim bandı 4 diverter tetiklendi.');
                  setNotification('Teslime Hazır', 'Bagajınızı teslim alabilirsiniz. Yolculuk bitti.', 'success');

                  // Trigger fraud claim sequence
                  simTimeout = setTimeout(() => {
                    set({ claimStatus: 'PENDING' });
                    addPlcLog('NLP-ENGINE', 'Yolcu hasar itiraz bildirimi tespit edildi. Hasar iddia bölgesi: Sağ Alt Köşe.');
                    setNotification(
                      'Hasar Bildirimi Alındı',
                      'Yolcu hasar bildirimi yaptı. Hasar analizi başlatılıyor...',
                      'warning'
                    );

                    // Analyze pre-flight vs postflight damage
                    simTimeout = setTimeout(() => {
                      set({ showCompareModel: true });
                      addBlock('AI Hasar Doğrulama (Fraud Tespiti)', 'Check-in 3D modeli ile Varış 3D modeli karşılaştırıldı. Hasarın uçuş öncesinde var olduğu tespit edildi.');
                      addPlcLog('YOLO-ENGINE', 'Hizalama analizi: Check-in DENT-04 ile Varış DENT-04 geometrisi çakışmaktadır (%99.4). Yeni hasar saptanmadı.');
                      addPlcLog('SMART-CONTRACT', 'Sahtekarlık önleme: Talep reddedildi. Dosya kapatıldı.');
                      set({ claimStatus: 'REJECTED' });
                      setNotification(
                        'Hasar Talebi Reddedildi',
                        'Yapılan AI incelemesinde hasarın check-in sırasında zaten var olduğu tespit edilmiş ve talebiniz reddedilmiştir.',
                        'danger'
                      );
                    }, 4000);
                  }, 3000);
                }, 3000);
              }, 3000);
            }, 3000);
          }, 2000);
        }, 2000);
      } 
      
      else if (scenario === 'DAMAGE') {
        // Starts clean, gets damaged at destination
        set({
          baggageStatus: 'CHECKIN',
          timelineStep: 1,
          baggageDetails: {
            ...initialBaggage,
            hasPreflightDamage: false,
            hasPostflightDamage: false
          }
        });
        addBlock('Bagaj Check-In', 'Bagaj teslim alındı. Hasarsız, temiz 3D mesh.');
        addPlcLog('BHS-PLC', 'Check-in tartı: 22.4kg. 3D tarayıcı: Valiz hasarsız.');
        setNotification('Bagaj Teslim Alındı', 'Bagajınız hasarsız kabul edildi.', 'success');

        simTimeout = setTimeout(() => {
          set({ baggageStatus: 'LOADING', timelineStep: 3 });
          addBlock('Uçağa Yükleme', 'Bagaj kargo odasına yerleştirildi.');

          simTimeout = setTimeout(() => {
            // Arrives at destination tunnel and AI detects NEW damage
            set({
              baggageStatus: 'ARRIVED',
              timelineStep: 5,
              baggageDetails: {
                ...initialBaggage,
                hasPreflightDamage: false,
                hasPostflightDamage: true
              }
            });
            addBlock('Varış X-Ray Tüneli', 'ALARM: Varış tünelinde yapılan 3D taramada YENİ HASAR algılandı (Sol üst ezik).');
            addPlcLog('ARR-PLC', 'Varış tüneli taraması tamamlandı.');
            addPlcLog('YOLO-ENGINE', 'HATA: Yeni anomali tespit edildi: DENT-09 (Sol Üst Köşe - Geometri Bozulması). Hasar oranı: %24.');
            addBlock('Akıllı Sigorta Sözleşmesi', 'Akıllı sigorta sözleşmesi tetiklendi. Hasar BagLedger kaynaklı olarak onaylandı. Yolcuya otomatik tazminat teklif ediliyor.');
            addPlcLog('SMART-CONTRACT', 'Akıllı sigorta tetiklendi. Hasar sorumlusu: Yer hizmetleri (TGS). Tazminat havuzu bloke edildi.');
            setNotification(
              'Hasar Tespit Edildi',
              'Bagajınızda ulaşımdan kaynaklı yeni bir hasar tespit edilmiştir. Otomatik sigorta teklifi gönderildi.',
              'danger'
            );
            set({ claimStatus: 'PENDING' });
          }, 3000);
        }, 3000);
      } 
      
      else if (scenario === 'FAILSAFE') {
        // Barcode is torn!
        set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
        addBlock('Bagaj Check-In', 'Bagaj teslim alındı. Barkod basıldı ve etiketlendi (TK-849302).');
        addPlcLog('BHS-PLC', 'Barkod basıcı aktif: ID=TK-849302.');

        simTimeout = setTimeout(() => {
          // Reaches X-ray scan and barcode reading fails
          set({ 
            baggageStatus: 'XRAY_SCAN', 
            timelineStep: 2, 
            isScanningBarcode: true, 
            isBarcodeReadable: false 
          });
          addBlock('Edge AI X-Ray Taraması', 'HATA: Barkod yırtık veya okunamıyor. Konveyör bant durduruldu.');
          addPlcLog('OCR-READER', 'HATA: Lazer tarayıcı barkod bulamadı veya etiket yırtık.');
          addPlcLog('BHS-PLC', 'HATA: Konveyör bandı durduruldu. Hız = 0m/s.');
          setNotification(
            'Barkod Okunamadı',
            'Bagajınızın barkodu okunamadığı için otonom kimlik doğrulama (Failsafe AI) başlatıldı.',
            'warning'
          );

          simTimeout = setTimeout(() => {
            set({
              isScanningBarcode: false,
              failsafeAIResults: {
                scanning: true,
                confidence: 0,
                matchName: '',
                matchedDetails: { colorMatch: 'Aranıyor...', weightMatch: 'Aranıyor...', shapeMatch: 'Aranıyor...' }
              }
            });
            addBlock('Failsafe AI Devrede', 'Fiziksel özellik eşleştirme algoritması başlatıldı.');
            addPlcLog('FAILSAFE-AI', 'Çok açılı kamera ve kantar verisi çekildi. Veritabanı sorgulanıyor...');

            // AI scanning steps simulation
            simTimeout = setTimeout(() => {
              set((state) => ({
                failsafeAIResults: state.failsafeAIResults ? {
                  ...state.failsafeAIResults,
                  matchedDetails: {
                    ...state.failsafeAIResults.matchedDetails,
                    colorMatch: 'Gece Mavisi (Hex: #1e293b - %99 Eşleşme)'
                  }
                } : null
              }));
              addPlcLog('FAILSAFE-AI', 'Renk analizi: %99 Gece Mavisi (#1e293b).');

              simTimeout = setTimeout(() => {
                set((state) => ({
                  failsafeAIResults: state.failsafeAIResults ? {
                    ...state.failsafeAIResults,
                    matchedDetails: {
                      ...state.failsafeAIResults.matchedDetails,
                      weightMatch: '22.4kg (%98 Eşleşme)'
                    }
                  } : null
                }));
                addPlcLog('FAILSAFE-AI', 'Kantar analizi: Ölçülen 22.42kg, kayıtlı 22.40kg. Eşleşme: %98.');

                simTimeout = setTimeout(() => {
                  set((state) => ({
                    failsafeAIResults: state.failsafeAIResults ? {
                      ...state.failsafeAIResults,
                      confidence: 98.4,
                      matchName: 'Ahmet Yılmaz (TK-849302)',
                      matchedDetails: {
                        ...state.failsafeAIResults.matchedDetails,
                        shapeMatch: 'Samsonite Hard Shell - Çift Kulp (%97 Eşleşme)'
                      }
                    } : null
                  }));
                  addPlcLog('FAILSAFE-AI', 'Geometri analizi: Samsonite Sert Çerçeve, Çift kulp, 4 tekerlek. Eşleşme: %97.');
                  addBlock(
                    'Failsafe AI Eşleştirme Başarılı',
                    'Bagaj özellikleri Ahmet Yılmaz adlı yolcunun TK-849302 referanslı bagajıyla %98.4 oranında eşleşti. Yeni sanal barkod atandı.'
                  );
                  addPlcLog('SMART-CONTRACT', 'Çift yönlü imzalama: IGA BHS ve BagLedger veritabanı bagaj kimliğini onayladı.');
                  addPlcLog('BHS-PLC', 'Sanal barkod atandı. Konveyör bandı çalıştırıldı. Hız = 1.8m/s.');
                  setNotification(
                    'Kimlik Doğrulandı',
                    'Failsafe AI yardımıyla bagajınız başarıyla doğrulandı ve uçağa yüklenmeye devam ediyor.',
                    'success'
                  );

                  // Resume loading after match
                  simTimeout = setTimeout(() => {
                    set({ 
                      baggageStatus: 'LOADING', 
                      timelineStep: 3,
                      failsafeAIResults: null,
                      isBarcodeReadable: true
                    });
                    addBlock('Uçağa Yükleme', 'Kimlik doğrulaması sonrasında bagaj kargo kapağından içeri alındı.');

                    simTimeout = setTimeout(() => {
                      set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
                      
                      simTimeout = setTimeout(() => {
                        set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
                        
                        simTimeout = setTimeout(() => {
                          set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
                        }, 3000);
                      }, 3000);
                    }, 3000);

                  }, 2500);
                }, 1500);
              }, 1500);
            }, 1500);
          }, 2000);
        }, 3000);
      } 
      
      else if (scenario === 'DELAY') {
        // Critical Delay scenario
        set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
        addBlock('Bagaj Check-In', 'Transfer bagajı check-in yapıldı. Ön uçak rötar yaptı. Sıkışık transfer süresi.');
        addPlcLog('BHS-PLC', 'Öncelikli bagaj kaydı alındı. Transfer alarm süresi: 15 dakika.');

        simTimeout = setTimeout(() => {
          set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, delayAlertActive: true });
          addBlock('Transfer Uyarısı', 'ALARM: TK1903 Transfer Süresi Kısıtlı! Kalkışa son 15 dakika. Bagaj acil statüde.');
          addPlcLog('BHS-PLC', 'Kritik alarm: bagaj diverted to VIP hızlı transfer tüneli.');
          setNotification(
            'Transfer Bagajı Uyarısı',
            'Bagajınız sıkışık uçuş transferi sebebiyle VIP Hızlı Taşıma statüsüne alınmıştır.',
            'warning'
          );

          simTimeout = setTimeout(() => {
            set({ baggageStatus: 'LOADING', timelineStep: 3 });
            addBlock('VIP Hızlı Yükleme', 'Otonom çekici arabası bagajı uçağa 4.5 dakikada ulaştırdı. Yükleme tamam.');
            addPlcLog('RAMP-TRACTOR', 'Otonom traktör 4 bagajı alıp en kısa rotadan uçağa yönlendi. Rota süresi: 4.2 dakika.');
            addPlcLog('BHS-PLC', 'Yükleme onaylandı. Gecikme giderildi.');
            setNotification('Bagajınız Yetişti', 'Transfer bagajınız son dakika uçağa başarıyla yetiştirildi.', 'success');
            set({ delayAlertActive: false });

            simTimeout = setTimeout(() => {
              set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
              
              simTimeout = setTimeout(() => {
                set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
                
                simTimeout = setTimeout(() => {
                  set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
                }, 3000);
              }, 3000);
            }, 3000);

          }, 4000);
        }, 3000);
      }

      else if (scenario === 'STUCK') {
        // Stuck scenario
        set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
        addBlock('Bagaj Check-In', 'Takılma testi bagajı teslim alındı. Tünel sevkine hazır.');
        addPlcLog('BHS-PLC', 'Bant 1 hızı 1.2m/s. X-ray tüneli sevk komutu aktif.');
        setNotification('Bagaj Teslim Alındı', 'Bagaj takılma simülasyonu başlatıldı.', 'info');

        simTimeout = setTimeout(() => {
          // Reaches scan tunnel and triggers conveyor belt jam
          set({ 
            baggageStatus: 'XRAY_SCAN', 
            timelineStep: 2, 
            isBaggageStuck: true,
            stuckConveyorSector: 'Sektör 4B'
          });
          addBlock('Konveyör Sensör Analizi', 'ALARM: Sektör 4B kargo tüneli bandında bagaj takılma/sıkışma algılandı. Konveyör bandı durduruldu.');
          addPlcLog('PLC-ERR', 'ACİL DURUM: Sektör 4B foto-sensor sürekli blokaj (>3000ms). Motor elektriği KESİLDİ.');
          addPlcLog('BHS-PLC', 'Konveyör durduruldu. Sıkışma alarmı ilan edildi.');
          addBlock('Otonom Müdahale Protokolü', 'Sektör 4B için otonom mekanik temizleme robotu (Self-clearing drone) devreye sokuldu.');
          addPlcLog('DRONE-SYS', 'Sektör 4B sıkışıklığı gidermek için mekanik itici kol drone sevk edildi.');
          setNotification(
            'Kargo Tünelinde Takılma',
            'Bagajınız tünel aktarımı sırasında teknik bir takılma yaşamıştır. Ekiplerimiz otonom olarak müdahale etmektedir.',
            'warning'
          );

          // Resolve stuck state after 5 seconds
          simTimeout = setTimeout(() => {
            set({ 
              isBaggageStuck: false,
              stuckConveyorSector: ''
            });
            addBlock('Konveyör Sensör Analizi', 'Sıkışıklık otonom robot tarafından giderildi. Konveyör bandı yeniden aktif edildi.');
            addPlcLog('PLC-INFO', 'Sensör blokajı temizlendi. Motor çalıştırıldı. Hız = 1.8m/s.');
            setNotification(
              'Aktarım Devam Ediyor',
              'Bagajınız tünel geçişinden başarıyla kurtarıldı, uçağa yüklenmeye devam ediyor.',
              'success'
            );

            simTimeout = setTimeout(() => {
              set({ baggageStatus: 'LOADING', timelineStep: 3 });
              addBlock('Uçağa Yükleme', 'Bagaj başarıyla kargo odasına yerleştirildi.');
              addPlcLog('BHS-PLC', 'Uçağa rampa yükleme tamam.');

              simTimeout = setTimeout(() => {
                set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
                
                simTimeout = setTimeout(() => {
                  set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
                  
                  simTimeout = setTimeout(() => {
                    set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
                  }, 3000);
                }, 3000);
              }, 3000);

            }, 2500);
          }, 5000);
        }, 3000);
      }
    }
  };
});
