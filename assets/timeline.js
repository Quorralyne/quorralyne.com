// The timeline: one blade per event, placed by date. EVENTS comes from events.js, which build.py writes.
{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,BASE=new URL('.',document.currentScript.src).href;
const MONTHS=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Each year is cut from one material, in turn
const STONE={brass:'#bda65f',fir:'#7b8d76',granite:'#96503f',marble:'#dfd9cc',blue:'#98a8b6',rose:'#c29c8b'},ORDER=['fir','brass','granite','marble','fir','blue','marble','rose','fir','brass','marble'];
const FIRST=Math.min(...EVENTS.map(e=>e.y)),LAST=Math.max(...EVENTS.map(e=>e.y)),SPAN=LAST-FIRST+.15;
const n=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};

// Faint grass behind, drawn once in chalk: thousands of specks along each blade
function chalk(cv,w,h){const r=Math.min(devicePixelRatio||1,2),c=cv.getContext('2d');cv.width=w*r;cv.height=h*r;c.scale(r,r);c.fillStyle='#e9e4d8';let s=1;const R=()=>(s=s*16807%2147483647)/2147483647;
for(let k=Math.round(w/6.5);k--;){const x=R()*w,t=h*(.22+.66*R()**1.7),l=(R()-.5)*t*.5,a=.1+.24*R(),wd=1.6+3.4*R();
// a soft smudge, then the grain of the chalk over it
c.globalAlpha=a*.3;c.beginPath();c.moveTo(x-wd,h);c.quadraticCurveTo(x-wd*.6,h-t*.6,x+l,h-t);c.quadraticCurveTo(x+wd*1.2,h-t*.55,x+wd,h);c.fill();
for(let q=0;q<1;q+=.9/t){const hw=wd*(1-q)**.6+.25;for(let m=0;m<4;m++){const o=R()*2-1;if(R()<.35)continue;c.globalAlpha=a*(.35+.65*R());c.fillRect(x+l*q*q+o*hw,h-t*q+R(),.5+.8*R(),.6+1.1*R())}}}}

