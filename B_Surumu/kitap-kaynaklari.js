// Google Books ve Open Library üzerinden doğrulanmış eser eşleşmeleri.
const bekleyenler=new Map();
let kuyruk=Promise.resolve(),sonSorgu=0;
const kaynakBekleme=new Map();
function sade(metin){
    return String(metin||"").toLocaleLowerCase("tr").normalize("NFKD").replace(/\p{M}/gu,"").replace(/ı/g,"i").replace(/[^a-z0-9]+/g," ").trim();
}
function eslesir(kitap,ad,yazarlar){
    return sade(kitap.ad)===sade(ad)&&Array.isArray(yazarlar)&&yazarlar.some(y=>sade(y)===sade(kitap.yazar));
}
function guvenliUrl(deger){
    try{const u=new URL(deger);if(!["https:","http:"].includes(u.protocol))return null;
    if(!["books.google.com","books.google.com.tr","books.googleusercontent.com","books.google.co.uk","books.google.de","covers.openlibrary.org","openlibrary.org"].includes(u.hostname))return null;
    u.protocol="https:";return u.href;}catch{return null;}
}
async function veriAl(url){
    const sunucu=new URL(url).hostname;
    if((kaynakBekleme.get(sunucu)||0)>Date.now())throw new Error("Kaynak geçici olarak kullanılamıyor");
    const bekle=Math.max(0,1100-(Date.now()-sonSorgu));if(bekle)await new Promise(r=>setTimeout(r,bekle));sonSorgu=Date.now();
    try{const cevap=await fetch(url,{signal:AbortSignal.timeout(8000),headers:{"Accept":"application/json","User-Agent":"KutuphaneAtolyesi/1.0 (educational local library project)"}});
    if(!cevap.ok)throw new Error("Kaynak geçici olarak kullanılamıyor");
    return await cevap.json();
    }catch(hata){kaynakBekleme.set(sunucu,Date.now()+60000);throw hata;}
}
function googleArama(kitap){return "https://books.google.com/books?q="+encodeURIComponent(kitap.ad+" "+kitap.yazar);}
async function internettenBul(kitap,hazir){
    const sonuc={kapak:null,kapakKaynak:null,kapakBaglanti:null,googleBaglanti:googleArama(kitap),googlePuan:null,googleSayi:null,isbn:null,sayfa:null,yayinevi:null,tarih:null,baski:null,googleDurum:"bulunamadi",kapakDurum:"bulunamadi"};
    let googleHata=false,olHata=false;
    try{
        const url=new URL("https://www.googleapis.com/books/v1/volumes");
        url.searchParams.set("q",'intitle:"'+kitap.ad+'" inauthor:"'+kitap.yazar+'"');url.searchParams.set("maxResults","10");url.searchParams.set("langRestrict","tr");
        if(process.env.GOOGLE_BOOKS_API_KEY)url.searchParams.set("key",process.env.GOOGLE_BOOKS_API_KEY);
        const veri=await veriAl(url);
        const eslesen=(veri.items||[]).filter(k=>eslesir(kitap,k.volumeInfo?.title,k.volumeInfo?.authors));
        eslesen.sort((a,b)=>Number(Boolean(b.volumeInfo.imageLinks))-Number(Boolean(a.volumeInfo.imageLinks)));
        const c=eslesen[0]?.volumeInfo;
        const puanli=eslesen.map(x=>x.volumeInfo).filter(x=>Number.isFinite(x.averageRating)).sort((a,b)=>(b.ratingsCount||0)-(a.ratingsCount||0))[0];
        if(c){
            sonuc.googleDurum="bulundu";
            sonuc.googleBaglanti=guvenliUrl(c.infoLink)||googleArama(kitap);
            sonuc.googlePuan=puanli&&puanli.averageRating>=1&&puanli.averageRating<=5?puanli.averageRating:null;
            sonuc.googleSayi=Number.isInteger(puanli?.ratingsCount)?puanli.ratingsCount:null;
            sonuc.isbn=c.industryIdentifiers?.find(x=>x.type==="ISBN_13")?.identifier||c.industryIdentifiers?.find(x=>x.type==="ISBN_10")?.identifier||null;
            sonuc.sayfa=Number.isInteger(c.pageCount)&&c.pageCount>0?c.pageCount:null;
            sonuc.yayinevi=c.publisher||null;sonuc.tarih=c.publishedDate||null;sonuc.baski=c.language||null;
            sonuc.kapak=guvenliUrl(c.imageLinks?.thumbnail||c.imageLinks?.smallThumbnail);
            if(sonuc.kapak){sonuc.kapakKaynak="Google Books";sonuc.kapakBaglanti=sonuc.googleBaglanti;}
        }
    }catch{googleHata=true;sonuc.googleDurum="erisim-yok";}
    if(!sonuc.kapak&&hazir?.kapak)Object.assign(sonuc,{kapak:hazir.kapak,kapakKaynak:hazir.kapakKaynak,kapakBaglanti:hazir.kapakBaglanti,kapakBaskiAdi:hazir.kapakBaskiAdi});
    if(!sonuc.kapak){
        try{
            const u=new URL("https://openlibrary.org/search.json");u.searchParams.set("title",kitap.ad);u.searchParams.set("author",kitap.yazar);u.searchParams.set("fields","key,title,author_name,cover_i");u.searchParams.set("limit","10");
            const veri=await veriAl(u);
            const c=(veri.docs||[]).find(x=>eslesir(kitap,x.title,x.author_name)&&Number.isInteger(x.cover_i)&&x.cover_i>0);
            if(c){sonuc.kapak="https://covers.openlibrary.org/b/id/"+c.cover_i+"-M.jpg?default=false";sonuc.kapakKaynak="Open Library";sonuc.kapakBaglanti=/^\/works\/OL\d+W$/.test(c.key)?"https://openlibrary.org"+c.key:"https://openlibrary.org";}
        }catch{olHata=true;}
    }
    sonuc.kapakDurum=sonuc.kapak?"bulundu":googleHata||olHata?"erisim-yok":"bulunamadi";
    return sonuc;
}
function kaynakSorgula(kitap,kayitOku,kayitYaz,hazir){
    const eski=kayitOku(kitap.kitap);
    if(eski&&eski.son> Date.now()){try{return Promise.resolve(JSON.parse(eski.veri));}catch{}}
    if(bekleyenler.has(kitap.kitap))return bekleyenler.get(kitap.kitap);
    // Yalnızca bir kitap sorgusu aynı anda çalışır. Hatalarda daha kısa süre önbelleklenir.
    const istek=kuyruk.then(async()=>{
        const yeni=await internettenBul(kitap,hazir);
        const sure=(yeni.googleDurum==="erisim-yok"||yeni.kapakDurum==="erisim-yok")?15*60000:7*86400000;
        kayitYaz(kitap.kitap,JSON.stringify(yeni),Date.now()+sure);
        return yeni;
    });
    kuyruk=istek.catch(()=>{});
    bekleyenler.set(kitap.kitap,istek);
    istek.then(()=>bekleyenler.delete(kitap.kitap),()=>bekleyenler.delete(kitap.kitap));
    return istek;
}
module.exports={kaynakSorgula,eslesir};
