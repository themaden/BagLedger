import type { ScenarioContext } from './types';

export function runFraudScenario(ctx: ScenarioContext) {
  const { bag, set, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({
    baggageStatus: 'CHECKIN',
    timelineStep: 1,
    baggageDetails: { ...bag, hasPreflightDamage: true, hasPostflightDamage: false }
  });
  addBlock('Bagaj Check-In', `Bagaj teslim alındı (${bag.owner}). Edge AI 3D Mesh Tarayıcı: Mevcut hasar (Sağ alt köşe çöküntüsü) algılandı ve kaydedildi.`);
  addPlcLog('BHS-PLC', `Check-in tartı aktif: ${bag.weight}kg. Edge 3D tarayıcı hasar kodu üretti: DENT-04 (Sağ Alt Köşe).`);
  setNotification('Bagaj Teslim Alındı', 'Bagajınız hasar kaydı (Check-in 3D model) ile birlikte kabul edildi.', 'warning');

  schedule(() => {
    set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2 });
    addBlock('Edge AI X-Ray Taraması', 'X-Ray Tüneli: Barkod okundu. 3D Model doğrulandı. Hasar değişmedi.');
    addPlcLog('YOLO-ENGINE', 'Hasar karşılaştırma: DENT-04 mevcut durumu koruyor. Ek hasar yok.');

    schedule(() => {
      set({ baggageStatus: 'LOADING', timelineStep: 3 });

      schedule(() => {
        set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });

        schedule(() => {
          set({ baggageStatus: 'ARRIVED', timelineStep: 5 });

          schedule(() => {
            set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
            addBlock('Bagaj Teslim', 'Bagaj teslim bandına ulaştı.');
            addPlcLog('ARR-PLC', 'Bagaj teslim bandı 4 diverter tetiklendi.');
            setNotification('Teslime Hazır', 'Bagajınızı teslim alabilirsiniz. Yolculuk bitti.', 'success');

            schedule(() => {
              set({ claimStatus: 'PENDING' });
              addPlcLog('NLP-ENGINE', 'Yolcu hasar itiraz bildirimi tespit edildi. Hasar iddia bölgesi: Sağ Alt Köşe.');
              setNotification('Hasar Bildirimi Alındı', 'Yolcu hasar bildirimi yaptı. Hasar analizi başlatılıyor...', 'warning');

              schedule(() => {
                set({ showCompareModel: true });
                addBlock('AI Hasar Doğrulama (Fraud Tespiti)', 'Check-in 3D modeli ile Varış 3D modeli karşılaştırıldı. Hasarın uçuş öncesinde var olduğu tespit edildi.');
                addPlcLog('YOLO-ENGINE', 'Hizalama analizi: Check-in DENT-04 ile Varış DENT-04 geometrisi çakışmaktadır (%99.4). Yeni hasar saptanmadı.');
                addPlcLog('SMART-CONTRACT', 'Sahtekarlık önleme: Talep reddedildi. Dosya kapatıldı.');
                set({ claimStatus: 'REJECTED' });
                setNotification('Hasar Talebi Reddedildi', 'Yapılan AI incelemesinde hasarın check-in sırasında zaten var olduğu tespit edilmiş ve talebiniz reddedilmiştir.', 'danger');
              }, 4000);
            }, 3000);
          }, 3000);
        }, 3000);
      }, 3000);
    }, 2000);
  }, 2000);
}
