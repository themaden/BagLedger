import type { ScenarioContext } from './types';

export function runFailsafeScenario(ctx: ScenarioContext) {
  const { bag, set, get, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
  addBlock('Bagaj Check-In', `Bagaj teslim alındı (${bag.owner}). Barkod basıldı ve etiketlendi (${bag.id}).`);
  addPlcLog('BHS-PLC', `Barkod basıcı aktif: ID=${bag.id}.`);

  schedule(() => {
    set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, isScanningBarcode: true, isBarcodeReadable: false });
    addBlock('Edge AI X-Ray Taraması', 'HATA: Barkod yırtık veya okunamıyor. Konveyör bant durduruldu.');
    addPlcLog('OCR-READER', 'HATA: Lazer tarayıcı barkod bulamadı veya etiket yırtık.');
    addPlcLog('BHS-PLC', 'HATA: Konveyör bandı durduruldu. Hız = 0m/s.');
    setNotification('Barkod Okunamadı', 'Bagajınızın barkodu okunamadığı için otonom kimlik doğrulama (Failsafe AI) başlatıldı.', 'warning');

    schedule(() => {
      set({
        isScanningBarcode: false,
        failsafeAIResults: {
          scanning: true, confidence: 0, matchName: '',
          matchedDetails: { colorMatch: 'Aranıyor...', weightMatch: 'Aranıyor...', shapeMatch: 'Aranıyor...' }
        }
      });
      addBlock('Failsafe AI Devrede', 'Fiziksel özellik eşleştirme algoritması başlatıldı.');
      addPlcLog('FAILSAFE-AI', 'Çok açılı kamera ve kantar verisi çekildi. Veritabanı sorgulanıyor...');

      schedule(() => {
        const r1 = get().failsafeAIResults;
        if (r1) {
          set({ failsafeAIResults: { ...r1, matchedDetails: { ...r1.matchedDetails, colorMatch: `${bag.color} (Hex: ${bag.colorHex} - %99 Eşleşme)` } } });
        }
        addPlcLog('FAILSAFE-AI', `Renk analizi: %99 ${bag.color} (${bag.colorHex}).`);

        schedule(() => {
          const r2 = get().failsafeAIResults;
          if (r2) {
            set({ failsafeAIResults: { ...r2, matchedDetails: { ...r2.matchedDetails, weightMatch: `${bag.weight}kg (%98 Eşleşme)` } } });
          }
          addPlcLog('FAILSAFE-AI', `Kantar analizi: Ölçülen ${(bag.weight + 0.02).toFixed(2)}kg, kayıtlı ${bag.weight.toFixed(2)}kg. Eşleşme: %98.`);

          schedule(() => {
            const r3 = get().failsafeAIResults;
            if (r3) {
              set({
                failsafeAIResults: {
                  ...r3,
                  confidence: 98.4,
                  matchName: `${bag.owner} (${bag.id})`,
                  matchedDetails: { ...r3.matchedDetails, shapeMatch: `${bag.brand} - Çift Kulp (%97 Eşleşme)` }
                }
              });
            }
            addPlcLog('FAILSAFE-AI', `Geometri analizi: ${bag.brand}, Çift kulp, 4 tekerlek. Eşleşme: %97.`);
            addBlock('Failsafe AI Eşleştirme Başarılı', `Bagaj özellikleri ${bag.owner} adlı yolcunun ${bag.id} referanslı bagajıyla %98.4 oranında eşleşti. Yeni sanal barkod atandı.`);
            addPlcLog('SMART-CONTRACT', 'Çift yönlü imzalama: IGA BHS ve BagLedger veritabanı bagaj kimliğini onayladı.');
            addPlcLog('BHS-PLC', 'Sanal barkod atandı. Konveyör bandı çalıştırıldı. Hız = 1.8m/s.');
            setNotification('Kimlik Doğrulandı', 'Failsafe AI yardımıyla bagajınız başarıyla doğrulandı ve uçağa yüklenmeye devam ediyor.', 'success');

            schedule(() => {
              set({ baggageStatus: 'LOADING', timelineStep: 3, failsafeAIResults: null, isBarcodeReadable: true });
              addBlock('Uçağa Yükleme', 'Kimlik doğrulaması sonrasında bagaj kargo kapağından içeri alındı.');

              schedule(() => {
                set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
                schedule(() => {
                  set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
                  schedule(() => {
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
