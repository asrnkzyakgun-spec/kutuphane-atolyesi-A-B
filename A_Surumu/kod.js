let rezervasyonAdlari = [], rezervasyonYerleri = [], rezervasyonTarihleri = []; let secilenKoltuk = 0;
let sol = [13, 19.7, 26.4, 33.1, 39.8, 46.5, 53.2, 59.9, 66.6, 73.3, 80, 86.7,
    7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 7.8, 92.2, 92.2, 92.2, 92.2,
    92.2, 92.2, 92.2, 92.2, 92.2, 92.2, 40, 50, 60, 40, 50, 60, 40, 50, 60, 40, 50, 60, 40, 50, 60, 40, 50, 60];
let ust = [10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26, 10.26,
    15.79, 23.95, 32.11, 40.26, 48.42, 56.58, 64.74, 72.89, 81.05, 89.21,
    15.79, 23.95, 32.11, 40.26, 48.42, 56.58, 64.74, 72.89, 81.05, 89.21,
    19.74, 19.74, 19.74, 35.53, 35.53, 35.53, 43.42, 43.42, 43.42, 59.21, 59.21, 59.21, 67.11, 67.11, 67.11, 82.89, 82.89, 82.89];
function eleman(id) { return document.getElementById(id); }
function deger(id) { return eleman(id).value; }
function yaz(id, metin) { eleman(id).textContent = metin; }
function bugununTarihi() { let bugun = new Date(), ay = bugun.getMonth() + 1, gun = bugun.getDate();
    if (ay < 10) { ay = '0' + ay; } if (gun < 10) { gun = '0' + gun; }
    return bugun.getFullYear() + '-' + ay + '-' + gun; }
function tarihKontrol(id) { if (deger(id) != '' && deger(id) < bugununTarihi()) {
        alert('Bugünden önce rezervasyon yapamazsınız.'); eleman(id).value = ''; } }
function hazirla() { if (eleman('kitapSec')) {
        eleman('kitapTarih').min = bugununTarihi(); let liste = '<option value="">Kitap seçin</option>';
        for (let i = 0; i < kitaplar.length; i++) { liste += '<option value="' + i + '">' + kitaplar[i] + '</option>'; }
        eleman('kitapSec').innerHTML = liste; eleman('arama').addEventListener('input', kitapAra);
        eleman('kitapTarih').addEventListener('change', kitapTarihiDegisti); kitapAra(); }
    if (eleman('koltukTarih')) {
        eleman('koltukTarih').min = bugununTarihi(); eleman('koltukTarih').addEventListener('change', koltukTarihiDegisti); koltuklariGoster(); } }
function temaDegistir() { let buton = eleman('temaButonu'), simge = '☀', durum = 'true', bilgi = 'Açık temaya geç';
    if (document.body.className == 'koyu') {
        document.body.className = ''; simge = '🌙'; durum = 'false'; bilgi = 'Karanlık temaya geç';
    } else { document.body.className = 'koyu'; }
    buton.textContent = simge; buton.setAttribute('aria-pressed', durum); buton.setAttribute('aria-label', bilgi); buton.setAttribute('title', bilgi); }
function doluMu(yer, tarih) {
    for (let i = 0; i < rezervasyonYerleri.length; i++) { if (rezervasyonYerleri[i] == yer && rezervasyonTarihleri[i] == tarih) { return true; } }
    return false; }
function kitapAra() { let arama = deger('arama').toLowerCase(), tarih = deger('kitapTarih'), liste = '', sayi = 0;
    for (let i = 0; i < kitaplar.length; i++) { if (kitaplar[i].toLowerCase().indexOf(arama) != -1) {
            let durum = 'Seç'; if (doluMu(i, tarih)) { durum = 'Dolu'; }
            liste += '<li>' + kitaplar[i] + ' <button type="button" onclick="kitapListedenSec(' + i + ')">' + durum + '</button></li>'; sayi++; } }
    if (sayi == 0) { liste = '<li>Kitap bulunamadı.</li>'; }
    eleman('aramaSonuc').innerHTML = liste; yaz('kitapSayisi', sayi + ' kitap bulundu.'); }
