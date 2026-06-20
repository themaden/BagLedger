import time
import json
import random
import hashlib
from datetime import datetime

# ==========================================
# BagTrack AI - Core AI & Blockchain Engine
# ==========================================

class BagTrackAI:
    def __init__(self):
        print("[INIT] BagTrack AI YOLOv8 Model Yükleniyor...")
        time.sleep(1)
        self.model_loaded = True
        print("[INIT] Model Başarıyla Yüklendi. Edge AI Hazır.\n")

    def analyze_image(self, stage, image_path, force_status=None):
        """
        Kameradan gelen valiz fotoğrafını (mock) işleyip hasar analizi yapar.
        force_status: Test senaryoları için 'DAMAGED' veya 'CLEAN' zorlaması yapılabilir.
        """
        print(f"[{stage}] Kamera görüntüsü işleniyor: {image_path}")
        time.sleep(1.5) # Yapay zeka işleme süresini simüle eder
        
        # Gerçek dünyada burada cv2.imread ve model.predict(img) çalışır.
        # Biz mock veri ile ilerliyoruz:
        status = force_status if force_status else random.choice(["DAMAGED", "CLEAN", "CLEAN"]) # %66 ihtimalle sağlam
        
        if status == "DAMAGED":
            damage_type = random.choice(["DENT (Çökük)", "SCRATCH (Derin Çizik)", "CRACK (Kırık)", "WHEEL_BROKEN (Tekerlek Kırık)"])
            confidence = round(random.uniform(92.5, 99.8), 2)
            print(f"[{stage}] [UYARI] Hasar Tespit Edildi! Tür: {damage_type}, Güven Skoru: %{confidence}")
            return {"status": "DAMAGED", "damage_type": damage_type, "confidence": confidence}
        else:
            print(f"[{stage}] [OK] Valiz Temiz. Hasar Tespit Edilmedi. (Güven Skoru: %99.1)")
            return {"status": "CLEAN", "damage_type": None, "confidence": 99.1}

class BlockchainLedger:
    def __init__(self):
        self.chain = []

    def create_block(self, passenger_pnr, bag_id, stage, ai_data):
        """
        AI analiz sonucunu değiştirilemez şekilde (Immutable) Hyperledger/Blockchain'e yazar.
        """
        timestamp = datetime.now().isoformat()
        data_string = f"{passenger_pnr}-{bag_id}-{stage}-{json.dumps(ai_data)}"
        block_hash = hashlib.sha256(data_string.encode()).hexdigest()
        
        block = {
            "timestamp": timestamp,
            "passenger_pnr": passenger_pnr,
            "bag_id": bag_id,
            "stage": stage,
            "ai_data": ai_data,
            "hash": block_hash
        }
        self.chain.append(block)
        print(f"[BLOCKCHAIN] Kayıt eklendi. TxHash: 0x{block_hash[:16]}...")
        return block

def process_automatic_refund(passenger_pnr, miles_smiles_id):
    """
    Sorgusuz Sualsiz İade (Smart Contract)
    """
    print("\n[SMART CONTRACT] Akıllı sözleşme tetiklendi!")
    print(f"[SMART CONTRACT] Hasarın ulaşım sırasında oluştuğu kanıtlandı (Check-in sağlam, Varış hasarlı).")
    print(f"[SMART CONTRACT] Müşteri no: {miles_smiles_id} için SORGUSUZ SUALSİZ iade başlatılıyor...")
    time.sleep(1.5)
    print(f"[SMART CONTRACT] [BASARILI] 1500 Mil {miles_smiles_id} hesabına aktarıldı. Rapor otomatik oluşturuldu ve dosya kapatıldı.\n")

# ==========================================
# ANA SİMÜLASYON AKIŞI
# ==========================================

