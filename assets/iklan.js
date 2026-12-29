/* Pelacakan iklan Bali Fast Laundry. Diam sampai pengunjung datang dari alamat ber-?src= (c1..c5).
   Yang perlu diisi nanti, setelah akun Google Ads jadi: */
var BFL_ADS_ID = '';      // contoh: 'AW-1234567890'
var BFL_ADS_LABEL = '';   // label konversi "klik WhatsApp"
(function(){
  var E={c1:'\u{1F334}',c2:'\u{1F30A}',c3:'\u{1F33A}',c4:'\u{1F41A}',c5:'\u{1F31E}'},K='bfl_src',D=30*864e5,src='';
  try{
    var q=(new URLSearchParams(location.search).get('src')||'').toLowerCase();
    if(Object.prototype.hasOwnProperty.call(E,q)){src=q;localStorage.setItem(K,JSON.stringify([q,Date.now()]))}
    else{var s=JSON.parse(localStorage.getItem(K)||'null');if(s&&Date.now()-s[1]<D&&Object.prototype.hasOwnProperty.call(E,s[0]))src=s[0]}
  }catch(e){}
  window.bflTag=function(){return src?' '+E[src]:''};
  window.bflConv=function(){if(BFL_ADS_ID&&BFL_ADS_LABEL&&window.gtag)gtag('event','conversion',{send_to:BFL_ADS_ID+'/'+BFL_ADS_LABEL})};
  if(BFL_ADS_ID){
    var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(BFL_ADS_ID);document.head.appendChild(g);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',BFL_ADS_ID);
  }
  document.addEventListener('click',function(ev){var a=ev.target.closest&&ev.target.closest('a[href*="wa.me/"],a[href*="t.me/"]');if(a&&!a.classList.contains('om-pl'))window.bflConv()},true);
})();