function kitapTarihiDegisti() { tarihKontrol('kitapTarih'); kitapAra(); }
function kitapListedenSec(no) { if (doluMu(no, deger('kitapTarih'))) { alert('Bu kitap seçtiğiniz tarihte ayrılmış.');
    } else { eleman('kitapSec').value = no; yaz('kitapMesaj', 'Seçilen kitap: ' + kitaplar[no]); } }
function koltuklariGoster() { let tarih = deger('koltukTarih'), kroki = '', musait = 50; eleman('bireysel').innerHTML = ''; eleman('masa1').innerHTML = '';
    eleman('masa2').innerHTML = ''; eleman('masa3').innerHTML = '';
    for (let i = 1; i <= 50; i++) { let alan = 'bireysel', sinif = '', durum = 'boş', sekil = i, krokiSinifi = 'kroki-koltuk';
        if (i >= 45) { alan = 'masa3'; } else if (i >= 39) { alan = 'masa2'; }
        else if (i >= 33) { alan = 'masa1'; }
        if (doluMu(i, tarih)) { sinif = 'dolu'; durum = 'dolu'; musait--; } else if (i == secilenKoltuk) { sinif = 'secili'; durum = 'seçili'; }
        if (sinif != '') { krokiSinifi += ' kirmizi-insan'; sekil = '<span class="insan"></span>'; }
        let etiket = ' onclick="koltukSec(' + i + ')" aria-label="Koltuk ' + i + ' ' + durum + '">';
        eleman(alan).innerHTML += '<button type="button" class="' + sinif + '"' + etiket + i + '</button>';
        kroki += '<button type="button" class="' + krokiSinifi + '" style="left:' + sol[i-1] + '%;top:' + ust[i-1] + '%"' + etiket + sekil + '</button>'; }
    eleman('krokiKoltuklar').innerHTML = kroki; yaz('musaitKoltuk', musait); }
function koltukTarihiDegisti() { tarihKontrol('koltukTarih'); secilenKoltuk = 0; eleman('koltukNo').value = ''; yaz('koltukMesaj', ''); koltuklariGoster(); }
function koltukSec(no) { let tarih = deger('koltukTarih');
    if (tarih == '') { alert('Önce bir tarih seçin.'); } else if (tarih < bugununTarihi()) { koltukTarihiDegisti(); }
    else if (doluMu(no, tarih)) { alert('Bu koltuk seçtiğiniz tarihte dolu.'); }
    else { secilenKoltuk = no; eleman('koltukNo').value = no;
        yaz('koltukMesaj', 'Koltuk ' + no + ' seçildi.'); koltuklariGoster(); } }
function kitapAyir() { rezervasyonYap('kitap', deger('kitapSec')); }
function koltukAyir() { rezervasyonYap('koltuk', secilenKoltuk); }
function rezervasyonYap(tur, yer) { let ad = deger(tur + 'Ad').trim(), tarih = deger(tur + 'Tarih'); yaz(tur + 'Mesaj', '');
    if (tarih != '' && tarih < bugununTarihi()) { if (tur == 'kitap') { kitapTarihiDegisti(); } else { koltukTarihiDegisti(); }
    } else if (ad == '' || tarih == '' || (tur == 'kitap' && deger('kitapSec') == '') || (tur == 'koltuk' && yer == 0)) { alert('Ad soyad, tarih ve seçim alanlarını doldurun.'); }
    else if (doluMu(yer, tarih)) { alert('Seçtiğiniz yer bu tarihte dolu.'); }
    else {
        rezervasyonAdlari.push(ad); rezervasyonYerleri.push(yer); rezervasyonTarihleri.push(tarih); kayitlariGoster();
        if (tur == 'kitap') { yaz('kitapMesaj', 'Kitap rezervasyonu başarılı.'); kitapAra(); }
        else { secilenKoltuk = 0; eleman('koltukNo').value = '';
            yaz('koltukMesaj', 'Koltuk rezervasyonu başarılı.'); koltuklariGoster(); } } }
