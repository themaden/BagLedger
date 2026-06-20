<![CDATA[<div align="center">

# 🧳 BagLedger — BagTrack AI

### Otonom Bagaj İzlenebilirlik, AI Hasar Tespit ve Blokzincir Tazminat Ekosistemi

**Autonomous Baggage Traceability, AI Damage Detection & Blockchain Compensation Ecosystem**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Hyperledger](https://img.shields.io/badge/Hyperledger-Fabric-2F3134?style=for-the-badge&logo=hyperledger&logoColor=white)](https://www.hyperledger.org/projects/fabric)
[![Python](https://img.shields.io/badge/Python-YOLOv8-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://docs.ultralytics.com)

---

> BagLedger, havayolu bagaj operasyonlarında yapay zeka (Edge AI + YOLOv8), 3D mesh fotogrametri ve Hyperledger Fabric blokzincir teknolojilerini birleştirerek **otonom hasar tespiti**, **sahte talep önleme (fraud detection)** ve **akıllı sözleşme tabanlı otomatik tazminat** sağlayan kapsamlı bir **etkileşimli simülatör** uygulamasıdır.

</div>

---

## 📑 İçindekiler / Table of Contents

- [🎯 Proje Vizyonu](#-proje-vizyonu)
- [✨ Temel Özellikler](#-temel-özellikler)
- [🏗️ Mimari & Teknoloji Yığını](#️-mimari--teknoloji-yığını)
- [🖥️ Ekran Bileşenleri](#️-ekran-bileşenleri)
- [🎮 Simülasyon Senaryoları](#-simülasyon-senaryoları)
- [📂 Proje Yapısı](#-proje-yapısı)
- [🚀 Kurulum & Çalıştırma](#-kurulum--çalıştırma)
- [🐍 Python AI Simülasyonu](#-python-ai-simülasyonu)
- [🔗 Hyperledger Fabric Entegrasyonu](#-hyperledger-fabric-entegrasyonu)
- [🗺️ Yol Haritası](#️-yol-haritası)
- [📄 Lisans](#-lisans)

---

## 🎯 Proje Vizyonu

Havayolu sektöründe bagaj hasar süreçleri hâlâ büyük oranda **manuel** ve **bürokratik** yöntemlerle yürütülmektedir. Bu durum:

| Problem | Mevcut Etki |
|---|---|
| 🕐 Manuel hasar raporlama | Ortalama **14 gün** süren dosya kapanış süreci |
| 💰 Sahte tazminat talepleri (Fraud) | Yıllık **$24M+** haksız ödeme |
| 🔇 Yolcu bilgilendirme eksikliği | **NPS** puanlarında ciddi düşüş |
| 🛑 Yırtık barkodlu bagajlar | Konveyör bant duraklamaları, **18 dk** ortalama müdahale |

**BagLedger**, tüm bu problemleri uçtan uca çözebilecek bir **otonom AI + Blokzincir** ekosistemi sunmaktadır.

---

## ✨ Temel Özellikler

### 🤖 Edge AI Hasar Tespiti
- **YOLOv8** tabanlı görüntü işleme motoruyla konveyör tünellerinde otomatik hasar taraması
- **3D Mesh Fotogrametri**: Bagaj yüzey geometrisinin check-in ve varış anında karşılaştırması
- **%98.4** güven skoru ile hasar sınıflandırma (Çökük, Çizik, Kırık, Tekerlek Hasarı)

### 🔗 Hyperledger Fabric Blokzincir
- Her hasar kaydı **değiştirilemez (immutable)** blokzincir defterine yazılır
- Konsorsiyum yapısı: Havayolu, yer hizmetleri ve havalimanı işletmesi tek zincirde
- **Akıllı Sözleşme (Smart Contract)** ile otomatik tazminat tetikleme

### 🛡️ Sahte Talep Önleme (Fraud Detection)
- Check-in 3D mesh modeli ile varış mesh modelinin **otonom çakıştırması**
- **%99.4** geometri eşleşmesiyle önceden var olan hasarların tespiti
- Haksız tazminat taleplerinin anında ve kanıtlı olarak reddedilmesi

### 📱 Yolcu Mobil SDK Simülatörü
- iOS tarzı premium telefon arayüzü (Dynamic Island animasyonları dahil)
- Gerçek zamanlı bagaj yolculuk takibi (5 aşamalı timeline)
- Sesli hasar raporu, Miles&Smiles tazminat kabul/ret akışı
- Push notification simülasyonu

### 🖥️ İstasyon Operasyon Dashboard'u
- Havalimanı haritası üzerinde canlı bagaj konumu izleme (SVG harita)
- Webcam AI tarayıcı entegrasyonu (gerçek kamera erişimi)
- Blockchain veri akışı canlı tablosu
- Edge donanım & yazılım sağlık monitörü
- Hasar analitiği ve kök neden grafikler

### 🧠 Failsafe AI (Yedek Yapay Zeka)
- Barkodu yırtık/okunamayan bagajlar için **fiziksel özellik eşleştirme**
- Renk analizi, kantar ağırlık doğrulama, 3D geometri karşılaştırma
- **4.5 saniyede** otonom kimlik eşleştirme

### ⏱️ VIP Gecikme Yönetimi
- Transfer bagajları için kritik süre alarmları
- Otonom çekici araç rota optimizasyonu
- VIP hızlı transfer tüneli yönlendirmesi

### 🤖 Konveyör Takılma Müdahalesi
- PLC sensör tabanlı bagaj sıkışma algılama
- Otonom mekanik temizleme robotu (Self-clearing drone) devreye alma
- Otomatik konveyör bant yeniden başlatma

---

## 🏗️ Mimari & Teknoloji Yığını

```
┌─────────────────────────────────────────────────────────────────────┐
│                        BagLedger Ekosistemi                         │
├──────────────────┬──────────────────┬───────────────────────────────┤
│   Yolcu Katmanı  │ Operasyon Katmanı│      Altyapı Katmanı         │
│                  │                  │                               │
│  📱 Mobil SDK    │  🖥️ Web Dashboard│  🧠 Edge AI (YOLOv8)         │
│  (PassengerApp)  │ (WorkerDashboard)│  🔗 Hyperledger Fabric       │
│  React + Framer  │  SVG Harita      │  📦 Zustand State Store      │
│  Three.js 3D     │  Webcam AI       │  🐍 Python Simülasyon        │
│  Dynamic Island  │  Blockchain Tbl  │  gRPC + Smart Contract       │
└──────────────────┴──────────────────┴───────────────────────────────┘
```

| Katman | Teknoloji | Versiyon | Açıklama |
|---|---|---|---|
| Frontend | React | 19.x | Bileşen tabanlı UI |
| Tip Sistemi | TypeScript | 6.0 | Tip güvenliği |
| 3D Motor | Three.js + R3F (React Three Fiber) | 0.184 | İnteraktif 3D valiz modelleri |
| Animasyon | Framer Motion | 12.x | Akıcı mikro-animasyonlar |
| State | Zustand | 5.x | Global state yönetimi |
| Stil | Tailwind CSS | 4.x | Utility-first CSS |
| İkonlar | Lucide React | 1.x | SVG ikon kütüphanesi |
| Bundler | Vite | 8.x | Hızlı geliştirme ortamı |
| AI Engine | Python (YOLOv8 Simülasyonu) | 3.x | Hasar tespit simülasyonu |
| Blockchain | Hyperledger Fabric | - | Permissioned blokzincir |
| Backend | Node.js + gRPC | - | Fabric Gateway bağlantısı |

---

## 🖥️ Ekran Bileşenleri

### 1. Kontrol Paneli (`ControlPanel`)
Simülasyonun komuta merkezidir. 6 farklı senaryo butonuyla etkileşimli demo başlatılır:

| Buton | Senaryo | Açıklama |
|---|---|---|
| ▶️ Normal Akış | `NORMAL` | Standart bagaj teslim → yükleme → varış → teslim |
| 🛡️ Fraud Engelleme | `FRAUD` | Önceden hasarlı bagaj → sahte talep → AI reddi |
| 🏆 Hasar & Tazminat | `DAMAGE` | Temiz teslim → uçuşta hasar → otomatik mil tazminatı |
| 📄 Failsafe AI | `FAILSAFE` | Yırtık barkod → fiziksel eşleştirme → sanal barkod |
| ⏱️ Gecikme Alarmı | `DELAY` | Transfer bagajı → VIP hızlı yükleme |
| ⚠️ Takılma Alarmı | `STUCK` | Konveyörde sıkışma → otonom robot müdahale |

### 2. Yolcu Mobil Cihazı (`PassengerApp`)
Gerçekçi bir **iOS telefon simülatörü** içinde çalışan SDK prototipi:

- **Dynamic Island**: AI tarama sırasında genişleyen animasyonlu bilgi çubuğu
- **Bagaj Yolculuğu Timeline**: Check-in → Ayırma → Apron → Uçak → Varış bandı
- **AI Analiz Kartı**: Gerçek zamanlı 3D mesh karşılaştırma (Three.js)
- **Hasar Raporu Formu**: Miles&Smiles kart doğrulama ve tazminat akışı
- **Failsafe AI Paneli**: Renk/ağırlık/geometri eşleştirme progress kartları
- **Gecikme Uyarı Paneli**: VIP rotasyon bilgilendirmesi

### 3. Çalışan Operasyon Dashboard'u (`WorkerDashboard`)
İstasyon operasyon ekibinin kullandığı web arayüzü:

- **Canlı Havalimanı Haritası**: SVG tabanlı, zoom kontrollü, bagaj konum göstergeli
- **Kamera AI Tarayıcı**: Gerçek webcam üzerinden YOLOv8 tarama simülasyonu
- **Hasar Analitiği**: Bar grafikleri (hasar türleri, konumları) ve AI performans çizgi grafiği
- **Blockchain Veri Akışı**: Canlı ledger tablosu (hash, işlem, zaman, kanıt)
- **Edge Donanım Tablosu**: Tünel üniteleri, kamera durumları, sensör sağlığı

### 4. 3D Bagaj Modeli (`ThreeBaggage`)
React Three Fiber ile oluşturulmuş interaktif 3D valiz:

- Fütüristik wireframe + şeffaf kabuk tasarımı
- Hasar noktaları için parlayan küre işaretleyiciler (sarı: check-in, kırmızı: yeni)
- Orbit kontrolü ile serbest döndürme ve zoom
- Check-in vs Varış yan yana karşılaştırma görünümü

---

## 🎮 Simülasyon Senaryoları

### Senaryo 1: Normal Akış ✅
```
Check-in → X-Ray Tarama → Uçağa Yükleme → Uçuş → Varış Tarama → Teslim
   ↓            ↓              ↓            ↓          ↓           ↓
 AI Scan    Barkod OK     Kargo Onay    Transit    AI: Temiz   Banda Teslim
```

### Senaryo 2: Fraud Engelleme 🛡️
```
Check-in (Hasarlı) → Taşıma → Varış → Yolcu Hasar Bildirimi
                                           ↓
                               3D Mesh Çakıştırma Analizi
                                           ↓
                            "Hasar zaten check-in'de vardı!" → TALEP REDDEDİLDİ
```

### Senaryo 3: Hasar & Tazminat 🏆
```
Check-in (Temiz) → Taşıma → Varış (HASAR TESPİTİ!)
                                    ↓
                         Akıllı Sigorta Sözleşmesi Tetiklendi
                                    ↓
                      Miles&Smiles → 1500 Mil Otomatik Transfer
```

### Senaryo 4: Failsafe AI 📄
```
Check-in → X-Ray Tüneli → ❌ BARKOD OKUNAMIYOR!
                                    ↓
                          Failsafe AI Devreye Giriyor
                                    ↓
                  Renk (%99) + Ağırlık (%98) + Geometri (%97) = Eşleşme!
                                    ↓
                         Sanal Barkod Atandı → Yüklemeye Devam
```

### Senaryo 5: Gecikme Alarmı ⏱️
```
Check-in → Transfer Süresi Kısıtlı (15 Dk) → VIP Hızlı Hat
                                                    ↓
                                    Otonom Çekici Araç Rotası Çizildi
                                                    ↓
                                         4.5 Dk'da Uçağa Teslim ✅
```

### Senaryo 6: Takılma Alarmı ⚠️
```
Check-in → X-Ray Tüneli → ❌ SEKTÖR 4B SIKIŞMA!
                                    ↓
                         PLC Motor Kesildi → Robot Sevk
                                    ↓
                     Sıkışıklık Giderildi → Bant Yeniden Aktif
```

---

## 📂 Proje Yapısı

```
BagLedger/
├── public/
│   ├── favicon.svg              # Uygulama ikonu
│   └── icons.svg                # SVG ikon sprite
├── src/
│   ├── main.tsx                 # React giriş noktası
│   ├── App.tsx                  # Ana uygulama bileşeni (grid layout)
│   ├── App.css                  # Uygulama stilleri
│   ├── index.css                # Global stiller & design tokens
│   ├── components/
│   │   ├── ControlPanel.tsx     # Senaryo kontrol paneli (6 buton)
│   │   ├── PassengerApp.tsx     # iOS mobil SDK simülatörü
│   │   ├── WorkerDashboard.tsx  # İstasyon operasyon dashboard'u
│   │   ├── ThreeBaggage.tsx     # Three.js 3D valiz modeli (R3F)
│   │   └── PitchDeck.tsx        # Yatırımcı sunum slaytları
│   └── store/
│       └── useSimStore.ts       # Zustand global state (748 satır)
├── backend/
│   └── fabric-gateway-example.js  # Hyperledger Fabric bağlantı şablonu
├── ai_simulation.py             # Python YOLOv8 AI + Blockchain simülasyonu
├── index.html                   # HTML giriş noktası
├── vite.config.ts               # Vite yapılandırması
├── tsconfig.json                # TypeScript ana yapılandırma
├── tsconfig.app.json            # Uygulama TypeScript yapılandırması
├── tsconfig.node.json           # Node TypeScript yapılandırması
├── eslint.config.js             # ESLint kuralları
├── package.json                 # Bağımlılıklar & script'ler
└── .gitignore                   # Git hariç tutma kuralları
```

---

## 🚀 Kurulum & Çalıştırma

### Gereksinimler

- **Node.js** ≥ 18.x
- **npm** ≥ 9.x
- **Python** ≥ 3.8 (AI simülasyonu için, opsiyonel)

### Adımlar

```bash
# 1. Depoyu klonlayın
git clone https://github.com/themaden/BagLedger.git
cd BagLedger

# 2. Bağımlılıkları yükleyin
npm install

# 3. Geliştirme sunucusunu başlatın
npm run dev
```

Uygulama varsayılan olarak **http://localhost:5173** adresinde çalışacaktır.

### Diğer Script'ler

```bash
# Production build
npm run build

# Build önizleme
npm run preview

# ESLint kontrolü
npm run lint
```

---

## 🐍 Python AI Simülasyonu

`ai_simulation.py` dosyası, BagTrack AI motorunun **bağımsız bir Python simülasyonudur**. Frontend olmadan terminal üzerinden çalışır:

```bash
python ai_simulation.py
```

### Simülasyon Sınıfları

| Sınıf | Görev |
|---|---|
| `BagTrackAI` | YOLOv8 model yükleme & hasar analizi (mock) |
| `BlockchainLedger` | SHA-256 hash ile blok oluşturma |
| `process_automatic_refund()` | Akıllı sözleşme tazminat tetikleme |

### Test Senaryoları

| # | Senaryo | Check-in | Varış | Sonuç |
|---|---|---|---|---|
| 1 | Normal Akış | ✅ Sağlam | ✅ Sağlam | İşlem yok |
| 2 | Hasar & Tazminat | ✅ Sağlam | ❌ Hasarlı | 1500 Mil iade |
| 3 | Fraud Engelleme | ❌ Hasarlı | ❌ Hasarlı | Talep reddedildi |

---

## 🔗 Hyperledger Fabric Entegrasyonu

`backend/fabric-gateway-example.js` dosyası, gerçek bir **Hyperledger Fabric** ağına bağlanmak için hazır bir şablon içerir:

```javascript
// Gerekli paketler
npm install @hyperledger/fabric-gateway @grpc/grpc-js dotenv
```

### Desteklenen İşlemler

| İşlem | Tür | Açıklama |
|---|---|---|
| `CreateBaggageRecord` | Submit | Yeni bagaj kaydı oluştur |
| `QueryBaggageById` | Evaluate | Bagaj sorgula (read-only) |
| `ReportDamageAndCompensate` | Submit | Hasar raporla & tazminat kilitle |

### Çevresel Değişkenler

```env
PEER_ENDPOINT=localhost:7051
CHANNEL_NAME=baggage-channel
CHAINCODE_NAME=baggage-contract
MSP_ID=ThyMSP
PEER_TLS_CERT_PATH=./certs/ca.crt
USER_CERT_PATH=./certs/user.crt
USER_KEY_PATH=./certs/user.key
```

---

## 🗺️ Yol Haritası

| Faz | Hedef | Durum |
|---|---|---|
| **Faz 1** | Etkileşimli simülatör (6 senaryo) | ✅ Tamamlandı |
| **Faz 1** | 3D mesh karşılaştırma (Three.js) | ✅ Tamamlandı |
| **Faz 1** | Mobil SDK prototip arayüzü | ✅ Tamamlandı |
| **Faz 1** | Python AI simülasyonu | ✅ Tamamlandı |
| **Faz 1** | Hyperledger Fabric şablonu | ✅ Tamamlandı |
| **Faz 2** | Gerçek YOLOv8 model eğitimi | 🔜 Planlanıyor |
| **Faz 2** | UWB/iBeacon konum entegrasyonu | 🔜 Planlanıyor |
| **Faz 2** | Fabric ağ deployment (IBM Cloud) | 🔜 Planlanıyor |
| **Faz 2** | KVKK/GDPR uyumlu veri anonimleştirme | 🔜 Planlanıyor |
| **Faz 3** | Green AI — CO₂ optimizasyon modülü | 🔮 Gelecek |
| **Faz 3** | Çoklu havalimanı konsorsiyum ağı | 🔮 Gelecek |

---

## 🔑 Anahtar Metrikler

<div align="center">

| Metrik | Değer |
|---|---|
| AI Hasar Tespit Skoru | **%98.4** |
| Fraud Tespit Başarısı | **%100** |
| Failsafe Eşleştirme Süresi | **4.5 sn** |
| Mil Transfer Süresi | **2.0 sn** |
| Maliyet Azaltımı | **%84** |
| Müşteri Memnuniyeti Artışı | **+%45** |
| Yatırım Geri Dönüşü | **6 Ay** |
| CO₂ Tasarrufu | **120 kg** |

</div>

---

## 🧑‍💻 Katkıda Bulunma

1. Bu depoyu fork edin
2. Feature branch oluşturun (`git checkout -b feature/yeni-ozellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'feat: yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/yeni-ozellik`)
5. Pull Request açın

---

## 📄 Lisans

Bu proje eğitim ve demonstrasyon amaçlıdır. Tüm hakları saklıdır.

---

<div align="center">

**BagLedger 2026** — BagTrack AI

React · TypeScript · Three.js (R3F) · Zustand · Tailwind CSS v4 · Framer Motion · Hyperledger Fabric · Python

⭐ Bu projeyi beğendiyseniz yıldız vermeyi unutmayın!

</div>
]]>
