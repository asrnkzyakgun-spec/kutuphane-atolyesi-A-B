// =========================================================
// Sabitler ve Uygulama Durumu
// =========================================================
const TOPLAM_KOLTUK = 50;

// Kroki koordinatları (%) — salon sırasına göre 50 koltuk
const sol = [
    // Üst sıra (1–12)
    13, 19.7, 26.4, 33.1, 39.8, 46.5, 53.2, 59.9, 66.6, 73.3, 80, 86.7,
    // Sol sıra (13–22)
    7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8,
    // Sağ sıra (23–32)
    92.2, 92.2, 92.2, 92.2, 92.2, 92.2, 92.2, 92.2, 92.2, 92.2,
    // Masa 1 (33–38)
    40, 50, 60, 40, 50, 60,
    // Masa 2 (39–44)
    40, 50, 60, 40, 50, 60,
    // Masa 3 (45–50)
    40, 50, 60, 40, 50, 60
];

const ust = [
    // Üst sıra (1–12)
    10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26,
    // Sol sıra (13–22)
    15.79, 23.95, 32.11, 40.26, 48.42, 56.58, 64.74, 72.89, 81.05, 89.21,
    // Sağ sıra (23–32)
    15.79, 23.95, 32.11, 40.26, 48.42, 56.58, 64.74, 72.89, 81.05, 89.21,
    // Masa 1 (33–38)
    19.74, 19.74, 19.74, 35.53, 35.53, 35.53,
    // Masa 2 (39–44)
    43.42, 43.42, 43.42, 59.21, 59.21, 59.21,
    // Masa 3 (45–50)
    67.11, 67.11, 67.11, 82.89, 82.89, 82.89
];

const rezervasyonlar = [];
let secilenKoltuk = 0;

// =========================================================
// Yardımcı Fonksiyonlar
// =========================================================
function eleman(id) {
    return document.getElementById(id);
}

function deger(id) {
    return eleman(id).value;
}

function yaz(id, metin) {
    eleman(id).textContent = metin;
}

function bugununTarihi() {
    const bugun = new Date();
    const yil = bugun.getFullYear();
    const ay = String(bugun.getMonth() + 1).padStart(2, '0');
    const gun = String(bugun.getDate()).padStart(2, '0');
    return `${yil}-${ay}-${gun}`;
}

function tarihKontrol(id) {
    const secilenTarih = deger(id);
    if (secilenTarih !== '' && secilenTarih < bugununTarihi()) {
        alert('Bugünden önce rezervasyon yapamazsınız.');
        eleman(id).value = '';
        return false;
    }
    return true;
}

function doluMu(yer, tarih) {
    if (!tarih) return false;
    return rezervasyonlar.some((kayit) => kayit.yer === yer && kayit.tarih === tarih);
}

function koltukAlaniBul(no) {
    if (no >= 45) return 'masa3';
    if (no >= 39) return 'masa2';
    if (no >= 33) return 'masa1';
    return 'bireysel';
}

function epostaGecerli(eposta) {
    // Tek '@', öncesinde/sonrasında karakter, alan adında en az bir '.' ve boşluk yok
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta);
}

// =========================================================
// Sayfa Başlangıcı ve Tema
// =========================================================
function hazirla() {
    const kitapSelect = eleman('kitapSec');
    if (kitapSelect) {
        eleman('kitapTarih').min = bugununTarihi();

        const parca = document.createDocumentFragment();
        const bosSecenek = document.createElement('option');
        bosSecenek.value = '';
        bosSecenek.textContent = 'Kitap seçin';
        parca.appendChild(bosSecenek);

        kitaplar.forEach((kitapAdi, index) => {
            const secenek = document.createElement('option');
            secenek.value = String(index);
            secenek.textContent = kitapAdi;
            parca.appendChild(secenek);
        });

        kitapSelect.replaceChildren(parca);
        eleman('arama').addEventListener('input', kitapAra);
        eleman('kitapTarih').addEventListener('change', kitapTarihiDegisti);
        kitapAra();
    }

    if (eleman('koltukTarih')) {
        eleman('koltukTarih').min = bugununTarihi();
        eleman('koltukTarih').addEventListener('change', koltukTarihiDegisti);
        koltuklariGoster();
    }
}

function temaDegistir() {
    const buton = eleman('temaButonu');
    const koyuMu = document.body.classList.toggle('koyu');
    const bilgi = koyuMu ? 'Açık temaya geç' : 'Karanlık temaya geç';

    buton.textContent = koyuMu ? '☀' : '🌙';
    buton.setAttribute('aria-pressed', String(koyuMu));
    buton.setAttribute('aria-label', bilgi);
    buton.setAttribute('title', bilgi);
}

