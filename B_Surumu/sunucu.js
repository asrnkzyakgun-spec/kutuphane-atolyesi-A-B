"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const kripto = require("node:crypto");
const { DatabaseSync } = require("node:sqlite");
const veriler = require("./katalog-verileri.json");
const { kaynakSorgula } = require("./kitap-kaynaklari.js");
const hazirKapaklar = require("./kapak-verileri.json");
const vt = new DatabaseSync(process.env.KUTUPHANE_DB || path.join(__dirname,"kutuphane.sqlite"));
vt.exec(`PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS uyeler(eposta TEXT PRIMARY KEY, ad TEXT NOT NULL, sifre TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS kitaplar(kitap TEXT PRIMARY KEY, ad TEXT, yazar TEXT, tur TEXT, raf TEXT, stok INTEGER, mevcut INTEGER);
CREATE TABLE IF NOT EXISTS koltuklar(koltuk TEXT PRIMARY KEY, kat TEXT, alan TEXT);
CREATE TABLE IF NOT EXISTS rezervasyonlar(numara INTEGER PRIMARY KEY AUTOINCREMENT, uye TEXT REFERENCES uyeler(eposta), koltuk TEXT REFERENCES koltuklar(koltuk), tarih TEXT, baslangic TEXT, bitis TEXT, durum TEXT DEFAULT 'aktif');
CREATE TABLE IF NOT EXISTS oduncler(numara INTEGER PRIMARY KEY AUTOINCREMENT, uye TEXT REFERENCES uyeler(eposta), kitap TEXT REFERENCES kitaplar(kitap), alis TEXT, iade TEXT, iadeEdildi TEXT, okundu INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS yorumlar(uye TEXT REFERENCES uyeler(eposta), kitap TEXT REFERENCES kitaplar(kitap), puan INTEGER CHECK(puan BETWEEN 1 AND 5), yorum TEXT, tarih TEXT, PRIMARY KEY(uye,kitap));
CREATE TABLE IF NOT EXISTS bildirimler(numara INTEGER PRIMARY KEY AUTOINCREMENT, uye TEXT REFERENCES uyeler(eposta), anahtar TEXT, bilgi TEXT, tarih TEXT, okundu INTEGER DEFAULT 0, silindi INTEGER DEFAULT 0, tekil TEXT, UNIQUE(uye,tekil));
CREATE TABLE IF NOT EXISTS oturumlar(kimlik TEXT PRIMARY KEY, uye TEXT REFERENCES uyeler(eposta), son INTEGER);
CREATE TABLE IF NOT EXISTS favoriler(uye TEXT REFERENCES uyeler(eposta), kitap TEXT REFERENCES kitaplar(kitap), PRIMARY KEY(uye,kitap));
CREATE TABLE IF NOT EXISTS okuma_sureleri(uye TEXT PRIMARY KEY REFERENCES uyeler(eposta), dakika INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS hedefler(uye TEXT PRIMARY KEY REFERENCES uyeler(eposta), hedef INTEGER);
CREATE TABLE IF NOT EXISTS okuma_durumlari(uye TEXT REFERENCES uyeler(eposta), kitap TEXT REFERENCES kitaplar(kitap), durum TEXT NOT NULL CHECK(durum IN ('liste','okuyor','okundu','okunmadi')), tarih TEXT, PRIMARY KEY(uye,kitap));
CREATE TABLE IF NOT EXISTS kitap_kaynaklari(kitap TEXT PRIMARY KEY REFERENCES kitaplar(kitap), veri TEXT NOT NULL, son INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS iletisim(numara INTEGER PRIMARY KEY AUTOINCREMENT, ad TEXT, eposta TEXT, konu TEXT, metin TEXT, tarih TEXT);
`);
const sorgu=(sql,...a)=>vt.prepare(sql).all(...a);
const tek=(sql,...a)=>vt.prepare(sql).get(...a);
const yaz=(sql,...a)=>vt.prepare(sql).run(...a);
for(const k of veriler.kitaplar) yaz("INSERT INTO kitaplar VALUES (?,?,?,?,?,?,?) ON CONFLICT(kitap) DO UPDATE SET stok=excluded.stok, mevcut=excluded.mevcut",k.kitap,k.ad,k.yazar,k.tur,k.raf,+k.stok,+k.mevcut);
for(const k of veriler.koltuklar) yaz("INSERT OR IGNORE INTO koltuklar VALUES (?,?,?)",k.koltuk,k.kat,k.alan);
function istanbul(t=Date.now()){
 const parca=new Intl.DateTimeFormat("en-CA",{timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(t);
 const d=Object.fromEntries(parca.map(x=>[x.type,x.value])); return {tarih:d.year+"-"+d.month+"-"+d.day,saat:d.hour+":"+d.minute};
}
const tarihSonra=(gun)=>istanbul(Date.now()+gun*86400000).tarih;
function bildirim(uye,anahtar,bilgi={},tekil=null){yaz("INSERT OR IGNORE INTO bildirimler(uye,anahtar,bilgi,tarih,tekil) VALUES (?,?,?,?,?)",uye,anahtar,JSON.stringify(bilgi),new Date().toISOString(),tekil);}
function zaman(t,s){return Date.parse(t+"T"+s+":00+03:00");}
function zamanKontrol(){
 const simdi=Date.now();
 for(const r of sorgu("SELECT * FROM rezervasyonlar WHERE durum='aktif'")){
  const bas=zaman(r.tarih,r.baslangic), bit=zaman(r.tarih,r.bitis);
  if(simdi>=bit){yaz("UPDATE rezervasyonlar SET durum='bitti' WHERE numara=?",r.numara);bildirim(r.uye,"{kod} koltuğundaki rezervasyon süren doldu.",{kod:r.koltuk},"bit"+r.numara);}
  else if(simdi>=bas)bildirim(r.uye,"Rezervasyon başladı: {kod}",{kod:r.koltuk},"bas"+r.numara);
  else if(bas-simdi<=15*60000)bildirim(r.uye,"Rezervasyon 15 dakika içinde başlayacak: {kod}",{kod:r.koltuk},"yak"+r.numara);
 }
 for(const o of sorgu("SELECT o.*,k.ad FROM oduncler o JOIN kitaplar k ON k.kitap=o.kitap WHERE o.iadeEdildi IS NULL AND o.iade<=?",tarihSonra(2))){
  bildirim(o.uye,"Kitap iade hatırlatması: {ad}",{ad:o.ad},"iade"+o.numara);
 }
}
function hata(m,d=400){throw Object.assign(new Error(m),{durum:d});}
function sifrele(s,tuz=kripto.randomBytes(16).toString("hex")){return tuz+":"+kripto.scryptSync(s,tuz,64).toString("hex");}
function dogrula(s,kayit){const a=Buffer.from(sifrele(s,kayit.split(":")[0]));const b=Buffer.from(kayit);return a.length===b.length&&kripto.timingSafeEqual(a,b);}
function oturum(req){const id=(req.headers.cookie||"").match(/(?:^|; *)ka_oturum=([a-f0-9]{64})(?:;|$)/)?.[1];return id?tek("SELECT uye,kimlik FROM oturumlar WHERE kimlik=? AND son>?",id,Date.now()):null;}
function numara(t,n){return t+"-"+String(n).padStart(4,"0");}
function durum(uye){
 zamanKontrol();
 const rezervasyonlar=sorgu("SELECT r.*,k.kat,k.alan FROM rezervasyonlar r JOIN koltuklar k ON k.koltuk=r.koltuk WHERE durum='aktif'").map(r=>({...r,numara:numara("KA",r.numara),uye:r.uye===uye?uye:null}));
 const oduncler=sorgu("SELECT o.*,k.ad,k.yazar,k.raf,k.tur FROM oduncler o JOIN kitaplar k ON k.kitap=o.kitap WHERE iadeEdildi IS NULL").map(o=>o.uye===uye?{...o,numara:numara("OD",o.numara)}:{kitap:o.kitap,uye:null});
 const yorumlar=sorgu("SELECT y.kitap,y.puan,y.yorum,y.tarih,u.ad,y.uye FROM yorumlar y JOIN uyeler u ON u.eposta=y.uye ORDER BY y.tarih DESC").map(y=>({...y,uye:y.uye===uye?uye:null}));
 return {uye:uye?tek("SELECT ad,eposta FROM uyeler WHERE eposta=?",uye):null,rezervasyonlar,oduncler,yorumlar,
 gecmis:uye?sorgu("SELECT o.*,k.ad,k.yazar,k.tur FROM oduncler o JOIN kitaplar k ON k.kitap=o.kitap WHERE o.uye=? ORDER BY o.numara DESC",uye):[],
 tamamlanan:uye?sorgu("SELECT tarih,baslangic,bitis FROM rezervasyonlar WHERE uye=? AND durum='bitti'",uye):[],
 bildirimler:uye?sorgu("SELECT * FROM bildirimler WHERE uye=? AND silindi=0 ORDER BY numara DESC",uye):[],
 favoriler:uye?sorgu("SELECT kitap FROM favoriler WHERE uye=?",uye).map(x=>x.kitap):[],
 okumaDurumlari:uye?sorgu("SELECT d.*,k.ad,k.yazar,k.tur FROM okuma_durumlari d JOIN kitaplar k ON k.kitap=d.kitap WHERE d.uye=? ORDER BY d.tarih DESC",uye):[],
 okumaDakika:uye?tek("SELECT dakika FROM okuma_sureleri WHERE uye=?",uye)?.dakika||0:0,
 hedef:uye?tek("SELECT hedef FROM hedefler WHERE uye=?",uye)?.hedef||12:12};
}
function ornekDolu(koltuk,tarih,bas,bit) {
 return false;
}
const denemeler=new Map();
async function govde(req){let s="";for await(const c of req){s+=c;if(s.length>50000)hata("İstek çok büyük.",413);}try{return JSON.parse(s||"{}");}catch{hata("Geçersiz istek.");}}
const metin=(x)=>typeof x==="string"?x.trim():"";
const epostaGecerli=(x)=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x)&&x.length<=254;
const saatGecerli=(x)=>typeof x==="string"&&/^(09|1[0-9]|20|21):(00|30)$/.test(x)&&x<="21:00";
function api(req,res,adres,b){
 const o=oturum(req);let uye=o?.uye||null;
 const eposta=metin(b.eposta).toLowerCase();
 if(adres==="/api/durum"&&req.method==="GET")return durum(uye);
 if(req.method!=="POST")hata("Geçersiz istek.",405);
 if(adres==="/api/kayit"){
  const ad=metin(b.ad);
  if(ad.length<3||ad.length>100||!epostaGecerli(eposta)||typeof b.sifre!=="string"||b.sifre.length<6||b.sifre.length>128)hata("Geçersiz üyelik bilgileri.");
  if(tek("SELECT eposta FROM uyeler WHERE eposta=?",eposta))hata("Bu e-posta zaten kayıtlı.");
  yaz("INSERT INTO uyeler VALUES (?,?,?)",eposta,ad,sifrele(b.sifre));return {tamam:true};
 }
 if(adres==="/api/giris"){
  const anahtar=req.socket.remoteAddress, d=denemeler.get(anahtar)||{sayi:0,son:0};
  if(d.son<Date.now()){d.sayi=0;d.son=Date.now()+60000;} if(++d.sayi>20)hata("Çok fazla deneme. Bir dakika bekle.",429);denemeler.set(anahtar,d);
  const k=tek("SELECT * FROM uyeler WHERE eposta=?",eposta);
  if(!k||typeof b.sifre!=="string"||b.sifre.length>128||!dogrula(b.sifre,k.sifre))hata("E-posta veya şifre yanlış.",401);
  if(o)yaz("DELETE FROM oturumlar WHERE kimlik=?",o.kimlik);
  const id=kripto.randomBytes(32).toString("hex");yaz("INSERT INTO oturumlar VALUES (?,?,?)",id,eposta,Date.now()+7*86400000);
  res.setHeader("Set-Cookie","ka_oturum="+id+"; Path=/; HttpOnly; SameSite=Strict; Max-Age=604800"+(disAdres&&req.headers.origin===disAdres?"; Secure":""));return durum(eposta);
 }
 if(adres==="/api/cikis"){if(o)yaz("DELETE FROM oturumlar WHERE kimlik=?",o.kimlik);res.setHeader("Set-Cookie","ka_oturum=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"+(disAdres&&req.headers.origin===disAdres?"; Secure":""));return durum(null);}
 if(adres==="/api/iletisim"){
  if(metin(b.ad).length<3||!epostaGecerli(eposta)||!metin(b.konu)||metin(b.metin).length<10||metin(b.metin).length>5000)hata("Geçersiz form.");
  yaz("INSERT INTO iletisim(ad,eposta,konu,metin,tarih) VALUES (?,?,?,?,?)",metin(b.ad),eposta,metin(b.konu),metin(b.metin),new Date().toISOString());return {tamam:true};
 }
 if(!uye)hata("Önce giriş yap.",401);
 if(adres==="/api/okuma-sure"){
 const dakika=Number(b.dakika); if(!Number.isInteger(dakika)||dakika<1||dakika>1440)hata("Geçersiz süre.");
 yaz("INSERT INTO okuma_sureleri VALUES (?,?) ON CONFLICT(uye) DO UPDATE SET dakika=dakika+excluded.dakika",uye,dakika);
 }else if(adres==="/api/rezervasyon"){
  const {koltuk,tarih,baslangic,bitis}=b;
  if(!tek("SELECT koltuk FROM koltuklar WHERE koltuk=?",metin(koltuk))||typeof tarih!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(tarih)||!saatGecerli(baslangic)||!saatGecerli(bitis)||baslangic>=bitis)hata("Geçersiz rezervasyon.");
  const gun=new Date(tarih+"T12:00:00Z");
  if(isNaN(gun)||gun.toISOString().slice(0,10)!==tarih||gun.getUTCDay()===0||zaman(tarih,baslangic)<Date.now())hata("Geçersiz rezervasyon.");
  if(ornekDolu(koltuk,tarih,baslangic,bitis))hata("Seçtiğin koltuk bu süre içinde dolu.");
  const dolu=tek("SELECT numara FROM rezervasyonlar WHERE durum='aktif' AND tarih=? AND baslangic<? AND bitis>? AND (koltuk=? OR uye=?)",tarih,bitis,baslangic,koltuk,uye);
  if(dolu)hata("Seçilen saatlerde çakışan rezervasyon var.",409);
  yaz("INSERT INTO rezervasyonlar(uye,koltuk,tarih,baslangic,bitis) VALUES (?,?,?,?,?)",uye,koltuk,tarih,baslangic,bitis);
  bildirim(uye,"{kod} koltuğu başarıyla ayırtıldı.",{kod:koltuk});
 }else if(adres==="/api/iptal"){
  if(!yaz("UPDATE rezervasyonlar SET durum='iptal' WHERE uye=? AND numara=? AND durum='aktif'",uye,+String(b.numara).replace("KA-","")).changes)hata("Rezervasyon bulunamadı.");
  bildirim(uye,"Rezervasyon başarıyla iptal edildi.");
 }else if(adres==="/api/odunc"){
  const k=tek("SELECT * FROM kitaplar WHERE kitap=?",metin(b.kitap));if(!k)hata("Kitap bulunamadı.");
  if(tek("SELECT numara FROM oduncler WHERE kitap=? AND uye=? AND iadeEdildi IS NULL",k.kitap,uye)||tek("SELECT COUNT(*) n FROM oduncler WHERE kitap=? AND iadeEdildi IS NULL",k.kitap).n>=k.mevcut)hata("Bu kitabı şu an ödünç alamazsın.");
  yaz("INSERT INTO oduncler(uye,kitap,alis,iade) VALUES (?,?,?,?)",uye,k.kitap,tarihSonra(0),tarihSonra(14));bildirim(uye,"{ad} ödünç alındı. Hesabım bölümünü inceleyebilirsin.",{ad:k.ad});
 }else if(adres==="/api/iade"){
  const n=+String(b.numara).replace("OD-","");const k=tek("SELECT o.numara,k.ad FROM oduncler o JOIN kitaplar k ON k.kitap=o.kitap WHERE o.numara=? AND o.uye=? AND o.iadeEdildi IS NULL",n,uye);if(!k)hata("Kitap bulunamadı.");
  yaz("UPDATE oduncler SET iadeEdildi=? WHERE numara=?",tarihSonra(0),n);bildirim(uye,"{ad} iade edildi. Stok bilgisi güncellendi.",{ad:k.ad});
 }else if(adres==="/api/yorum"){
  const k=metin(b.kitap), yorum=metin(b.yorum), puan=Number(b.puan);
  if(!tek("SELECT kitap FROM kitaplar WHERE kitap=?",k)||!Number.isInteger(puan)||puan<1||puan>5||yorum.length<3||yorum.length>500)hata("1–5 yıldız ve 3–500 karakterlik yorum gir.");
  yaz("INSERT INTO yorumlar VALUES (?,?,?,?,?) ON CONFLICT(uye,kitap) DO UPDATE SET puan=excluded.puan,yorum=excluded.yorum,tarih=excluded.tarih",uye,k,puan,yorum,new Date().toISOString());
 }else if(adres==="/api/yorum-sil"){yaz("DELETE FROM yorumlar WHERE uye=? AND kitap=?",uye,metin(b.kitap));}
 else if(adres==="/api/okuma-durumu"){
  const k=metin(b.kitap),d=metin(b.durum);
  if(!["liste","okuyor","okundu","okunmadi"].includes(d)||!tek("SELECT kitap FROM kitaplar WHERE kitap=?",k))hata("Geçersiz okuma durumu.");
  const eski=tek("SELECT durum,tarih FROM okuma_durumlari WHERE uye=? AND kitap=?",uye,k);
  if(!eski||eski.durum!==d)yaz("INSERT INTO okuma_durumlari VALUES (?,?,?,?) ON CONFLICT(uye,kitap) DO UPDATE SET durum=excluded.durum,tarih=excluded.tarih",uye,k,d,tarihSonra(0));
 } else if(adres==="/api/okundu"){
  const o=tek("SELECT kitap FROM oduncler WHERE uye=? AND numara=? AND iadeEdildi IS NOT NULL",uye,+b.numara);
  if(!o)hata("Kitap bulunamadı.");
  yaz("UPDATE oduncler SET okundu=? WHERE uye=? AND numara=? AND iadeEdildi IS NOT NULL",b.okundu?1:0,uye,+b.numara);
  yaz("INSERT INTO okuma_durumlari VALUES (?,?,?,?) ON CONFLICT(uye,kitap) DO UPDATE SET durum=excluded.durum,tarih=excluded.tarih",uye,o.kitap,b.okundu?"okundu":"okunmadi",tarihSonra(0));
 }
 else if(adres==="/api/hedef"){const h=+b.hedef;if(!Number.isInteger(h)||h<1||h>365)hata("1–365 arasında hedef gir.");yaz("INSERT INTO hedefler VALUES (?,?) ON CONFLICT(uye) DO UPDATE SET hedef=excluded.hedef",uye,h);}
 else if(adres==="/api/bildirim"){if(b.islem==="tum")yaz("UPDATE bildirimler SET okundu=1 WHERE uye=?",uye);else if(b.islem==="sil")yaz("UPDATE bildirimler SET silindi=1 WHERE uye=? AND numara=?",uye,+b.numara);else yaz("UPDATE bildirimler SET okundu=1 WHERE uye=? AND numara=?",uye,+b.numara);}
 else if(adres==="/api/favori"){if(b.secili)yaz("INSERT OR IGNORE INTO favoriler VALUES (?,?)",uye,metin(b.kitap));else yaz("DELETE FROM favoriler WHERE uye=? AND kitap=?",uye,metin(b.kitap));}
 else hata("Sayfa bulunamadı.",404);
 return durum(uye);
}
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".jpg":"image/jpeg",".svg":"image/svg+xml"};
const sunucu=http.createServer(async(req,res)=>{
 try{
  const adres=new URL(req.url,"http://localhost").pathname;
  res.setHeader("X-Content-Type-Options","nosniff");
  if(adres.startsWith("/api/")){
   if(req.method==="GET"&&adres==="/api/kapak-listesi"){res.setHeader("Content-Type","application/json; charset=utf-8");return res.end(JSON.stringify(hazirKapaklar));}
   if(req.method==="GET"&&/^\/api\/kitap-kaynak\/\d{3}$/.test(adres)){
    const k=tek("SELECT * FROM kitaplar WHERE kitap=?",adres.split("/").pop());
    if(!k)hata("Kitap bulunamadı.",404);
    const sonuc=await kaynakSorgula(k,kod=>tek("SELECT veri,son FROM kitap_kaynaklari WHERE kitap=?",kod),(kod,veri,son)=>yaz("INSERT INTO kitap_kaynaklari VALUES (?,?,?) ON CONFLICT(kitap) DO UPDATE SET veri=excluded.veri,son=excluded.son",kod,veri,son),hazirKapaklar[k.kitap]);
    res.setHeader("Content-Type","application/json; charset=utf-8");return res.end(JSON.stringify(sonuc));
   }
   res.setHeader("Content-Type","application/json; charset=utf-8");res.setHeader("Cache-Control","no-store");
   if(req.headers.origin&&!["http://localhost:"+port,"http://127.0.0.1:"+port,disAdres].includes(req.headers.origin))hata("Geçersiz kaynak.",403);
   if(req.method==="POST"&&!String(req.headers["content-type"]).startsWith("application/json"))hata("Geçersiz içerik.",415);
   return res.end(JSON.stringify(api(req,res,adres,req.method==="POST"?await govde(req):{})));
  }
  const dosya=adres==="/"?"index.html":adres.slice(1);
  if(!/^(index\.html|tasarim\.css|islemler\.js|kitap-sayfasi\.js|kitap-dil\.js|kitaplar\/kitap-\d{3}\.html|resimler\/[a-z-]+\.jpg|assets\/logo\.svg)$/.test(dosya))hata("Sayfa bulunamadı.",404);
  res.setHeader("Content-Type",mime[path.extname(dosya)]);res.end(fs.readFileSync(path.join(__dirname,dosya)));
 }catch(e){res.statusCode=e.durum||500;res.setHeader("Content-Type","application/json; charset=utf-8");res.end(JSON.stringify({hata:e.durum?e.message:"Sunucu hatası."}));if(!e.durum)console.error(e);}
});
const port=Number(process.env.PORT||3000);
const disAdres = (process.env.KUTUPHANE_ORIGIN || "").trim().replace(/\/$/, "");
if(disAdres && !/^https:\/\/[a-z0-9-]+\.trycloudflare\.com$/.test(disAdres)) {
 console.error("Cloudflare adresi gecersiz. https://...trycloudflare.com seklinde girin.");
 process.exit(1);
}
sunucu.listen(port,"127.0.0.1",()=>console.log("Kütüphane Atölyesi: http://localhost:"+port));
setInterval(zamanKontrol,15000).unref();
