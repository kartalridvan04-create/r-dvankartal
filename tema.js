/* Görünüm seçenekleri. Hem site (index.html) hem yönetim paneli (admin.html) bu dosyayı kullanır.
   Seçim data/site.json içinde "theme" altında saklanır: {font, ground, accent, mode} */
(function(){
var SANS=',system-ui,sans-serif',SERIF=',Georgia,serif',MONO=',ui-monospace,Menlo,monospace';
var FONTS=[
  {id:'modern',ad:'Modern',not:'Şu anki görünüm',d:"'Familjen Grotesk'"+SANS,b:"'Hanken Grotesk'"+SANS,m:"'IBM Plex Mono'"+MONO,g:'Familjen+Grotesk:wght@400;500;600;700&family=Hanken+Grotesk:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500'},
  {id:'klasik',ad:'Klasik',not:'Tırnaklı, dergi havası',d:"'Playfair Display'"+SERIF,b:"'Source Sans 3'"+SANS,m:"'IBM Plex Mono'"+MONO,ls:'-.02em',g:'Playfair+Display:wght@500;600;700&family=Source+Sans+3:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500'},
  {id:'zarif',ad:'Zarif',not:'İnce ve hafif',d:"'Cormorant Garamond'"+SERIF,b:"'Jost'"+SANS,m:"'Jost'"+SANS,ls:'-.015em',g:'Cormorant+Garamond:wght@500;600;700&family=Jost:wght@400;500;600'},
  {id:'teknik',ad:'Teknik',not:'Çizim paftası gibi',d:"'Space Grotesk'"+SANS,b:"'IBM Plex Sans'"+SANS,m:"'Space Mono'"+MONO,g:'Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=Space+Mono:wght@400;700'},
  {id:'geometrik',ad:'Geometrik',not:'Yuvarlak ve sade',d:"'Outfit'"+SANS,b:"'Outfit'"+SANS,m:"'JetBrains Mono'"+MONO,ls:'-.03em',g:'Outfit:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500'},
  {id:'cesur',ad:'Cesur',not:'Geniş ve güçlü',d:"'Syne'"+SANS,b:"'Inter'"+SANS,m:"'IBM Plex Mono'"+MONO,ls:'-.03em',g:'Syne:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500'},
  {id:'sinir',ad:'Sınır',not:'Logodaki yazı tipi',d:"'Montserrat'"+SANS,b:"'Montserrat'"+SANS,m:"'Montserrat'"+SANS,ls:'-.01em',g:'Montserrat:wght@300;400;500;600'}
];
/* [zemin, koyu zemin, kart, yazı, soluk yazı] */
var GROUNDS=[
  {id:'tas',ad:'Taş grisi',l:['#ECEDEB','#E0E2DF','#F6F7F5','#0F1317','#5A6368'],k:['#0D1013','#171B1F','#14181C','#E8EBE9','#98A0A5']},
  {id:'beyaz',ad:'Beyaz',l:['#FFFFFF','#F0F0EE','#FAFAF9','#111111','#5F5F5F'],k:['#0A0A0A','#191919','#141414','#F2F2F2','#9C9C9C']},
  {id:'krem',ad:'Krem',l:['#F4EFE6','#E8E0D2','#FBF8F2','#1D1812','#675D50'],k:['#14110D','#211C16','#1B1712','#EFE8DC','#A79C8C']},
  {id:'beton',ad:'Soğuk beton',l:['#E4E9EC','#D5DCE1','#F1F4F6','#101820','#52606B'],k:['#0C1116','#18212A','#131A21','#E4EBF0','#94A3AF']},
  {id:'sinir',ad:'Sınır (logo zemini)',l:['#DCD7D4','#D0CBC7','#E6E2DF','#1B1816','#554D48'],k:['#141211','#1F1C1A','#1A1716','#ECE7E3','#A39B95']}
];
/* [açık zeminde, koyu zeminde] */
var ACCENTS=[
  {id:'mavi',ad:'Mavi',c:['#2B44FF','#8A9BFF']},
  {id:'kiremit',ad:'Kiremit',c:['#A83C1E','#FF9A7A']},
  {id:'orman',ad:'Orman yeşili',c:['#1F6B45','#7ED3A4']},
  {id:'bordo',ad:'Bordo',c:['#8A1F3D','#F59AB4']},
  {id:'hardal',ad:'Hardal',c:['#7A5600','#E8C25A']},
  {id:'siyah',ad:'Siyah beyaz',c:null}
];
var MODES=[{id:'auto',ad:'Otomatik',not:'Ziyaretçinin cihazına uyar'},{id:'acik',ad:'Hep açık'},{id:'koyu',ad:'Hep koyu'}];
var DEF={font:'modern',ground:'tas',accent:'mavi',mode:'auto'};
var locked=false;
function find(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i];return list[0]}
function norm(t){t=t||{};return {font:find(FONTS,t.font).id,ground:find(GROUNDS,t.ground).id,accent:find(ACCENTS,t.accent).id,mode:find(MODES,t.mode).id}}
function rgba(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function vars(t,dark){
  var g=find(GROUNDS,t.ground),c=dark?g.k:g.l,a=find(ACCENTS,t.accent).c,ac=a?a[dark?1:0]:c[3];
  return '--bg:'+c[0]+';--bg2:'+c[1]+';--card:'+c[2]+';--ink:'+c[3]+';--mute:'+c[4]
    +';--line:'+rgba(c[3],dark?.15:.14)+';--art-fill:'+rgba(c[3],dark?.07:.06)
    +';--accent:'+ac+';--on-accent:'+(dark?c[0]:'#FFFFFF')+';--danger:'+(dark?'#FF8A78':'#B3321F')+';--logo-inv:'+(dark?'invert(1)':'none')+';color-scheme:'+(dark?'dark':'light')+';';
}
function css(t){
  t=norm(t);
  var f=find(FONTS,t.font),R='html:root:root',s=R+'{--f-display:'+f.d+';--f-body:'+f.b+';--f-mono:'+f.m+';'+vars(t,t.mode==='koyu')+'}';
  if(t.mode==='auto')s+='@media (prefers-color-scheme:dark){'+R+'{'+vars(t,true)+'}}';
  if(f.ls)s+='html .hero h1,html .detail h1,html .about h1,html .contact h1,html .next b{letter-spacing:'+f.ls+'}';
  return s;
}
function fontUrl(id){return 'https://fonts.googleapis.com/css2?family='+find(FONTS,id).g+'&display=swap'}
function loadFont(id){
  if(document.getElementById('tema-font-'+id))return;
  var l=document.createElement('link');l.rel='stylesheet';l.id='tema-font-'+id;l.href=fontUrl(id);document.head.appendChild(l);
}
function put(t){
  t=norm(t);
  if(t.font!=='modern')loadFont(t.font);
  var el=document.getElementById('tema-css');
  if(!el){el=document.createElement('style');el.id='tema-css';}
  el.textContent=css(t);document.head.appendChild(el);
}
window.TEMA={
  FONTS:FONTS,GROUNDS:GROUNDS,ACCENTS:ACCENTS,MODES:MODES,DEF:DEF,norm:norm,loadFont:loadFont,
  /* site.json okununca çağrılır; sonraki açılış için hatırlanır */
  apply:function(t){if(locked)return;try{localStorage.setItem('tema',JSON.stringify(norm(t)))}catch(e){}put(t)},
  /* önceki ziyaretten hatırlanan görünüm: renk sıçramasını önler */
  restore:function(){try{var t=JSON.parse(localStorage.getItem('tema'));if(t)put(t)}catch(e){}},
  /* yönetim panelindeki canlı önizleme */
  preview:function(t){locked=true;put(t)}
};
})();