// =========================================================
// Kitap Arama ve Seçim
// =========================================================
function kitapAra() {
    const aramaMetni = deger('arama').trim().toLocaleLowerCase('tr-TR');
    const tarih = deger('kitapTarih');
    const parca = document.createDocumentFragment();
    let bulunanSayisi = 0;

    kitaplar.forEach((kitapAdi, index) => {
        if (!kitapAdi.toLocaleLowerCase('tr-TR').includes(aramaMetni)) return;

        const satir = document.createElement('li');
        satir.textContent = `${kitapAdi} `;

        const buton = document.createElement('button');
        buton.type = 'button';
        buton.textContent = doluMu(index, tarih) ? 'Dolu' : 'Seç';
        buton.addEventListener('click', () => kitapListedenSec(index));

        satir.appendChild(buton);
        parca.appendChild(satir);
        bulunanSayisi++;
    });

    if (bulunanSayisi === 0) {
        const bosSatir = document.createElement('li');
        bosSatir.textContent = 'Kitap bulunamadı.';
        parca.appendChild(bosSatir);
    }

    eleman('aramaSonuc').replaceChildren(parca);
    yaz('kitapSayisi', `${bulunanSayisi} kitap bulundu.`);
}

function kitapTarihiDegisti() {
    tarihKontrol('kitapTarih');
    kitapAra();
}

function kitapListedenSec(no) {
    if (doluMu(no, deger('kitapTarih'))) {
        alert('Bu kitap seçtiğiniz tarihte ayrılmış.');
        return;
    }

    eleman('kitapSec').value = String(no);
    yaz('kitapMesaj', `Seçilen kitap: ${kitaplar[no]}`);
}

// =========================================================
// Koltuk ve Kroki Yönetimi
// =========================================================
function koltuklariGoster() {
    const tarih = deger('koltukTarih');
    const parcalar = {
        bireysel: document.createDocumentFragment(),
        masa1: document.createDocumentFragment(),
        masa2: document.createDocumentFragment(),
        masa3: document.createDocumentFragment()
    };
    const krokiParca = document.createDocumentFragment();
    let musaitSayisi = TOPLAM_KOLTUK;

    for (let i = 1; i <= TOPLAM_KOLTUK; i++) {
        const dolu = doluMu(i, tarih);
        const secili = !dolu && i === secilenKoltuk;

        let sinif = '';
        let durum = 'boş';
        if (dolu) {
            sinif = 'dolu';
            durum = 'dolu';
            musaitSayisi--;
        } else if (secili) {
            sinif = 'secili';
            durum = 'seçili';
        }

        const ariaEtiketi = `Koltuk ${i} ${durum}`;

        // Liste butonu
        const listeButon = document.createElement('button');
        listeButon.type = 'button';
        listeButon.className = sinif;
        listeButon.textContent = String(i);
        listeButon.setAttribute('aria-label', ariaEtiketi);
        listeButon.addEventListener('click', () => koltukSec(i));
        parcalar[koltukAlaniBul(i)].appendChild(listeButon);

        // Kroki butonu
        const krokiButon = document.createElement('button');
        krokiButon.type = 'button';
        krokiButon.className = sinif ? 'kroki-koltuk kirmizi-insan' : 'kroki-koltuk';
        krokiButon.style.left = `${sol[i - 1]}%`;
        krokiButon.style.top = `${ust[i - 1]}%`;
        krokiButon.setAttribute('aria-label', ariaEtiketi);
        krokiButon.addEventListener('click', () => koltukSec(i));

        if (sinif) {
            const simge = document.createElement('span');
            simge.className = 'insan';
            krokiButon.appendChild(simge);
        } else {
            krokiButon.textContent = String(i);
        }

        krokiParca.appendChild(krokiButon);
    }

    Object.entries(parcalar).forEach(([alanId, parca]) => {
        eleman(alanId).replaceChildren(parca);
    });
    eleman('krokiKoltuklar').replaceChildren(krokiParca);
    yaz('musaitKoltuk', String(musaitSayisi));
}

function koltukTarihiDegisti() {
    tarihKontrol('koltukTarih');
    secilenKoltuk = 0;
    eleman('koltukNo').value = '';
    yaz('koltukMesaj', '');
    koltuklariGoster();
}

function koltukSec(no) {
    const tarih = deger('koltukTarih');

    if (tarih === '') {
        alert('Önce bir tarih seçin.');
        return;
    }

    if (tarih < bugununTarihi()) {
        koltukTarihiDegisti();
        return;
    }

    if (doluMu(no, tarih)) {
        alert('Bu koltuk seçtiğiniz tarihte dolu.');
        return;
    }

    secilenKoltuk = no;
    eleman('koltukNo').value = String(no);
    yaz('koltukMesaj', `Koltuk ${no} seçildi.`);
    koltuklariGoster();
}

// =========================================================
// Rezervasyon Oluşturma, Listeleme ve İptal
// =========================================================
function kitapAyir() {
    const secilenDeger = deger('kitapSec');
    const kitapNo = secilenDeger === '' ? '' : Number(secilenDeger);
    rezervasyonYap('kitap', kitapNo);
}

function koltukAyir() {
    rezervasyonYap('koltuk', secilenKoltuk);
}

