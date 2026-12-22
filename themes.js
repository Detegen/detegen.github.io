// Theme picker and collage pieces. Pictures live in art/ and are named <theme>-hero, <theme>-strip and <theme>-1 to -7.
{
const root=document.documentElement,NS='site-look';
// name, page, text, soft text, band, accent, slot, scheme, heading font, paper, texture
const LOOKS={
 mono:['Mono','#ffffff','#000000','','#8a8a8a','','','','','light-dark(#111,#f4f4f4)','paper'],
 midnight:['Midnight','#17111f','#f3ead9','#b9adc2','#2b1d3d','#7fd6b5','#261c33','dark','Limelight','#f4ecd8','pages'],
 ashen:['Ashen','#f1ece2','#1c1b19','#3f3830','#bb9a78','#1c1b19','#dcd2c0','light','Almendra:wght@700','#fbf5e8','maps'],
 captain:['Captain','#0b2036','#eef3f6','#a9bccb','#0d2f5c','#9cc3e6','#17395a','dark','Alfa Slab One','#f0ead8','maps'],
 seraph:['Seraph','#14110d','#f6efdf','#cbc1ab','#211d18','#e9b94a','#2a251d','dark','Grenze Gotisch:wght@700','#f7f0e0','lace'],
 crystal:['Crystal','#f3fffb','#06352f','#2d5c54','#a8ecd8','#006b5c','#d3f7ec','light','Comfortaa:wght@700','#ffffff','paper']};
// Add a name here and it shows in the footer under that theme, for example midnight:'Drawings by ...'
const CREDITS={midnight:'Includes art by Dostine.',crystal:''};
// section, piece number, place, width in px, tilt, large screens only
const BITS=[
 ['.hero',6,'left:-22px;bottom:-104px',170,-8,1],['.hero',4,'left:27%;bottom:-98px',150,9,1],
 ['#games',2,'left:max(240px,24%);top:14px',170,-6],['#games',3,'right:17%;top:-6px',240,5,1],['#games',1,'right:3%;top:-34px',190,10],
 ['#games',4,'left:-58px;top:44%',170,-14,1],['#games',7,'right:-52px;top:52%',180,12,1],
 ['#clips',7,'left:max(210px,22%);top:-64px',170,8,1],['#clips',1,'left:47%;top:-58px',170,-12,1],['#clips',2,'right:-46px;bottom:4%',190,-10,1],['#clips',6,'left:-64px;bottom:-30px',220,9,1],
 ['footer',3,'right:24%;top:12%',330,-7],['footer',5,'right:4%;top:6%',250,9],['footer',2,'right:30%;bottom:9%',250,6],['footer',7,'right:13%;bottom:5%',260,-6],['footer',1,'right:-18px;bottom:16%',210,14]];
const css=document.createElement('style');
css.textContent=Object.entries(LOOKS).map(([k,[,bg,ink,soft,sky,blue,slot,sc,font,pp,tex]])=>`:root[data-look=${k}]{--pp:${pp};--pt:${k==='mono'?'light-dark(#fff,#111)':'#141414'};--ts:${tex==='paper'?'700px':tex==='lace'?'520px':'cover'};--tex:url(art/tex-${tex}.webp?v=6)${font?`;color-scheme:${sc};--bg:${bg};--ink:${ink};--soft:${soft};--sky:${sky};--blue:${blue};--slot:${slot}`:''}}`+(font?`:root[data-look=${k}] :is(h1,h2){font-family:'${font.split(':')[0]}',Outfit,serif;font-weight:${font.includes('700')?700:400};letter-spacing:0;line-height:1.15}`:'')).join('')+`
html{overflow-x:clip}body::before,.hero::before,footer::before{content:'';position:fixed;inset:0;z-index:-1;background:var(--tex) center/var(--ts);opacity:.09;pointer-events:none}.hero::before,footer::before{position:absolute;z-index:0;opacity:.13}
.band{position:relative}
:root[data-look=seraph] #games::before{content:'';position:absolute;z-index:0;inset:-20px 0 auto;height:150px;background:var(--hang) center top/1200px 150px repeat-x;pointer-events:none;filter:drop-shadow(0 4px 4px #0005)}:root[data-look=seraph]{--hang:url(art/seraph-hang.webp?v=6)}:root[data-look=seraph] #games{padding-top:clamp(140px,13vw,168px)}
.band>.in{position:relative;z-index:1}.hero{overflow:visible;z-index:3}
.hero>.bit{max-width:none;max-height:none;height:150px}.hero svg{display:none!important}.top{grid-template-columns:minmax(0,1fr) minmax(0,1.45fr)}.hero h1{font-size:clamp(42px,6vw,76px)}
#art{display:block;height:auto;--s:calc(100% + 3vw);width:calc(var(--s)*1.28788);max-width:none;aspect-ratio:1700/1298;margin:calc(-14px - var(--s)*.125) calc(-3vw - var(--s)*.14394) calc(-58px - var(--s)*.125) calc(var(--s)*-.14394);pointer-events:none}.top>div{position:relative;z-index:1}nav,#looks{position:relative;z-index:5}
.bit{position:absolute;z-index:0;width:auto;height:auto;max-width:var(--w);max-height:calc(var(--w)*1.1);pointer-events:none;rotate:var(--r);transform-origin:50% 10%;animation:sway 7s ease-in-out infinite alternate}
@keyframes sway{from{transform:rotate(-1.6deg) translateY(-3px)}to{transform:rotate(1.6deg) translateY(4px)}}
.strip{position:relative;z-index:2;height:112px;overflow:hidden;rotate:-1.1deg;margin:-8px -20px;border-block:7px solid var(--pp);box-shadow:0 6px 18px #0005}.strip.b{rotate:.9deg;margin-block:0 -22px}
.strip div{height:100%;width:3200px;background:var(--strip) 0 0/auto 100% repeat-x;animation:roll 70s linear infinite}.strip.b div{animation-direction:reverse}
@keyframes roll{to{transform:translateX(calc(-1*var(--sw)))}}
main h2,footer h2{display:inline-block;background:var(--pp);color:var(--pt);padding:10px 24px 12px 20px;rotate:-1.6deg;clip-path:polygon(0 9%,4% 3%,13% 7%,27% 0,41% 6%,58% 1%,73% 7%,88% 2%,100% 8%,98% 38%,100% 66%,97% 95%,84% 91%,69% 99%,52% 93%,35% 100%,19% 94%,6% 99%,1% 72%,2% 40%)}
.shot,.clip{border:9px solid var(--pp);border-radius:3px;box-shadow:0 8px 22px #0004}.clip{margin:14px 0 18px}
#g article{position:relative;transition:rotate .25s}#g article:nth-child(odd){rotate:-.9deg}#g article:nth-child(even){rotate:.8deg}#g article:hover{rotate:0deg}
#g article::before{content:'';position:absolute;z-index:1;top:-19px;left:calc(50% - 62px);width:124px;height:34px;background:url(art/tape.webp?v=6) center/100% 100%;rotate:-3deg;filter:drop-shadow(0 1px 1px #0006)}#g article:nth-child(even)::before{rotate:4deg;left:20%}
#games{padding-top:clamp(76px,9vw,112px)}footer.band{padding-top:clamp(70px,8vw,110px);overflow:hidden;min-height:480px}footer .in p,footer .in ol{position:relative}#credit{font-size:15px;margin:18px 0 0}
#lookb{margin-left:auto;background:var(--pp);color:var(--pt);border-color:var(--pp)}#looks{display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;padding:14px;margin-bottom:16px;background:var(--bg);border-radius:6px;position:relative;z-index:2}
#looks button{display:flex;align-items:center;gap:10px;padding:0 12px;border-radius:6px;min-height:58px;text-align:left}#looks button[aria-pressed=true]{outline:3px solid var(--ink);outline-offset:-1px}
#looks i{flex:none;width:40px;height:40px;border:3px solid var(--pp);background-size:cover;background-position:center;box-shadow:0 1px 4px #0006}
@media(max-width:900px){.bit.w{display:none}.bit{max-width:calc(var(--w)*.62);max-height:calc(var(--w)*.7)}footer .bit{max-width:calc(var(--w)*.72);max-height:calc(var(--w)*.72)}}
@media(max-width:640px){.top{grid-template-columns:minmax(0,1fr)}#art{--s:calc(100% + 24px);margin:calc(14px - var(--s)*.125) calc(-12px - var(--s)*.14394) calc(-46px - var(--s)*.125)}.strip{height:78px}footer.band{padding-bottom:330px}footer .bit{top:auto!important}footer .bit:nth-of-type(1){right:44%!important;bottom:110px!important}footer .bit:nth-of-type(2){right:2%!important;bottom:120px!important}footer .bit:nth-of-type(3){right:48%!important;bottom:6px!important}footer .bit:nth-of-type(4){right:16%!important;bottom:0!important}footer .bit:nth-of-type(5){bottom:40px!important}.head{margin-top:10px}}
@media(prefers-reduced-motion:reduce){.bit,.strip div{animation:none}}`;
let look='mono';try{look=localStorage.getItem(NS)||'mono'}catch{}if(!LOOKS[look])look='mono';
let ready=false;
const $=s=>document.querySelector(s);
const wear=(k,save)=>{look=k;root.dataset.look=k;root.style.setProperty('--strip',`url(art/${k}-strip.webp?v=6)`);const font=LOOKS[k][8];
 if(font&&!document.getElementById('font-'+k)){const l=document.createElement('link');l.id='font-'+k;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+font.replace(/ /g,'+')+'&display=swap';document.head.append(l)}
 if(ready){$('#art').src=`art/${k}-hero.webp?v=6`;document.querySelectorAll('.bit').forEach(b=>b.src=`art/${k}-${b.dataset.n}.webp?v=6`);$('#credit').textContent=CREDITS[k]||'';$('#credit').hidden=!CREDITS[k];
  document.querySelectorAll('#looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k))}
 if(save)try{localStorage.setItem(NS,k)}catch{}};
wear(look);
// Clips show a frame from 1 second in, so none looks blank, and still play from the start.
document.addEventListener('loadedmetadata',e=>{const v=e.target;if(v.matches?.('.clip video')&&!v.dataset.p){v.dataset.p='1';v.currentTime=Math.min(1,v.duration/4)}},true);
document.addEventListener('play',e=>{const v=e.target;if(v.dataset?.p==='1'){v.dataset.p='2';v.currentTime=0}},true);
addEventListener('DOMContentLoaded',()=>{document.head.append(css);
 $('.hero svg').insertAdjacentHTML('afterend','<img id="art" alt="" width="1700" height="1298">');
 for(const[s,n,p,w,r,big]of BITS){const e=$(s),i=document.createElement('img');i.className='bit'+(big?' w':'');i.alt='';if(s!=='.hero')i.loading='lazy';i.dataset.n=n;i.style.cssText=`${p};--w:${w}px;--r:${r}deg;animation-delay:-${(n*1.7+w%5).toFixed(1)}s`;e.insertBefore(i,e.querySelector('.in'))}
 const strip=c=>`<div class="strip ${c}" aria-hidden="true" style="--sw:${innerWidth>640?938:612}px"><div></div></div>`;
 $('.hero').insertAdjacentHTML('afterend',strip('a'));$('footer').insertAdjacentHTML('beforebegin',strip('b'));
 document.querySelectorAll('.strip').forEach(e=>e.style.setProperty('--sw',2200/230*(e.clientHeight)+'px'));document.querySelectorAll('.strip div').forEach(d=>d.style.width=`calc(100vw + ${Math.ceil(2200/230*112)+60}px)`);
 $('footer .in').insertAdjacentHTML('beforeend','<p id="credit" hidden></p>');
 const nav=$('nav');nav.insertAdjacentHTML('beforeend','<button id="lookb" aria-expanded="false" aria-controls="looks">Theme</button>');
 nav.insertAdjacentHTML('afterend',`<div id="looks" hidden>${Object.entries(LOOKS).map(([k,v])=>`<button data-k="${k}"><i></i>${v[0]}</button>`).join('')}</div>`);
 const b=$('#lookb'),p=$('#looks');b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden);p.querySelectorAll('button').forEach(q=>q.querySelector('i').style.backgroundImage=`url(art/${q.dataset.k}-3.webp?v=6)`)};
 p.onclick=e=>{const t=e.target.closest('button');if(t)wear(t.dataset.k,true)};ready=true;wear(look)});
}
