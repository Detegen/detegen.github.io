// Theme picker. To add a theme, add an entry to LOOKS and, if it needs a picture, to ART.
{
const root=document.documentElement,NS='site-look';
// name, page, text, soft text, band, accent, slot, scheme, heading font
const LOOKS={
 mono:['Mono','#ffffff','#000000','','#8a8a8a'],
 midnight:['Midnight','#17111f','#f3ead9','#b9adc2','#2b1d3d','#7fd6b5','#261c33','dark','Limelight'],
 ashen:['Ashen','#f1ece2','#1c1b19','#3f3830','#bb9a78','#1c1b19','#dcd2c0','light','Cinzel:wght@700'],
 captain:['Captain','#0b2036','#eef3f6','#a9bccb','#0d2f5c','#9cc3e6','#17395a','dark','Alfa Slab One'],
 seraph:['Seraph','#fbfaf6','#2c2a3a','#55526a','#cfe0f5','#7a5000','#e6eef9','light','Marcellus'],
 crystal:['Crystal','#f3fffb','#06352f','#2d5c54','#a8ecd8','#006b5c','#d3f7ec','light','Comfortaa:wght@700']};
const f=n=>n.toFixed(1),rnd=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)},each=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const chain=(x0,y0,x1,y1,sag,col,s=1)=>{const n=Math.round(Math.hypot(x1-x0,y1-y0+sag)/(15*s)),at=t=>[x0+(x1-x0)*t,y0+(y1-y0)*t+sag*4*t*(1-t)];
 return each(n+1,i=>{const[x,y]=at(i/n),[a,b]=at(Math.min(1,i/n+.01)),[c,d]=at(Math.max(0,i/n-.01));return`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(Math.atan2(b-d,a-c)*57.3)}) scale(${s})">${i%2?`<rect x="-11" y="-2.5" width="22" height="5" rx="2.5" fill="${col}"/>`:`<rect x="-12" y="-7" width="24" height="14" rx="7" fill="none" stroke="${col}" stroke-width="4.5"/>`}</g>`})};