def run_simulation(passenger_pnr, bag_id, miles_smiles_id, scenario_type="RANDOM"):
    print("="*70)
    print(f"BAGTRACK AI - YOLCU BAGAJ SİMÜLASYONU BAŞLIYOR | Mod: {scenario_type}")
    print(f"Yolcu PNR: {passenger_pnr} | Bagaj ID: {bag_id}")
    print("="*70)

    ai_engine = BagTrackAI()
    ledger = BlockchainLedger()

    # Senaryo zorlamaları
    check_in_force = None
    arrival_force = None
    if scenario_type == "HASAR_TAZMINAT":
        check_in_force = "CLEAN"
        arrival_force = "DAMAGED"
    elif scenario_type == "FRAUD_ENGELLEME":
        check_in_force = "DAMAGED"
        arrival_force = "DAMAGED"
    elif scenario_type == "NORMAL_AKIS":
        check_in_force = "CLEAN"
        arrival_force = "CLEAN"

    # 1. ADIM: Check-in (Teslim Noktası)
    print("\n--- 1. ADIM: CHECK-IN (GİDİŞ HAVALİMANI) ---")
    print("[YOLCU] Yolcu valizini teslim etti ve fotoğrafı çekildi.")
    check_in_result = ai_engine.analyze_image("CHECK-IN", "cam_ist_counter_04.jpg", force_status=check_in_force)
    
    if check_in_result["status"] == "DAMAGED":
        print("[SİSTEM] Valiz zaten hasarlı teslim alındı. Müşteriye bildirim gönderildi.")
    else:
        print("[SİSTEM] Valiz sağlam teslim alındı.")
    
    ledger.create_block(passenger_pnr, bag_id, "CHECK-IN", check_in_result)

    # Uçuş Simülasyonu
    print("\n[SİSTEM] Bagaj uçağa yüklendi. Uçuş gerçekleşiyor...\n")
    time.sleep(2)

    # 2. ADIM: Varış Tüneli (Destination)
    print("--- 2. ADIM: VARIŞ TÜNELİ (HEDEF HAVALİMANI) ---")
    print("[SİSTEM] Uçak indi. Valiz konveyör bandında ilerliyor, 2. fotoğrafı çekiliyor.")
    arrival_result = ai_engine.analyze_image("VARIŞ", "cam_lhr_tunnel_02.jpg", force_status=arrival_force)
    ledger.create_block(passenger_pnr, bag_id, "ARRIVED", arrival_result)

    # 3. ADIM: Karşılaştırma ve Karar
    print("\n--- 3. ADIM: AI 3D KARŞILAŞTIRMA VE KARAR ---")
    
    if check_in_result["status"] == "CLEAN" and arrival_result["status"] == "DAMAGED":
        # Valiz sağlam teslim edildi, ama varışta hasarlı çıktı!
        print("[KARAR] [HATA] Valiz sağlam teslim edilmiş ancak ulaşım sırasında HASAR GÖRMÜŞTÜR!")
        print("[KARAR] Blockchain kayıtları doğrulandı. Sorumluluk: THY / Yer Hizmetleri.")
        print("[KARAR] Otomatik hasar raporu oluşturuluyor...")
        process_automatic_refund(passenger_pnr, miles_smiles_id)
        
    elif check_in_result["status"] == "DAMAGED" and arrival_result["status"] == "DAMAGED":
        # Fraud (Sahtekarlık) Engelleme
        print("[KARAR] [BILGI] FRAUD TESPİTİ: Valiz zaten check-in sırasında hasarlıydı!")
        print("[KARAR] Blockchain kanıtları mevcut. Yolcunun varışta oluşturmaya çalıştığı yeni hasar talebi REDDEDİLDİ.")
        print("[KARAR] Haksız tazminat ödemesi engellendi.")
        
    elif check_in_result["status"] == "CLEAN" and arrival_result["status"] == "CLEAN":
        # Sorunsuz Teslimat
        print("[KARAR] [OK] Valiz sorunsuz ve sağlam bir şekilde teslim edildi. Herhangi bir işlem gerekmiyor.")
        
    else:
        print("[KARAR] Valiz varışta temiz görünüyor.")

    print("="*70)
    print("SİMÜLASYON TAMAMLANDI")
    print("="*70)

if __name__ == "__main__":
    print("Hangi Senaryoyu Test Etmek İstersiniz?")
    print("1 - Normal Akış (Sağlam Gidiş, Sağlam Varış)")
    print("2 - Hasar & Tazminat (Sağlam Gidiş, Hasarlı Varış -> İade Yapılır)")
    print("3 - Fraud Engelleme (Hasarlı Gidiş, Hasarlı Varış -> İade Reddedilir)")
    
    # Varsayılan olarak Hasar & Tazminat senaryosunu çalıştıralım:
    print("\n=> Senaryo 2: Hasar & Tazminat seçildi...\n")
    run_simulation(
        passenger_pnr="ABC123X", 
        bag_id="TR-987654321", 
        miles_smiles_id="TK849302111",
        scenario_type="HASAR_TAZMINAT"
    )
