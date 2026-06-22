import type { ScenarioContext } from './types';

export function runStuckScenario(ctx: ScenarioContext) {
  const { bag, set, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
  addBlock('Bagaj Check-In', `Bagaj teslim alındı (${bag.owner}, ${bag.brand}). Tünel sevkine hazır.`);
  addPlcLog('BHS-PLC', `Bant 1 hızı 1.2m/s. Bagaj ${bag.id} X-ray tüneli sevk komutu aktif.`);
  setNotification('Bagaj Teslim Alındı', `${bag.owner} - ${bag.flightNo} bagajı işleme alındı.`, 'info');

  schedule(() => {
    set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, isBaggageStuck: true, stuckConveyorSector: 'Sektör 4B' });
    addBlock('Konveyör Sensör Analizi', 'ALARM: Sektör 4B kargo tüneli bandında bagaj takılma/sıkışma algılandı. Konveyör bandı durduruldu.');
    addPlcLog('PLC-ERR', 'ACİL DURUM: Sektör 4B foto-sensor sürekli blokaj (>3000ms). Motor elektriği KESİLDİ.');
    addPlcLog('BHS-PLC', 'Konveyör durduruldu. Sıkışma alarmı ilan edildi.');
    addBlock('Otonom Müdahale Protokolü', 'Sektör 4B için otonom mekanik temizleme robotu (Self-clearing drone) devreye sokuldu.');
    addPlcLog('DRONE-SYS', 'Sektör 4B sıkışıklığı gidermek için mekanik itici kol drone sevk edildi.');
    setNotification('Kargo Tünelinde Takılma', 'Bagajınız tünel aktarımı sırasında teknik bir takılma yaşamıştır. Ekiplerimiz otonom olarak müdahale etmektedir.', 'warning');

    schedule(() => {
      set({ isBaggageStuck: false, stuckConveyorSector: '' });
      addBlock('Konveyör Sensör Analizi', 'Sıkışıklık otonom robot tarafından giderildi. Konveyör bandı yeniden aktif edildi.');
      addPlcLog('PLC-INFO', 'Sensör blokajı temizlendi. Motor çalıştırıldı. Hız = 1.8m/s.');
      setNotification('Aktarım Devam Ediyor', 'Bagajınız tünel geçişinden başarıyla kurtarıldı, uçağa yüklenmeye devam ediyor.', 'success');

      schedule(() => {
        set({ baggageStatus: 'LOADING', timelineStep: 3 });
        addBlock('Uçağa Yükleme', 'Bagaj başarıyla kargo odasına yerleştirildi.');
        addPlcLog('BHS-PLC', 'Uçağa rampa yükleme tamam.');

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
    }, 5000);
  }, 3000);
}