const plume=(l,w,a,fill,rib)=>`<g transform="rotate(${f(a)})"><path d="M0 0C${f(l*.25)} ${f(-w)} ${f(l*.8)} ${f(-w)} ${f(l)} 0C${f(l*.8)} ${f(w*.55)} ${f(l*.3)} ${f(w*.75)} 0 0" fill="${fill}"/><path d="M8 0L${f(l*.88)} 0" stroke="${rib}" stroke-width="1.6"/></g>`;
const wing=()=>[[9,268,27,-56,11,'#e9f0fa'],[8,190,25,-48,12,'#f5f8fd'],[7,118,22,-40,14,'#ffffff']].map(([n,l,w,a,st,c])=>each(n,i=>plume(l*(1-.055*i),w,a+i*st,c,'#b7c7e0'))).join('');
const wave=(y,a,col,o)=>`<path d="M-90 450Q-60 ${y} 20 ${y}${each(20,i=>`q40 ${i%2?a:-a} 80 0`)}V520H-90Z" fill="${col}" transform="translate(${o} 0)"/>`;
const prism=(x,y,w,h,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M${-w} 0V${-h}L${-w*.25} ${-h-w*1.3}V0Z" fill="${c[0]}"/><path d="M${-w*.25} 0V${-h-w*1.3}L${w*.5} ${-h+w*.2}V0Z" fill="${c[1]}"/><path d="M${w*.5} 0V${-h+w*.2}L${-w*.25} ${-h-w*1.3}L${w} ${-h-w*.15}V0Z" fill="${c[2]}"/><path d="M${-w*.72} ${-h*.2}V${-h*.86}" stroke="#fff" stroke-width="${f(w*.12)}" stroke-linecap="round" opacity=".75"/></g>`;
const star=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-12Q1.500-1.500 12 0Q1.500 1.500 0 12Q-1.500 1.500-12 0Q-1.500-1.500 0-12" fill="#fff"/>`;
const tower=(x,w,h,c,k)=>`<path d="M${x} 450V${450-h}h${w*.18}v-22h${w*.17}v-22h${w*.1}l${w*.05}-34l${w*.05} 34h${w*.1}v22h${w*.17}v22h${w*.18}V450Z" fill="${c}"/>`+(k?each(Math.floor(h/26),r=>each(4,q=>rnd(x+r*7+q*3)>.45?`<rect x="${f(x+w*(.14+q*.2))}" y="${450-h+14+r*26}" width="${f(w*.09)}" height="13" fill="${rnd(r+q*5+x)>.75?'#7fd6b5':'#f0cf8e'}"/>`:'')):'');
const ART={
 midnight:()=>{const p=i=>{const a=i*3*Math.PI*2/8-Math.PI/2;return f(350+138*Math.cos(a))+' '+f(170+138*Math.sin(a))};
  return`<circle cx="350" cy="170" r="104" fill="#f3ead9"/><path d="M350 66a104 104 0 0 1 0 208a128 128 0 0 0 0-208" fill="#d6c7c4"/><g fill="none" stroke="#7fd6b5" stroke-width="2.500"><circle cx="350" cy="170" r="138"/><circle cx="350" cy="170" r="156"/><path d="M${Array.from({length:8},(_,i)=>p(i)).join('L')}Z" opacity=".55"/>${each(32,i=>`<path d="M350 14v${i%4?7:14}" transform="rotate(${i*11.25} 350 170)"/>`)}</g>`
  +tower(30,90,170,'#49325f')+tower(470,100,190,'#49325f')+tower(230,86,150,'#49325f')+tower(110,120,220,'#1f1530',1)+tower(385,110,170,'#1f1530',1)+tower(270,100,110,'#120c1c',1)+tower(520,90,120,'#120c1c',1)+tower(20,96,110,'#120c1c',1)},
 ashen:()=>`<g transform="translate(330 150)">${each(9,i=>plume(200-Math.abs(i-4)*13,25,-168+i*19.5,i%2?'#e9e5da':'#f8f5ec','#a59c8b'))}</g>
  <path d="M196 128C270 150 390 150 464 128C476 210 470 300 490 380L462 362L448 402L418 372L396 420L366 378L338 428L312 380L280 414L262 368L226 398L214 356L176 376C196 300 186 210 196 128Z" fill="#33322f"/><path d="M464 128C476 210 470 300 490 380L462 362L448 402L418 372C424 290 420 210 404 142Q440 138 464 128" fill="#222120"/><path d="M262 144Q256 260 270 366M334 146Q332 270 338 420" stroke="#4b4944" stroke-width="5" fill="none"/>
  <path d="M330 206l34 44l-34 44l-34-44z" fill="none" stroke="#b9b1a1" stroke-width="6"/><path d="M330 232l14 18l-14 18l-14-18z" fill="#b9b1a1"/>
  ${chain(150,104,510,104,46,'#6d675d',1.25)}${chain(170,210,496,176,70,'#8d867a')}${chain(150,104,120,330,0,'#6d675d',1.1)}${chain(510,104,546,290,0,'#6d675d',1.1)}`,
 captain:()=>`<circle cx="410" cy="130" r="74" fill="#dfe6ea"/><circle cx="434" cy="112" r="13" fill="#c3cfd7"/><circle cx="392" cy="154" r="20" fill="#cdd8de"/>${wave(330,14,'#1a4a7d',0)}
  <g transform="rotate(-4 300 330)"><path d="M212 326V96M318 326V48M416 326V110" stroke="#2a1f1f" stroke-width="9"/><path d="M106 300L212 106M416 118L496 292" stroke="#2a1f1f" stroke-width="3"/>
  ${[[212,116,58],[318,70,70],[416,128,52]].map(([x,y,w])=>`<path d="M${x-w*.7} ${y}H${x+w*.7}Q${x+w*1.15} ${y+34} ${x+w*.8} ${y+70}Q${x} ${y+54} ${x-w*.8} ${y+70}Q${x-w*.45} ${y+34} ${x-w*.7} ${y}" fill="#f2f4f3"/><path d="M${x+w*.15} ${y}H${x+w*.7}Q${x+w*1.15} ${y+34} ${x+w*.8} ${y+70}Q${x+w*.5} ${y+60} ${x+w*.3} ${y+60}Q${x+w*.55} ${y+30} ${x+w*.15} ${y}" fill="#b8c2c9"/><path d="M${x-w*.85} ${y+82}H${x+w*.85}Q${x+w*1.4} ${y+122} ${x+w} ${y+166}Q${x} ${y+146} ${x-w} ${y+166}Q${x-w*.55} ${y+122} ${x-w*.85} ${y+82}" fill="#f2f4f3"/><path d="M${x+w*.2} ${y+82}H${x+w*.85}Q${x+w*1.4} ${y+122} ${x+w} ${y+166}Q${x+w*.7} ${y+154} ${x+w*.4} ${y+152}Q${x+w*.7} ${y+116} ${x+w*.2} ${y+82}" fill="#b8c2c9"/>`).join('')}
  <path d="M318 48l44 12l-44 14z" fill="#6f989c"/><path d="M96 296L150 318H440L470 286H516Q506 372 456 404H186Q128 380 96 296" fill="#3a2b2a"/><path d="M118 336Q300 352 508 326L502 346Q300 370 130 356Z" fill="#6f989c"/>${each(7,i=>`<rect x="${176+i*42}" y="368" width="17" height="15" rx="2" fill="#e8c987"/>`)}</g>
  ${wave(384,16,'#0f3a69',-30)}${wave(416,14,'#0b2036',10)}<path d="M150 110q14-16 26 0q12-16 26 0M84 164q10-12 19 0q9-12 19 0" stroke="#eef3f6" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 seraph:()=>`<g transform="translate(330 236)">${wing()}</g><g transform="translate(290 236) scale(-1 1)">${wing()}</g><ellipse cx="310" cy="74" rx="70" ry="19" fill="none" stroke="#fff3c4" stroke-width="17"/><ellipse cx="310" cy="74" rx="70" ry="19" fill="none" stroke="#d9a62e" stroke-width="7"/>
  ${chain(110,150,510,150,120,'#7d86a3',1.15)}${chain(310,276,310,390,0,'#7d86a3',1.15)}<path d="M297 412a14 14 0 1 0 20-12" fill="none" stroke="#7d86a3" stroke-width="6" stroke-linecap="round"/>
  <g fill="#fbfaf6"><circle cx="70" cy="450" r="58"/><circle cx="150" cy="468" r="66"/><circle cx="500" cy="462" r="64"/><circle cx="580" cy="448" r="56"/><circle cx="420" cy="480" r="50"/><circle cx="230" cy="482" r="48"/></g>`,
 crystal:()=>{const a=['#d9fff3','#6fdcc0','#2ba58c'],b=['#b8f5e4','#4cc6ab','#1a8674'],c=['#eafffa','#8fe6d4','#45b8b0'];
  return prism(180,440,34,170,-34,b)+prism(450,440,36,180,32,b)+prism(240,450,40,250,-17,c)+prism(400,450,42,240,17,a)+prism(320,460,58,320,2,a)+prism(130,460,28,90,-46,c)+prism(500,460,30,100,46,c)+prism(270,470,34,130,-10,b)+prism(385,470,36,120,12,c)+prism(210,470,24,70,-24,a)+prism(446,470,24,64,24,a)+star(150,120,2)+star(500,110,1.500)+star(420,50,1)+star(210,60,1)+star(80,240,1.200)+star(560,220,1.200)}};
const css=document.createElement('style');
css.textContent=Object.entries(LOOKS).filter(([k])=>k!=='mono').map(([k,[,bg,ink,soft,sky,blue,slot,sc,font]])=>`:root[data-look=${k}]{color-scheme:${sc};--bg:${bg};--ink:${ink};--soft:${soft};--sky:${sky};--blue:${blue};--slot:${slot}}:root[data-look=${k}] :is(h1,h2){font-family:'${font.split(':')[0]}',Outfit,serif;font-weight:${font.includes('700')?700:400};letter-spacing:0;line-height:1.15}`).join('')+`
#lookb{margin-left:auto}#looks{display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:10px;padding:14px;margin-bottom:16px;background:var(--bg);border-radius:18px}
#looks button{display:flex;align-items:center;gap:10px;padding:0 12px;border-radius:12px;min-height:52px;text-align:left}#looks button[aria-pressed=true]{outline:3px solid var(--ink);outline-offset:-1px}
#looks i{flex:none;width:30px;height:30px;border-radius:50%;border:1.5px solid var(--soft)}`;
let look='mono';try{look=localStorage.getItem(NS)||'mono'}catch{}if(!LOOKS[look])look='mono';
let svg,first;
const wear=(k,save)=>{look=k;root.dataset.look=k;const font=LOOKS[k][8];
 if(font&&!document.getElementById('font-'+k)){const l=document.createElement('link');l.id='font-'+k;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+font.replace(/ /g,'+')+'&display=swap';document.head.append(l)}
 if(svg)svg.innerHTML=ART[k]?ART[k]():first;document.querySelectorAll('#looks button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));
 if(save)try{localStorage.setItem(NS,k)}catch{}};
wear(look);
addEventListener('DOMContentLoaded',()=>{document.head.append(css);svg=document.querySelector('.hero svg');first=svg.innerHTML;
 const nav=document.querySelector('nav');nav.insertAdjacentHTML('beforeend','<button id="lookb" aria-expanded="false" aria-controls="looks">Theme</button>');
 nav.insertAdjacentHTML('afterend',`<div id="looks" hidden>${Object.entries(LOOKS).map(([k,v])=>`<button data-k="${k}"><i style="background:linear-gradient(135deg,${v[4]} 50%,${v[5]||v[2]} 50%)"></i>${v[0]}</button>`).join('')}</div>`);
 const b=document.getElementById('lookb'),p=document.getElementById('looks');b.onclick=()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)};
 p.onclick=e=>{const t=e.target.closest('button');if(t)wear(t.dataset.k,true)};wear(look)});
}
