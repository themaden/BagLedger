import type { ScenarioContext } from './types';

export function runNormalScenario(ctx: ScenarioContext) {
  const { bag, set, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({ baggageStatus: 'CHECKIN', timelineStep: 1 });
  addBlock('Bagaj Check-In', `Bagaj teslim alındı. Sahibi: ${bag.owner}. Ağırlık: ${bag.weight}kg.`);
  addPlcLog('BHS-PLC', `Check-in tartı aktif: ${bag.weight}kg. Motor çalıştırıldı: Hız = 1.2m/s.`);
  setNotification('Bagaj Teslim Alındı', 'Bagajınız başarıyla check-in yapıldı. Takip başladı.', 'success');

  schedule(() => {
    set({ baggageStatus: 'XRAY_SCAN', timelineStep: 2, isScanningBarcode: true, isBarcodeReadable: true });
    addBlock('Edge AI X-Ray Taraması', `X-Ray Tüneli: Barkod başarıyla okundu (${bag.id}). Fiziksel anomali tespit edilmedi.`);
    addPlcLog('OCR-READER', `Optik tarayıcı: Barkod ${bag.id} algılandı. Bilet: ${bag.owner}.`);
    addPlcLog('YOLO-ENGINE', 'Hacimsel model analizi yapıldı. Yüzey anomalisi saptanmadı.');

    schedule(() => {
      set({ isScanningBarcode: false });
      addPlcLog('BHS-PLC', `Diverter 4 komutu alındı: Bagaj ${bag.flightNo} yükleme hattına yönlendiriliyor.`);

      schedule(() => {
        set({ baggageStatus: 'LOADING', timelineStep: 3 });
        addBlock('Uçağa Yükleme', `Bagaj ${bag.flightNo} sefer sayılı uçağın kargo bölümüne yüklendi.`);
        addPlcLog('BHS-PLC', 'Valiz rampa konveyörüne ulaştı. Kargo yükleme onaylandı.');
        setNotification('Uçağa Yüklendi', 'Bagajınız uçağın kargo bölümüne yüklenmiştir.', 'info');

        schedule(() => {
          set({ baggageStatus: 'IN_TRANSIT', timelineStep: 4 });
          addBlock('Uçuş Modu', 'Uçak kalkış yaptı. Bagaj transit sürecinde.');
          addPlcLog('BHS-PLC', 'Uçuş modu aktif. Rampa bantları pasifize edildi.');

          schedule(() => {
            set({ baggageStatus: 'ARRIVED', timelineStep: 5 });
            addBlock('Varış Tüneli Taraması', 'Uçak varış yaptı. Bagaj varış X-Ray tünelinde tarandı. Hasar tespit edilmedi.');
            addPlcLog('ARR-PLC', 'Varış konveyör bandı çalıştırıldı. X-Ray taraması aktif.');
            addPlcLog('YOLO-ENGINE', 'Hasar analizi: Anomali saptanmadı. Valiz bütünlüğü doğrulanmıştır.');
            setNotification('Uçak İniş Yaptı', 'Bagajınız varış havalimanı kargo tüneline ulaştı.', 'info');

            schedule(() => {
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
