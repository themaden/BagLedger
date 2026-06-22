import type { ScenarioContext } from './types';

export function runDelayScenario(ctx: ScenarioContext) {
  const { bag, set, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
  addBlock('Bagaj Check-In', `Transfer bagajı check-in yapıldı (${bag.owner}, ${bag.flightNo}). Ön uçak rötar yaptı. Sıkışık transfer süresi.`);
  addPlcLog('BHS-PLC', `Öncelikli bagaj kaydı alındı: ${bag.id}. Transfer alarm süresi: 15 dakika.`);

  schedule(() => {
    set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, delayAlertActive: true });
    addBlock('Transfer Uyarısı', `ALARM: ${bag.flightNo} Transfer Süresi Kısıtlı! Kalkışa son 15 dakika. Bagaj acil statüde.`);
    addPlcLog('BHS-PLC', 'Kritik alarm: bagaj diverted to VIP hızlı transfer tüneli.');
    setNotification('Transfer Bagajı Uyarısı', 'Bagajınız sıkışık uçuş transferi sebebiyle VIP Hızlı Taşıma statüsüne alınmıştır.', 'warning');

    schedule(() => {
      set({ baggageStatus: 'LOADING', timelineStep: 3 });
      addBlock('VIP Hızlı Yükleme', 'Otonom çekici arabası bagajı uçağa 4.5 dakikada ulaştırdı. Yükleme tamam.');
      addPlcLog('RAMP-TRACTOR', 'Otonom traktör 4 bagajı alıp en kısa rotadan uçağa yönlendi. Rota süresi: 4.2 dakika.');
      addPlcLog('BHS-PLC', 'Yükleme onaylandı. Gecikme giderildi.');
      setNotification('Bagajınız Yetişti', 'Transfer bagajınız son dakika uçağa başarıyla yetiştirildi.', 'success');
      set({ delayAlertActive: false });

      schedule(() => {
        set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
        schedule(() => {
          set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
          schedule(() => {
            set({ baggageStatus: 'DELIVERED', timelineStep: 6 });
          }, 3000);
        }, 3000);
      }, 3000);
    }, 4000);
  }, 3000);
}