function kayitlariGoster() { let liste = '', secenekler = '<option value="">Rezervasyon seçin</option>';
    for (let i = 0; i < rezervasyonAdlari.length; i++) { let yer = 'Koltuk ' + rezervasyonYerleri[i];
        if (eleman('kitapSec')) { yer = kitaplar[rezervasyonYerleri[i]]; }
        liste += (i + 1) + '. ' + rezervasyonAdlari[i] + ' | ' + yer + ' | ' + rezervasyonTarihleri[i] + '\n';
        secenekler += '<option value="' + i + '">Rezervasyon ' + (i + 1) + '</option>'; }
    if (liste == '') { liste = 'Henüz rezervasyon yok.'; }
    yaz('kayitlar', liste); eleman('iptalNo').innerHTML = secenekler; }
function iptalEt() { let no = deger('iptalNo');
    if (no == '') { alert('İptal edilecek rezervasyonu seçin.'); }
    else {
        rezervasyonAdlari.splice(no, 1); rezervasyonYerleri.splice(no, 1); rezervasyonTarihleri.splice(no, 1);
        kayitlariGoster();
        if (eleman('koltukTarih')) { koltuklariGoster(); } else { kitapAra(); }
        yaz('iptalMesaj', 'Rezervasyon iptal edildi.'); } }
function epostaGecerli(eposta) { let isaret = eposta.indexOf('@'), nokta = eposta.lastIndexOf('.');
    if (isaret < 1 || nokta <= isaret + 1 || nokta == eposta.length - 1 || eposta.indexOf(' ') != -1 || isaret != eposta.lastIndexOf('@')) { return false; }
    return true; }
function kayitOl() { uyeKontrol('uye'); }
function girisYap() { uyeKontrol('giris'); }
function uyeKontrol(tur) { let ad = deger(tur + 'Ad').trim(), eposta = deger(tur + 'Eposta').trim(), sifre = deger(tur + 'Sifre'); yaz(tur + 'Mesaj', '');
    if (ad == '') { alert('Lütfen ad soyad giriniz.'); } else if (eposta == '') { alert('Lütfen e-posta giriniz.'); }
    else if (!epostaGecerli(eposta)) { alert('Geçerli bir e-posta giriniz.'); } else if (sifre == '') { alert('Lütfen şifre giriniz.'); }
    else if (sifre.length < 8) { alert('Şifre en az 8 karakter olmalı.'); }
    else if (tur == 'uye' && deger('uyeTekrar') == '') { alert('Şifrenizi tekrar giriniz.'); }
    else if (tur == 'uye' && sifre != deger('uyeTekrar')) { alert('Şifreler eşleşmiyor.'); }
    else if (tur == 'uye') { yaz('uyeMesaj', 'Üyelik formunuz eksiksiz dolduruldu.'); }
    else { yaz('girisMesaj', 'Giriş formunuz eksiksiz dolduruldu.'); } }
function mesajGonder() { let ad = deger('iletisimAd').trim(), eposta = deger('iletisimEposta').trim();
    let konu = deger('iletisimKonu').trim(), mesaj = deger('iletisimMesaj').trim(); yaz('iletisimSonuc', '');
    if (ad == '' || eposta == '' || konu == '' || mesaj == '') { alert('Boş alan bırakmayın.'); }
    else if (!epostaGecerli(eposta)) { alert('Geçerli bir e-posta girin.'); }
    else { yaz('iletisimSonuc', 'Mesaj taslağınız hazır.\n\nAlıcı: iletisim@kutuphaneatolyesi.example\nGönderen: ' + ad + ' (' + eposta + ')\nKonu: ' + konu + '\n\n' + mesaj); } }
