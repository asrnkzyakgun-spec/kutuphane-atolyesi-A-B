const yorumDosyasi = document.currentScript.dataset.kitap;
const yorumAlani = document.getElementById('hazir-yorumlar');
function yildiz(puan) { if(puan===null || puan===undefined) return 'Puan verilmedi'; return '★'.repeat(Math.round(puan)) + '☆'.repeat(5-Math.round(puan)) + ' '+puan.toLocaleString('tr-TR')+'/5'; }
fetch('../assets/yorum-'+yorumDosyasi+'.json').then(r=>r.json()).then(veri=>{
 yorumAlani.textContent='';
 function ekle(etiket,metin){const e=document.createElement(etiket);e.textContent=metin;yorumAlani.append(e);return e;}
 if(veri.puan!==null) ekle('strong',yildiz(veri.puan)).style.color='#b88716';
 if(!veri.yorumlar.length) ekle('p','Henüz doğrulanmış yazılı yorum bulunamadı.');
 veri.yorumlar.forEach(y=>{ekle('hr','');ekle('h3',y.okur);ekle('strong',yildiz(y.puan)).style.color='#b88716';ekle('p',y.ozet);});
 if(veri.kaynak){const a=ekle('a','1000Kitap kaynak sayfası');a.href=veri.kaynak;a.target='_blank';a.rel='noopener noreferrer';}
}).catch(()=>{yorumAlani.textContent='Yorum dosyası yüklenemedi. Siteyi sunucu üzerinden açın.';});
