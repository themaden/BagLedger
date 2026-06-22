import type { ScenarioContext } from './types';

export function runDamageScenario(ctx: ScenarioContext) {
  const { bag, set, addBlock, addPlcLog, setNotification, schedule } = ctx;

  set({
    baggageStatus: 'CHECKIN',
    timelineStep: 1,
    baggageDetails: { ...bag, hasPreflightDamage: false, hasPostflightDamage: false }
  });
  addBlock('Bagaj Check-In', `Bagaj teslim alındı (${bag.owner}). Hasarsız, temiz 3D mesh.`);
  addPlcLog('BHS-PLC', `Check-in tartı: ${bag.weight}kg. 3D tarayıcı: ${bag.brand} valiz hasarsız.`);
  setNotification('Bagaj Teslim Alındı', 'Bagajınız hasarsız kabul edildi.', 'success');

  schedule(() => {
    set({ baggageStatus: 'LOADING', timelineStep: 3 });
    addBlock('Uçağa Yükleme', 'Bagaj kargo odasına yerleştirildi.');

    schedule(() => {
      set({
        baggageStatus: 'ARRIVED',
        timelineStep: 5,
        baggageDetails: { ...bag, hasPreflightDamage: false, hasPostflightDamage: true }
      });
      addBlock('Varış X-Ray Tüneli', 'ALARM: Varış tünelinde yapılan 3D taramada YENİ HASAR algılandı (Sol üst ezik).');
      addPlcLog('ARR-PLC', 'Varış tüneli taraması tamamlandı.');
      addPlcLog('YOLO-ENGINE', 'HATA: Yeni anomali tespit edildi: DENT-09 (Sol Üst Köşe - Geometri Bozulması). Hasar oranı: %24.');
      addBlock('Akıllı Sigorta Sözleşmesi', 'Akıllı sigorta sözleşmesi tetiklendi. Hasar BagLedger kaynaklı olarak onaylandı. Yolcuya otomatik tazminat teklif ediliyor.');
      addPlcLog('SMART-CONTRACT', 'Akıllı sigorta tetiklendi. Hasar sorumlusu: Yer hizmetleri (TGS). Tazminat havuzu bloke edildi.');
      setNotification('Hasar Tespit Edildi', 'Bagajınızda ulaşımdan kaynaklı yeni bir hasar tespit edilmiştir. Otomatik sigorta teklifi gönderildi.', 'danger');
      set({ claimStatus: 'PENDING' });
    }, 3000);
  }, 3000);
}