// Blades lean away from the pointer and the nearest one stands up.
document.querySelectorAll('.band').forEach((band,id)=>{
const svg=band.querySelector('svg'),cv=band.querySelector('canvas'),[a,c]=band.querySelector('.now').children,seen={};
const T=EVENTS.map((e,i)=>{const k=e.y+'-'+e.m,j=seen[k]=(seen[k]??-1)+1;return{e,i,t:e.y+((e.m||1)-1)/12+j*.024,h:0,l:0}});
let at=Math.max(0,EVENTS.findIndex(e=>e.t.includes('Trench Coat'))),W=0,H,b,px=null,raf=0,born=0,calm=false,drawn=0;const windy='wind' in band.dataset&&!still;let inView=false,gust=-1e9;
function setup(){W=svg.clientWidth;if(!W)return;H=svg.clientHeight;b=H-32;const small=W<500;
T.forEach(o=>{o.x=(o.t-FIRST)/SPAN*W+2;o.w=(small?1.5:2.3)*(.75+.6*n(o.i+90));o.lean=(n(o.i+200)-.5)*(small?34:60);o.tall=b*(.28+.5*n(o.i)**1.3)});
svg.innerHTML=T.map(o=>`<path fill="url(#g${id}${ORDER[(o.e.y-FIRST)%ORDER.length]})"/>`).join('')+`<defs>${Object.entries(STONE).map(([k,c])=>`<pattern id="g${id}${k}" width="110" height="110" patternUnits="userSpaceOnUse"><rect width="110" height="110" fill="${c}"/><image href="${BASE}${k==='brass'?'brush':'cut'}.webp" width="110" height="110" style="mix-blend-mode:${k==='brass'?'soft-light':'overlay'}"/></pattern>`).join('')}</defs><rect class="sill" x="${-3*W}" y="${b}" width="${7*W}" height="5" fill="url(#g${id}brass)"/>`+[...Array(LAST-FIRST+1)].map((_,i)=>small&&(i%2||W<300&&i===LAST-FIRST-2)?'':`<text x="${Math.min(i/SPAN*W,W)}" y="${H-4}"${i===LAST-FIRST?' text-anchor="end"':''}>${FIRST+i}</text>`).join('');
T.forEach((o,i)=>o.el=svg.children[i]);svg.insertAdjacentHTML('beforeend','<circle class="tip" r="9" display="none"/>');const tip=svg.lastChild;band.tip=o=>{tip.setAttribute('cx',o[0]);tip.setAttribute('cy',o[1]);tip.setAttribute('display',o[2]>b*.5?'':'none')};
const top=band.getBoundingClientRect().top,ch=svg.getBoundingClientRect().top-top+b;cv.style.height=ch+'px';chalk(cv,band.clientWidth,ch)}
// A slow breeze that travels left to right. Tall blades move a few pixels, short ones barely.
const breeze=(o,s)=>(Math.sin(s*.75-o.x*.007)+.45*Math.sin(s*1.35-o.x*.013+o.i))*(.65+.35*Math.sin(s*.19-o.x*.003))*o.h/b*6;
// A press on the name sends one stronger gust across, left to right
const blow=(o,now)=>{const s=(now-gust)/1000-o.x/W*.9-n(o.i+7)*.12;return s<0||s>2.2?0:Math.sin(Math.min(1,s/.45)*Math.PI/2)*Math.exp(-s*1.7)*Math.cos(s*3.2)*o.h/b*44};
function step(now){if(calm&&px===null&&now-drawn<30&&now-gust>3400){raf=requestAnimationFrame(step);return}drawn=now;let busy=false;const age=born?now-born:0;T.forEach((o,i)=>{const grown=still||age>o.x/W*900+n(i+50)*700;if(!grown){busy=true}
const on=i===at,d=px===null?1e3:o.x-px,th=!grown?0:on?b*.95:o.tall,tl=!grown?0:on?o.lean*.35:o.lean+Math.sign(d)*26*Math.exp(-d*d/2600),k=still?1:age<3400?.045:.14;
o.h+=(th-o.h)*k;o.l+=(tl-o.l)*k;if(Math.abs(th-o.h)+Math.abs(tl-o.l)>.3)busy=true;
const{x,h}=o,l=o.l+(windy?breeze(o,now/1000)*Math.min(1,age/5000)+blow(o,now):0),w=o.w*(on?1.9:1)*Math.min(1,.35+h/o.tall*.65),tx=(x+l).toFixed(1),ty=(b-h).toFixed(1);
o.el.setAttribute('d',`M${x-w} ${b}C${x-w} ${b-h*.5} ${x-w*.7+l*.25} ${b-h*.82} ${tx} ${ty}C${x+w*.9+l*.3} ${b-h*.78} ${x+w} ${b-h*.48} ${x+w} ${b}Z`);if(on)band.tip([tx,ty,h])});calm=!busy;raf=busy||windy&&inView?requestAnimationFrame(step):0}
const go=()=>{if(!raf&&W&&born)raf=requestAnimationFrame(step)};
function tell(){const e=T[at].e;a.textContent=e.t||e.n;c.textContent=[e.t?e.n:'',e.p,e.m?MONTHS[e.m]+' '+e.y:e.y+', date TBD'].filter(Boolean).join(', ')}
const mv=ev=>{band.classList.add('touched');px=ev.clientX-svg.getBoundingClientRect().left;let m=0;T.forEach((o,i)=>{if(Math.abs(o.x-px)<Math.abs(T[m].x-px))m=i});if(m!==at){at=m;tell()}go()};
svg.onpointermove=svg.onpointerdown=mv;svg.onpointerleave=()=>{px=null;go()};tell();
new ResizeObserver(()=>{if(svg.clientWidth!==W||svg.clientHeight!==H){setup();go()}}).observe(svg);
// The chalk grows as soon as the band appears, the blades once most of it is in view
const seenAt=(part,f)=>new IntersectionObserver((es,io)=>{if(es.some(e=>e.isIntersecting&&e.intersectionRatio>=part)){io.disconnect();f()}},{threshold:part}).observe(svg);
if(windy)addEventListener('gust',()=>{if(!inView)return;gust=performance.now();cv.animate([{transform:'skewX(0)'},{transform:'skewX(-3deg)',offset:.3},{transform:'skewX(.8deg)',offset:.65},{transform:'skewX(0)'}],{duration:2800,easing:'ease-in-out',composite:'add'});go()});
if(windy)new IntersectionObserver(es=>{inView=es.at(-1).isIntersecting;go()}).observe(svg);
seenAt(.05,()=>band.classList.add('grown'));seenAt(.55,()=>{born=performance.now();go()})});
// Hold the name on the home page: grass grows behind it, and stays a moment after you let go
document.querySelectorAll('.hey button').forEach(k=>{let off;const up=()=>{clearTimeout(off);k.classList.add('up');dispatchEvent(new Event('gust'))},down=()=>{clearTimeout(off);off=setTimeout(()=>k.classList.remove('up'),1500)};
// Until someone presses it, the grass stretches now and then to say it can be touched
let met=false;const hello=()=>{if(met||document.hidden)return;if(!k.classList.contains('up')){k.classList.add('up');down()}};if(!still){setTimeout(hello,700);setInterval(hello,7000)}
k.onpointerdown=()=>{met=true;up()};k.onpointerup=k.onpointerleave=k.onpointercancel=down;k.oncontextmenu=e=>e.preventDefault();k.onclick=e=>{if(!e.detail){met=true;up();down()}}});
// A menu key goes down with the finger and stays down until the next page is there
{const keys=document.querySelectorAll('.key');let hold;const lift=()=>{clearTimeout(hold);keys.forEach(k=>k.classList.remove('down'))};
keys.forEach(k=>{let went=false;k.onpointerdown=e=>{if(e.button)return;lift();went=false;k.classList.add('down')};k.onpointercancel=k.onpointerleave=()=>{if(!went)setTimeout(()=>went||k.classList.remove('down'),60)};
k.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey){lift();return}went=true;lift();k.classList.add('down');hold=setTimeout(lift,4000)}});
addEventListener('pageshow',lift);addEventListener('hashchange',lift)}
}
