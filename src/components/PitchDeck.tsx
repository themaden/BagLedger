import React, { useState } from 'react';
import { useSimStore } from '../store/useSimStore';
import type { ScenarioType } from '../store/useSimStore';
import {
  ChevronLeft, ChevronRight, Play, RotateCcw, Presentation
} from 'lucide-react';

interface Slide {
  title: string;
  subtitle: string;
  tag: string;
  scenarioId?: ScenarioType;
  scenarioActionText?: string;
  bullets: string[];
  metrics?: { label: string; value: string; colorHex: string }[];
}

export const PitchDeck: React.FC = () => {
  const { triggerScenario, resetSim, currentScenario } = useSimStore();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides: Slide[] = [
    {
      tag: 'Giriş & Vizyon',
      title: 'BagTrack AI',
      subtitle: 'BagLedger Hızlandırma Programı Girişim Sunumu',
      bullets: [
        'Yapay zeka ve blokzincir tabanlı otonom bagaj takip, hasar analiz ve otomatik tazminat ekosistemi.',
        'Müşteri sadakatini koruyan ve hasar operasyon maliyetlerini minimize eden bütünsel BagLedger mobil entegrasyonu.',
        'Yer hizmetleri, havalimanı işletmesi (IGA/BHS) ve havayolunu güvenilir veri zincirinde birleştiren konsorsiyum altyapısı.',
      ],
      metrics: [
        { label: 'Hasar Bildirim Hızı', value: '4.5sn',   colorHex: '#007aff' },
        { label: 'Maliyet Azaltımı',    value: '84%',      colorHex: '#28a745' },
        { label: 'Otomatik Mil Çözümü', value: '1500 Mil', colorHex: '#e30613' },
      ],
    },
    {
      tag: 'Problem',
      title: 'Havayolu Sektöründeki Bagaj Darboğazları',
      subtitle: 'Operasyonel Kayıplar ve Yolcu Memnuniyetsizliği',
      bullets: [
        'Sahte Tazminat Talepleri (Fraud): Önceden var olan hasarları havayoluna yükleyen yolcular — kanıt eksikliği.',
        'Manuel Hasar Süreçleri: Saatler süren bürokratik hasar bildirimleri ve kuyruklarda bekleme.',
        'Konveyör Duraklamaları: Yırtık barkodlu bagajların hattı kilitlemesi ve VIP/Transfer bagaj gecikmeleri.',
      ],
      metrics: [
        { label: 'Ortalama Hasar Süreci', value: '14 Gün', colorHex: '#e30613' },
        { label: 'Yıllık Hasar Maliyeti', value: '$24M+',  colorHex: '#e30613' },
        { label: 'Manuel Kurtarma Süresi', value: '18dk',  colorHex: '#f59e0b' },
      ],
    },
    {
      tag: 'Çözüm — Edge AI & 3D Fotogrametri',
      title: 'Otonom Hasar Analizi ve Güvenlik Taraması',
      subtitle: 'Sorunsuz Yolculuk ve Akıllı Entegrasyon',
      scenarioId: 'NORMAL',
      scenarioActionText: 'Normal Bagaj Akış Simülasyonunu Başlat',
      bullets: [
        'YOLOv8 Edge AI görüntü işleme motoruyla BHS konveyör tünellerinde 3D hacimsel ve yüzey hasar anomalisi tespiti.',
        'UWB (Ultra-wideband) ve iBeacon antenleriyle havalimanı içinde hassas dikey bagaj konumu izleme.',
        'BagLedger Mobil Uygulaması SDK aracılığıyla yolcuya saniyelik şeffaf bildirimler ve 3D interaktif valiz mesh modeli sunumu.',
      ],
      metrics: [
        { label: 'AI Tespit Skoru',   value: '98.4%',  colorHex: '#007aff' },
        { label: 'UWB Konum Sapması', value: '< 20cm', colorHex: '#007aff' },
        { label: 'Edge AI FPS Hızı',  value: '30.0',   colorHex: '#5856d6' },
      ],
    },
    {
      tag: 'Fraud & Sigorta Yönetimi',
      title: 'Yapay Zeka Destekli Sahtekarlık Önleme',
      subtitle: 'Değiştirilemez 3D Karşılaştırma Analizi',
      scenarioId: 'FRAUD',
      scenarioActionText: 'Sahte Hasar Bildirimi & Fraud Algoritmasını Test Et',
      bullets: [
        'Check-in anında alınan 3D mesh model ile varış tüneli mesh modelinin otonom çakıştırılması (Mesh Alignment).',
        'Hasarın uçuş öncesinde zaten var olduğunu saptayarak haksız talepleri anında ve kanıtlı olarak reddetme.',
        'Yer hizmetleri hasar sorumluluk payının AI ile tespiti sayesinde hakkaniyetli rücu yönetimi.',
      ],
      metrics: [
        { label: 'Fraud Tespit Başarısı', value: '100%',  colorHex: '#28a745' },
        { label: 'Hatalı Ödeme Tasarrufu', value: '84%',  colorHex: '#28a745' },
        { label: '3D Hizalama Güveni',    value: '99.4%', colorHex: '#f59e0b' },
      ],
    },
    {
      tag: 'Akıllı Sözleşme (Smart Contract)',
      title: 'Akıllı Tazminat ve Failsafe Yapay Zeka',
      subtitle: 'Hyperledger Fabric & Akıllı Mil Tazminatı',
      scenarioId: 'DAMAGE',
      scenarioActionText: 'Yeni Hasar Algılama & Otomatik Mil Tazminatını Başlat',
      bullets: [
        'Hasar tespitinde Hyperledger üzerinde kurulu akıllı sözleşme (chaincode) ile mil tazminat havuzunun tetiklenmesi.',
        'Yolcunun mobil uygulamasındaki teklifi onaylamasıyla 1500 Milin Miles&Smiles hesabına gRPC API ile saniyeler içinde aktarılması.',
        'Barkodu yırtık bagajların renk, ağırlık ve boyut matrisiyle Failsafe AI ile 4.5 saniyede otonom eşleştirilmesi.',
      ],
      metrics: [
        { label: 'Failsafe Eşleştirme', value: '4.5sn',  colorHex: '#007aff' },
        { label: 'Mil Transfer Süresi', value: '2.0sn',   colorHex: '#28a745' },
        { label: 'Konsorsiyum Hızı',   value: '3000tps',  colorHex: '#5856d6' },
      ],
    },
    {
      tag: 'Gelecek Planı & ROI',
      title: 'Yatırım Getirisi ve Faz 2 Yol Haritası',
      subtitle: 'Sürdürülebilirlik, Green AI ve KVKK Protokolleri',
      scenarioId: 'DELAY',
      scenarioActionText: 'Uçuş Gecikme Önceliklendirme (Rampa AI) Simülasyonu',
      bullets: [
        'Düşük Donanım Maliyeti: Pahalı 3D kameralar yerine check-in kontuarlarında standart 2D kameralar ve fotogrametri.',
        'KVKK ve GDPR Uyum: Yolcu kişisel verileri kaydedilmeden sadece bagaj geometrisi barkod nosuyla eşleşme yapılıp silinmesi.',
        'Green AI Entegrasyonu: Gecikmeli transfer bagajları için VIP Rampa traktörlerinin rotasını optimize ederek CO₂ azaltma.',
      ],
      metrics: [
        { label: 'Karbon CO₂ Tasarrufu', value: '120kg', colorHex: '#28a745' },
        { label: 'Yatırım Geri Dönüşü', value: '6 Ay',   colorHex: '#28a745' },
        { label: 'Müşteri Memnuniyeti', value: '+45%',    colorHex: '#007aff' },
      ],
    },
  ];

  const activeSlide = slides[currentSlide];

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        background: '#ffffff',
        borderRadius: '20px',
        border: '0.5px solid rgba(0,0,0,0.05)',
        boxShadow: '0px 4px 16px rgba(0,0,0,0.06)',
      }}
    >
      {/* Red gradient header bar */}
      <div
        className="px-5 py-3.5 flex items-center justify-between"
        style={{
          background: 'linear-gradient(135deg, #e30613 0%, #900008 100%)',
          borderRadius: '20px 20px 0 0',
        }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}
          >
            <Presentation className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.20)', color: '#fff' }}
              >
                {activeSlide.tag}
              </span>
              <span className="text-[8px] text-white/60 font-semibold">
                Slayt {currentSlide + 1} / {slides.length}
              </span>
            </div>
            <h2 className="text-sm font-black text-white tracking-wide m-0 mt-0.5">
              {activeSlide.title}
            </h2>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-2">
          {/* Page dots */}
          <div className="hidden md:flex items-center gap-1.5 mr-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className="transition-all cursor-pointer rounded-full"
                style={{
                  width: i === currentSlide ? '16px' : '6px',
                  height: '6px',
                  background: i === currentSlide ? '#ffffff' : 'rgba(255,255,255,0.35)',
                }}
              />
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(p => Math.max(p - 1, 0))}
            disabled={currentSlide === 0}
            className="p-1.5 rounded-xl cursor-pointer disabled:opacity-30 transition-all"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
          <button
            onClick={() => setCurrentSlide(p => Math.min(p + 1, slides.length - 1))}
            disabled={currentSlide === slides.length - 1}
            className="p-1.5 rounded-xl cursor-pointer disabled:opacity-30 transition-all"
            style={{ background: 'rgba(255,255,255,0.15)' }}
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* Slide body */}
      <div className="p-5">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">

          {/* Bullets — 8 cols */}
          <div className="md:col-span-8 flex flex-col gap-3">
            <p className="text-[11px] font-semibold text-[#5e3f3b] leading-normal m-0 italic">
              "{activeSlide.subtitle}"
            </p>
            <ul className="list-none p-0 m-0 flex flex-col gap-2">
              {activeSlide.bullets.map((bullet, idx) => (
                <li key={idx} className="text-[10px] text-[#eceff4] leading-relaxed flex items-start gap-2">
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-black shrink-0 mt-0.5 text-white"
                    style={{ background: '#e30613', minWidth: '16px' }}
                  >
                    {idx + 1}
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Metrics — 4 cols */}
          <div className="md:col-span-4 flex flex-col gap-2">
            <div className="text-[9px] font-black uppercase tracking-wider text-[#8e8e93] mb-1">
              Anahtar Metrikler & Etki
            </div>
            {activeSlide.metrics?.map((metric, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                style={{
                  background: '#f9f9fe',
                  border: '0.5px solid rgba(0,0,0,0.05)',
                }}
              >
                <span className="text-[9px] text-[#8e8e93] font-medium">{metric.label}</span>
                <span className="text-sm font-black" style={{ color: metric.colorHex }}>{metric.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Scenario action footer */}
        {activeSlide.scenarioId && (
          <div
            className="mt-4 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3"
            style={{ borderTop: '0.5px solid rgba(0,0,0,0.06)' }}
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#28a745] animate-ping" />
              <span className="text-[9px] text-[#8e8e93] font-bold uppercase tracking-wider">
                Sunum Etkileşimli Canlı Simülasyon
              </span>
            </div>
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => triggerScenario(activeSlide.scenarioId!)}
                className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl font-bold text-[11px] text-white cursor-pointer transition-all"
                style={{
                  background: currentScenario === activeSlide.scenarioId
                    ? 'linear-gradient(135deg,#5856d6,#3634a3)'
                    : 'linear-gradient(135deg,#28a745,#1e7e34)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
                }}
              >
                <Play className="w-3.5 h-3.5" />
                {activeSlide.scenarioActionText}
              </button>
              <button
                onClick={() => resetSim()}
                className="p-2 rounded-xl cursor-pointer transition-all"
                style={{
                  background: 'rgba(0,0,0,0.04)',
                  border: '0.5px solid rgba(0,0,0,0.08)',
                  color: '#8e8e93',
                }}
                title="Simülasyonu Sıfırla"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
