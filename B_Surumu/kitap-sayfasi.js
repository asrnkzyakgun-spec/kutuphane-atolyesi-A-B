"use strict";
const bul=id=>document.getElementById(id);
const diller=["tr","en","de","fr","es","ar"],kod=document.body.dataset.kitap,ad=bul("eser-ad").textContent,yazar=bul("eser-yazar").textContent;
let dil=diller.includes(new URLSearchParams(location.search).get("dil"))?new URLSearchParams(location.search).get("dil"):"tr";
const sozluk=new Map(kitapDilVerisi.arayuz.map(x=>[x[0],x])),ozet=bul("eser-ozet").textContent;
let durum=null,kaynak=null,hazirKapak=null,islem=false;
function cevir(m,b={}){let s=sozluk.get(m)?.[diller.indexOf(dil)]||m;for(const [k,v] of Object.entries(b))s=s.replaceAll("{"+k+"}",v);return s;}
function oge(t,m){const e=document.createElement(t);if(m!==undefined)e.textContent=m;return e;}
function mesaj(k,m,t="basarili"){const e=bul(k);e.textContent=cevir(m);e.className="form-mesaj "+t;e.dataset.anahtar=m;}
function linkler(){
    document.querySelectorAll("[data-kitap-baglanti], [data-ana-baglanti]").forEach(a=>{const u=new URL(a.href);u.searchParams.set("dil",dil);a.href=u.href;});
    const u=new URL("../index.html",location.href);u.searchParams.set("dil",dil);
    if(durum?.uye)u.hash="rezervasyonlarim";else{u.searchParams.set("kitap",kod);u.hash="katalog";}
    bul("eser-hesap").href=u.href;bul("eser-hesap").textContent=durum?.uye?durum.uye.ad:cevir("Giriş yap");
}
function dilYenile(){
    bul("eser-dil").value=dil;document.documentElement.lang=dil;document.documentElement.dir=dil==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-ceviri]").forEach(e=>e.textContent=cevir(e.dataset.ceviri));
    document.querySelectorAll("[data-anahtar]").forEach(e=>e.textContent=cevir(e.dataset.anahtar));
    const k=kitapDilVerisi.ozet.find(x=>x[0]===kod);bul("eser-ozet").textContent=dil==="tr"?ozet:k?.[diller.indexOf(dil)]||ozet;
    linkler();durumYaz();kaynakYaz();
}
async function istek(yol,veri){const r=await fetch("/api/"+yol,veri===undefined?{cache:"no-store"}:{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(veri)});const s=await r.json();if(!r.ok)throw new Error(s.hata||"Sunucu bağlantısı kurulamadı.");return s;}
function durumYaz(formuDoldur=false){
    if(!durum)return;
    const uye=durum.uye,yorumlar=durum.yorumlar.filter(y=>y.kitap===kod),benim=yorumlar.find(y=>uye&&y.uye===uye.eposta);
    const puan=yorumlar.length?(yorumlar.reduce((t,y)=>t+y.puan,0)/yorumlar.length).toFixed(1):null;
    bul("eser-site-puan").textContent=puan?"★ "+puan+" / 5 · "+cevir("{sayi} yorum",{sayi:yorumlar.length}):cevir("Henüz puan yok");
    const aktif=durum.oduncler.filter(o=>o.kitap===kod),benimOdunc=aktif.some(x=>uye&&x.uye===uye.eposta);
    const mevcut=Math.max(0,Number(document.body.dataset.mevcut)-aktif.length);bul("eser-stok").textContent=mevcut+"/"+document.body.dataset.stok;
    bul("eser-odunc").disabled=!!uye&&(benimOdunc||mevcut===0);bul("eser-odunc").textContent=cevir(benimOdunc?"Ödünç alındı":mevcut===0?"Müsait nüsha yok":"Ödünç al");
    const favori=durum.favoriler.includes(kod);bul("eser-favori").disabled=false;bul("eser-favori").textContent=cevir(favori?"♥ Favorilerim":"♡ Favorilerim");
    bul("eser-durum").disabled=!uye;bul("eser-durum").value=durum.okumaDurumlari.find(x=>x.kitap===kod)?.durum||(durum.gecmis.some(x=>x.kitap===kod&&x.okundu)?"okundu":"okunmadi");
    bul("eser-yorum-form").hidden=!uye;bul("eser-yorum-giris").hidden=!!uye;bul("eser-yorum-sil").hidden=!benim;
    if(formuDoldur){bul("eser-yorum-form").reset();bul("eser-yorum").value=benim?.yorum||"";if(benim)bul("eser-yorum-form").querySelector('[value="'+benim.puan+'"]').checked=true;}
    const liste=bul("eser-yorum-listesi");liste.replaceChildren();
    if(!yorumlar.length)liste.append(oge("p",cevir("Henüz yorum yok.")));
    yorumlar.forEach(y=>{const e=oge("article");e.className="veri-satir";e.append(oge("strong",y.ad+" · "+"★".repeat(y.puan)),oge("p",y.yorum),oge("small",new Date(y.tarih).toLocaleDateString(dil)));liste.append(e);});
    linkler();
}
function kaynakYaz(){
    bul("eser-google-link").href=kaynak?.googleBaglanti||"https://books.google.com/books?q="+encodeURIComponent(ad+" "+yazar);
    bul("eser-google-puan").textContent=kaynak?.googlePuan?"★ "+kaynak.googlePuan+" / 5 · "+cevir("{sayi} değerlendirme",{sayi:kaynak.googleSayi??"—"}):cevir(kaynak?"Google Books puanı mevcut değil.":"Kaynaklar aranıyor…");
    bul("eser-kaynak-durum").textContent=cevir(!kaynak?"Kaynaklar aranıyor…":kaynak.googleDurum==="erisim-yok"?"İnternet kaynağı geçici olarak kullanılamıyor.":"Dış kaynak baskı bilgileri");
    const img=bul("eser-kapak"),link=bul("eser-kapak-kaynak"),kapak=kaynak?.kapak?kaynak:hazirKapak;
    if(kapak?.kapak){if(img.getAttribute("src")!==kapak.kapak){img.hidden=false;img.src=kapak.kapak;}link.href=kapak.kapakBaglanti;link.textContent=cevir("Kapak kaynağı")+": "+[kapak.kapakKaynak,kapak.kapakBaskiAdi].filter(Boolean).join(" · ");}
    else{img.hidden=true;link.removeAttribute("href");link.textContent=cevir(kaynak?"Kapak bulunamadı":"Kapak aranıyor…");}
    for(const [id,alan] of [["eser-isbn","isbn"],["eser-sayfa","sayfa"],["eser-yayin","yayinevi"],["eser-tarih","tarih"]])bul(id).textContent=kaynak?.[alan]||"—";
}
bul("eser-kapak").addEventListener("error",()=>{bul("eser-kapak").hidden=true;bul("eser-kapak-kaynak").textContent=cevir("Kapak bulunamadı");});
async function yenile(){if(islem)return;try{durum=await istek("durum");durumYaz(true);}catch{mesaj("eser-mesaj","Sunucu bağlantısı kurulamadı.","hata");}}
async function kaydet(yol,veri,alan="eser-mesaj"){
    if(islem)return false;if(!durum?.uye){location.href=bul("eser-hesap").href;return false;}
    islem=true;try{durum=await istek(yol,veri);durumYaz(true);mesaj(alan,"Kaydedildi.");return true;}
    catch(e){mesaj(alan,e.message,"hata");return false;}finally{islem=false;}
}
bul("eser-odunc").addEventListener("click",()=>kaydet("odunc",{kitap:kod}));
bul("eser-favori").addEventListener("click",()=>kaydet("favori",{kitap:kod,secili:!durum?.favoriler.includes(kod)}));
bul("eser-durum").addEventListener("change",function(){kaydet("okuma-durumu",{kitap:kod,durum:this.value},"eser-durum-mesaj");});
bul("eser-yorum-form").addEventListener("submit",function(e){e.preventDefault();const puan=Number(this.querySelector("input:checked")?.value||0);kaydet("yorum",{kitap:kod,puan,yorum:bul("eser-yorum").value});});
bul("eser-yorum-sil").addEventListener("click",()=>kaydet("yorum-sil",{kitap:kod}));
bul("eser-dil").addEventListener("change",function(){dil=this.value;dilYenile();const u=new URL(location.href);u.searchParams.set("dil",dil);history.replaceState(null,"",u);});
bul("eser-tema").addEventListener("click",function(){const koyu=document.body.classList.toggle("karanlik");this.textContent=koyu?"☀":"☾";this.setAttribute("aria-label",cevir(koyu?"Aydınlık temaya geç":"Karanlık temaya geç"));});
dilYenile();yenile();
istek("kitap-kaynak/"+kod).then(s=>{kaynak=s;kaynakYaz();}).catch(()=>{kaynak={googleDurum:"erisim-yok"};kaynakYaz();});

istek("kapak-listesi").then(s=>{hazirKapak=s[kod]||null;kaynakYaz();}).catch(()=>{});