function rezervasyonYap(tur, yer) {
    const ad = deger(`${tur}Ad`).trim();
    const tarih = deger(`${tur}Tarih`);
    yaz(`${tur}Mesaj`, '');

    if (tarih !== '' && tarih < bugununTarihi()) {
        if (tur === 'kitap') {
            kitapTarihiDegisti();
        } else {
            koltukTarihiDegisti();
        }
        return;
    }

    const secimEksik = (tur === 'kitap' && yer === '') || (tur === 'koltuk' && yer === 0);
    if (ad === '' || tarih === '' || secimEksik) {
        alert('Ad soyad, tarih ve seçim alanlarını doldurun.');
        return;
    }

    if (doluMu(yer, tarih)) {
        alert('Seçtiğiniz yer bu tarihte dolu.');
        return;
    }

    rezervasyonlar.push({ ad, yer, tarih });
    kayitlariGoster();

    if (tur === 'kitap') {
        yaz('kitapMesaj', 'Kitap rezervasyonu başarılı.');
        kitapAra();
        return;
    }

    secilenKoltuk = 0;
    eleman('koltukNo').value = '';
    yaz('koltukMesaj', 'Koltuk rezervasyonu başarılı.');
    koltuklariGoster();
}

function kayitlariGoster() {
    const kitapSayfasiMi = Boolean(eleman('kitapSec'));
    const secenekParca = document.createDocumentFragment();

    const bosSecenek = document.createElement('option');
    bosSecenek.value = '';
    bosSecenek.textContent = 'Rezervasyon seçin';
    secenekParca.appendChild(bosSecenek);

    const satirlar = rezervasyonlar.map((kayit, index) => {
        const yerAdi = kitapSayfasiMi ? kitaplar[kayit.yer] : `Koltuk ${kayit.yer}`;

        const secenek = document.createElement('option');
        secenek.value = String(index);
        secenek.textContent = `Rezervasyon ${index + 1}`;
        secenekParca.appendChild(secenek);

        return `${index + 1}. ${kayit.ad} | ${yerAdi} | ${kayit.tarih}`;
    });

    yaz('kayitlar', satirlar.length > 0 ? satirlar.join('\n') : 'Henüz rezervasyon yok.');
    eleman('iptalNo').replaceChildren(secenekParca);
}

function iptalEt() {
    const seciliIndeks = deger('iptalNo');
    yaz('iptalMesaj', '');

    if (seciliIndeks === '') {
        alert('İptal edilecek rezervasyonu seçin.');
        return;
    }

    rezervasyonlar.splice(Number(seciliIndeks), 1);
    kayitlariGoster();

    if (eleman('koltukTarih')) {
        koltuklariGoster();
    } else {
        kitapAra();
    }

    yaz('iptalMesaj', 'Rezervasyon iptal edildi.');
}

// =========================================================
// Üyelik, Giriş ve İletişim Formları
// =========================================================
function kayitOl() {
    uyeKontrol('uye');
}

function girisYap() {
    uyeKontrol('giris');
}

function uyeKontrol(tur) {
    const ad = deger(`${tur}Ad`).trim();
    const eposta = deger(`${tur}Eposta`).trim();
    const sifre = deger(`${tur}Sifre`);
    yaz(`${tur}Mesaj`, '');

    if (ad === '') {
        alert('Lütfen ad soyad giriniz.');
        return;
    }
    if (eposta === '') {
        alert('Lütfen e-posta giriniz.');
        return;
    }
    if (!epostaGecerli(eposta)) {
        alert('Geçerli bir e-posta giriniz.');
        return;
    }
    if (sifre === '') {
        alert('Lütfen şifre giriniz.');
        return;
    }
    if (sifre.length < 8) {
        alert('Şifre en az 8 karakter olmalı.');
        return;
    }

    if (tur === 'uye') {
        const tekrar = deger('uyeTekrar');
        if (tekrar === '') {
            alert('Şifrenizi tekrar giriniz.');
            return;
        }
        if (sifre !== tekrar) {
            alert('Şifreler eşleşmiyor.');
            return;
        }
        yaz('uyeMesaj', 'Üyelik formunuz eksiksiz dolduruldu.');
        return;
    }

    yaz('girisMesaj', 'Giriş formunuz eksiksiz dolduruldu.');
}

function mesajGonder() {
    const ad = deger('iletisimAd').trim();
    const eposta = deger('iletisimEposta').trim();
    const konu = deger('iletisimKonu').trim();
    const mesaj = deger('iletisimMesaj').trim();
    yaz('iletisimSonuc', '');

    if (ad === '' || eposta === '' || konu === '' || mesaj === '') {
        alert('Boş alan bırakmayın.');
        return;
    }
    if (!epostaGecerli(eposta)) {
        alert('Geçerli bir e-posta girin.');
        return;
    }

    yaz(
        'iletisimSonuc',
        `Mesaj taslağınız hazır.\n\nAlıcı: iletisim@kutuphaneatolyesi.example\nGönderen: ${ad} (${eposta})\nKonu: ${konu}\n\n${mesaj}`
    );
}
