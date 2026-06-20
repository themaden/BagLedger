/**
 * THY TERMINAL 2026 - BagTrack AI Project
 * Hyperledger Fabric (Private / Permissioned Blockchain) Real Connection Template
 * 
 * This file demonstrates how to connect a real Node.js Backend Gateway to a 
 * production Hyperledger Fabric network (e.g., hosted on IBM Blockchain or a remote VPS)
 * using the official `@hyperledger/fabric-gateway` SDK.
 * 
 * Requirements:
 * npm install @hyperledger/fabric-gateway @grpc/grpc-js dotenv
 */

const fs = require('fs');
const path = require('path');
const grpc = require('@grpc/grpc-js');
const { connect, signers } = require('@hyperledger/fabric-gateway');
const crypto = require('crypto');

// Load environment variables (connection profiles, paths, user certificates)
require('dotenv').config();

// 1. Paths to peer TLS certificates and user credential files
const PEER_TLS_CERT_PATH = process.env.PEER_TLS_CERT_PATH || path.resolve(__dirname, 'certs', 'ca.crt');
const USER_CERT_PATH = process.env.USER_CERT_PATH || path.resolve(__dirname, 'certs', 'user.crt');
const USER_KEY_PATH = process.env.USER_KEY_PATH || path.resolve(__dirname, 'certs', 'user.key');

const PEER_ENDPOINT = process.env.PEER_ENDPOINT || 'localhost:7051';
const CHANNEL_NAME = process.env.CHANNEL_NAME || 'baggage-channel';
const CHAINCODE_NAME = process.env.CHAINCODE_NAME || 'baggage-contract';
const MSP_ID = process.env.MSP_ID || 'ThyMSP';

async function main() {
    console.log('=== Hyperledger Fabric Gateway Başlatılıyor ===');

    // A. gRPC Bağlantısı Kurma (Güvenli TLS Bağlantısı)
    const tlsCredentials = grpc.credentials.createSsl(fs.readFileSync(PEER_TLS_CERT_PATH));
    const client = new grpc.Client(PEER_ENDPOINT, tlsCredentials, {
        'grpc.ssl_target_name_override': 'peer0.thy.com'
    });

    // B. Kullanıcı Kimlik Bilgilerini Yükleme (Identity & Signing)
    const credentials = fs.readFileSync(USER_CERT_PATH);
    const identity = { mspId: MSP_ID, credentials };

    // Kullanıcı Özel Anahtarını Yükleme
    const privateKeyPem = fs.readFileSync(USER_KEY_PATH);
    const privateKey = crypto.createPrivateKey(privateKeyPem);
    const signer = signers.newPrivateKeySigner(privateKey);

    // C. Gateway Sunucusuna Bağlanma
    const gateway = connect({
        client,
        identity,
        signer,
        evaluateOptions: () => ({ deadline: Date.now() + 5000 }), // 5 saniye zaman aşımı
        submitOptions: () => ({ deadline: Date.now() + 5000 }),
    });

    try {
        // D. Kanal ve Akıllı Sözleşmeye (Chaincode) Erişim
        const network = gateway.getNetwork(CHANNEL_NAME);
        const contract = network.getContract(CHAINCODE_NAME);

        console.log(`\n[OK] Kanala bağlandı: ${CHANNEL_NAME}`);
        console.log(`[OK] Akıllı sözleşme yüklendi: ${CHAINCODE_NAME}\n`);

        // ==========================================
        // ÖRNEK İŞLEMLER (Yolcu Bagaj Kayıt & Hasar Durumu)
        // ==========================================

        // Örnek 1: Yeni Bagaj Check-In Kaydı Ekleme (Submit Transaction - Defteri Günceller)
        console.log('1. Yeni Bagaj Kaydı Yazılıyor...');
        const bagId = 'TK-849302';
        const checkinData = JSON.stringify({
            owner: 'Ahmet Yilmaz',
            flightNo: 'TK1903',
            weight: 22.4,
            color: 'Gece Mavisi',
            hasPreflightDamage: false,
            timestamp: new Date().toISOString()
        });

        await contract.submitTransaction(
            'CreateBaggageRecord', // Akıllı sözleşmedeki fonksiyon adı
            bagId,
            checkinData
        );
        console.log(`[BLOKZİNCİR] Başarılı: ${bagId} referanslı bagaj kaydı Hyperledger defterine işlendi.`);

        // Örnek 2: Bagaj Sorgulama (Evaluate Transaction - Defteri sadece okur, kaynak tüketmez)
        console.log(`\n2. ${bagId} Bagaj Detayları Sorgulanıyor...`);
        const queryResultBytes = await contract.evaluateTransaction('QueryBaggageById', bagId);
        const queryResultString = Buffer.from(queryResultBytes).toString();
        const baggageObject = JSON.parse(queryResultString);
        console.log('[OK] Blokzincirden Okunan Veri:', baggageObject);

        // Örnek 3: Hasar Tespiti ve Tazminat Tetikleme (Akıllı Sözleşme Koşulu)
        console.log('\n3. Hasar Raporu ve Otomatik Tazminat Durumu İşleniyor...');
        const damageLocation = 'Sol Üst Köşe Ezik';
        
        // Akıllı sözleşme hasarı doğrular, yer hizmetlerinin imzasını alır ve işlemi kapatır
        await contract.submitTransaction(
            'ReportDamageAndCompensate', 
            bagId, 
            damageLocation, 
            '1500_MILES'
        );
        console.log('[OK] Hasar raporlandı ve akıllı sigorta sözleşmesiyle 1500 Mil tazminat emri blokzincirde kilitlendi.');

    } catch (error) {
        console.error('[HATA] Hyperledger Fabric işlemi başarısız:', error);
    } finally {
        // gRPC bağlantısını kapat
        gateway.close();
        client.close();
        console.log('\n=== Fabric Gateway Bağlantısı Kapatıldı ===');
    }
}

// Yürüt
if (require.main === module) {
    main().catch(console.error);
}
