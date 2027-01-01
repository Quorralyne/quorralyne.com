// The timeline: one blade per event, placed by date. EVENTS comes from events.js, which build.py writes.
{const still=matchMedia('(prefers-reduced-motion:reduce)').matches,BASE=new URL('.',document.currentScript.src).href;
const MONTHS=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Each year is cut from one material, in turn
const STONE={brass:'#bda65f',fir:'#7b8d76',granite:'#96503f',marble:'#dfd9cc',blue:'#98a8b6',rose:'#c29c8b'},ORDER=['fir','brass','granite','marble','fir','blue','marble','rose','fir','brass','marble'];
const FIRST=Math.min(...EVENTS.map(e=>e.y)),LAST=Math.max(...EVENTS.map(e=>e.y)),SPAN=LAST-FIRST+.15;
const n=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};

// Faint grass behind, drawn once in chalk: thousands of specks along each blade. Three layers, so they can sway apart
function chalk(cv,w,h,seed){const r=Math.min(devicePixelRatio||1,2),c=cv.getContext('2d');cv.width=w*r;cv.height=h*r;c.scale(r,r);c.fillStyle='#e9e4d8';let s=seed;const R=()=>(s=s*16807%2147483647)/2147483647;
for(let k=Math.round(w/19.5);k--;){const x=R()*w,t=h*(.22+.66*R()**1.7),l=(R()-.5)*t*.5,a=.1+.24*R(),wd=1.6+3.4*R();
// a soft smudge, then the grain of the chalk over it
c.globalAlpha=a*.3;c.beginPath();c.moveTo(x-wd,h);c.quadraticCurveTo(x-wd*.6,h-t*.6,x+l,h-t);c.quadraticCurveTo(x+wd*1.2,h-t*.55,x+wd,h);c.fill();
for(let q=0;q<1;q+=.9/t){const hw=wd*(1-q)**.6+.25;for(let m=0;m<4;m++){const o=R()*2-1;if(R()<.35)continue;c.globalAlpha=a*(.35+.65*R());c.fillRect(x+l*q*q+o*hw,h-t*q+R(),.5+.8*R(),.6+1.1*R())}}}}

// Blades lean away from the pointer and the nearest one stands up.
document.querySelectorAll('.band').forEach((band,id)=>{
const svg=band.querySelector('svg'),back=[band.querySelector('canvas')],[a,c]=band.querySelector('.now').children,seen={};
const T=EVENTS.map((e,i)=>{const k=e.y+'-'+e.m,j=seen[k]=(seen[k]??-1)+1;return{e,i,t:e.y+((e.m||1)-1)/12+j*.024,h:0,l:0}});
let at=Math.max(0,EVENTS.findIndex(e=>e.t.includes('Trench Coat'))),W=0,H,b,px=null,raf=0,born=0,calm=false,drawn=0;const windy='wind' in band.dataset&&!still;let inView=false,gust=-1e9;
function setup(){W=svg.clientWidth;if(!W)return;H=svg.clientHeight;b=H-32;const small=W<500;
T.forEach(o=>{o.x=(o.t-FIRST)/SPAN*W+2;o.w=(small?1.5:2.3)*(.75+.6*n(o.i+90));o.lean=(n(o.i+200)-.5)*(small?34:60);o.tall=b*(.28+.5*n(o.i)**1.3)});
svg.innerHTML=T.map(o=>`<path fill="url(#g${id}${ORDER[(o.e.y-FIRST)%ORDER.length]})"/>`).join('')+`<defs>${Object.entries(STONE).map(([k,c])=>`<pattern id="g${id}${k}" width="110" height="110" patternUnits="userSpaceOnUse"><rect width="110" height="110" fill="${c}"/><image href="${BASE}${k==='brass'?'brush':'cut'}.webp" width="110" height="110" style="mix-blend-mode:${k==='brass'?'soft-light':'overlay'}"/></pattern>`).join('')}</defs><rect class="sill" x="${-3*W}" y="${b}" width="${7*W}" height="5" fill="url(#g${id}brass)"/>`+[...Array(LAST-FIRST+1)].map((_,i)=>small&&(i%2||W<300&&i===LAST-FIRST-2)?'':`<text x="${Math.min(i/SPAN*W,W)}" y="${H-4}"${i===LAST-FIRST?' text-anchor="end"':''}>${FIRST+i}</text>`).join('');
T.forEach((o,i)=>o.el=svg.children[i]);svg.insertAdjacentHTML('beforeend','<circle class="tip" r="9" display="none"/>');const tip=svg.lastChild;band.tip=o=>{tip.setAttribute('cx',o[0]);tip.setAttribute('cy',o[1]);tip.setAttribute('display',o[2]>b*.5?'':'none')};
const top=band.getBoundingClientRect().top,ch=svg.getBoundingClientRect().top-top+b;back.forEach((cv,i)=>{cv.style.height=ch+'px';chalk(cv,cv.clientWidth,ch,1+i*7919)})}
for(let i=2;i--;){const more=back[0].cloneNode();back[0].after(more);back.push(more)}
// A breeze that travels left to right. Tall blades sway the most.
const breeze=(o,s)=>(.35+Math.sin(s*1.35-o.x*.008)+.4*Math.sin(s*2.6-o.x*.015+o.i))*(.75+.25*Math.sin(s*.4-o.x*.004))*o.h/b*25;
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
// All the grass grows together, once most of it is in view
const seenAt=(part,f)=>new IntersectionObserver((es,io)=>{if(es.some(e=>e.isIntersecting&&e.intersectionRatio>=part)){io.disconnect();f()}},{threshold:part}).observe(svg);
if(windy)addEventListener('gust',()=>{if(!inView)return;gust=performance.now();back.forEach(cv=>cv.animate([{transform:'skewX(0)'},{transform:'skewX(-3deg)',offset:.3},{transform:'skewX(.8deg)',offset:.65},{transform:'skewX(0)'}],{duration:2800,easing:'ease-in-out',composite:'add'}));go()});
if(windy)new IntersectionObserver(es=>{inView=es.at(-1).isIntersecting;go()}).observe(svg);
seenAt(.55,()=>{born=performance.now();band.classList.add('grown');go()})});
// The name on the home page: the same blades as the still drawing, in chalk specks that bend. A press brings a big wind and magic.
function meadow(k){const svg=k.querySelector('svg'),cv=document.createElement('canvas'),c=cv.getContext('2d'),L=40,UP=130,DN=14;let s=1;const R=()=>(s=s*16807%2147483647)/2147483647;
const B=[...svg.querySelectorAll('path')].map((p,i)=>{const m=p.getAttribute('d').match(/-?[\d.]+/g).map(Number),x=(m[0]+m[12])/2;return{i,x,w:(m[12]-m[0])/2,h:90-m[7],lean:m[6]-x,fill:p.getAttribute('fill'),g:0}});
let W=0,H,sx,sy,base,raf=0,seen=false,drawn=0,last=0,wind=0,speed=0,motes=[],owed=0;
function setup(){const q=k.getBoundingClientRect(),v=svg.getBoundingClientRect();if(!v.width)return;const r=Math.min(devicePixelRatio||1,2);sx=v.width/150;sy=v.height/90;W=L+q.width+Math.max(0,Math.min(300,document.documentElement.clientWidth-q.right));base=UP+v.bottom-q.top;H=base+DN;
cv.width=W*r;cv.height=H*r;cv.style.cssText=`left:${-L}px;top:${-UP}px;width:${W}px;height:${H}px`;c.setTransform(r,0,0,r,0,0);s=1;
B.forEach(o=>{o.specks=[];const t=o.h*sy;for(let q=0;q<1;q+=.8/t)for(let m=0;m<4;m++)if(R()>.3)o.specks.push([q,(R()*2-1)*(o.w*sx*(1-q)**.6+.3),.5+.8*R(),.6+R(),.14+.27*R()])});k.classList.add('alive')}
// Dust and glints lift off the tips and ride the wind
const mote=()=>{const o=B[Math.random()*B.length|0];if(motes.length<130)motes.push({x:L+(o.x+o.lean)*sx+wind*18,y:base-o.h*o.g*sy*(.6+.4*Math.random()),vx:30+110*Math.random(),vy:-18-50*Math.random(),t:0,life:1+1.5*Math.random(),f:Math.random()*6,r:Math.random(),star:Math.random()<.4,fill:o.fill})};
function step(now){raf=seen?requestAnimationFrame(step):0;const up=k.classList.contains('up'),magic=up&&k.magic;if(!up&&!motes.length&&Math.abs(wind)+Math.abs(speed)<.02&&now-drawn<30)return;drawn=now;
const dt=Math.min(.05,(now-last)/1000||.016),t=now/1000,rest=innerWidth<=740?.85:.7;last=now;
// Gusts roll through from left to right while it blows. The wind is a spring, so the grass leans hard, then swings back past upright before it settles
speed+=((magic?1:0)-wind)*26*dt-speed*3.4*dt;wind+=speed*dt;if(magic){owed+=dt*38;while(owed>1){owed--;mote()}}
c.clearRect(0,0,W,H);
B.forEach(o=>{o.g+=((up?1.06:rest)-o.g)*Math.min(1,dt*(up?5:2)*(1+.5*n(o.i)));const a=o.h/86,bend=((Math.sin(t*.9-o.x*.03)+.4*Math.sin(t*1.6-o.x*.05+o.i))*(.7+.3*Math.sin(t*.4))*3+wind*(38+27*Math.sin(t*5.2-o.x*.045)+10*Math.sin(t*10.5-o.x*.1+o.i*.7)))*a,h=o.h*o.g*sy,low=1-Math.min(.35,(bend/95)**2),X=L+o.x*sx,tip=(o.lean*o.g+bend)*sx,w=o.w*sx;
c.fillStyle=o.fill;c.globalAlpha=.15;c.beginPath();c.moveTo(X-w,base);c.quadraticCurveTo(X-w*.6,base-h*low*.5,X+tip,base-h*low);c.quadraticCurveTo(X+w,base-h*low*.5,X+w,base);c.fill();
for(const d of o.specks){const q=d[0];c.globalAlpha=d[4];c.fillRect(X+tip*q*q+d[1],base-h*q*(1-(1-low)*q),d[2],d[3])}});
motes=motes.filter(p=>{p.t+=dt;if(p.t>p.life)return false;p.x+=(p.vx*(.45+.55*Math.max(0,wind))+14*Math.sin(t*3+p.f))*dt;p.y+=(p.vy+22*Math.cos(t*4+p.f))*dt;const q=p.t/p.life,a=Math.min(1,q*6)*(1-q);
if(p.star){const z=(2.5+4.5*p.r)*(.55+.45*Math.sin(t*9+p.f*3)),y=z*.16;c.fillStyle=p.r<.55?'#c79a2e':p.fill;c.globalAlpha=Math.min(1,a*1.5);c.beginPath();c.moveTo(p.x,p.y-z);c.quadraticCurveTo(p.x+y,p.y-y,p.x+z,p.y);c.quadraticCurveTo(p.x+y,p.y+y,p.x,p.y+z);c.quadraticCurveTo(p.x-y,p.y+y,p.x-z,p.y);c.quadraticCurveTo(p.x-y,p.y-y,p.x,p.y-z);c.fill()}
else{c.fillStyle=p.fill;c.globalAlpha=a;for(let m=0;m<5;m++)c.fillRect(p.x+4*n(p.f*9+m)-2,p.y+4*n(p.f*7+m+40)-2,1.3,1.3)}return true});c.globalAlpha=1}
k.prepend(cv);new ResizeObserver(setup).observe(k);addEventListener('resize',setup);new IntersectionObserver(e=>{seen=e.at(-1).isIntersecting;if(seen&&!raf){last=0;raf=requestAnimationFrame(step)}}).observe(k);
return()=>{if(W)for(let i=26;i--;)mote()}}
// Hold the name and the wind keeps blowing; let go and it dies down
document.querySelectorAll('.hey button').forEach(k=>{let off;const burst=still?()=>{}:meadow(k);const up=()=>{clearTimeout(off);k.magic=true;k.classList.add('up');burst();dispatchEvent(new Event('gust'))},down=()=>{clearTimeout(off);off=setTimeout(()=>k.classList.remove('up'),2800)};
// Until someone presses it, the grass stretches now and then to say it can be touched
let met=false;const hello=()=>{if(met||document.hidden)return;if(!k.classList.contains('up')){k.magic=false;k.classList.add('up');down()}};if(!still){setTimeout(hello,700);setInterval(hello,7000)}
k.onpointerdown=()=>{met=true;up()};k.onpointerup=k.onpointercancel=down;k.onpointerleave=()=>k.magic&&down();k.oncontextmenu=e=>e.preventDefault();k.onclick=e=>{if(!e.detail){met=true;up();down()}}});
// A menu key goes down with the finger and stays down until the next page is there
{const keys=document.querySelectorAll('.key');let hold;const lift=()=>{clearTimeout(hold);keys.forEach(k=>k.classList.remove('down'))};
keys.forEach(k=>{let went=false;k.onpointerdown=e=>{if(e.button)return;lift();went=false;k.classList.add('down')};k.onpointercancel=k.onpointerleave=()=>{if(!went)setTimeout(()=>went||k.classList.remove('down'),60)};
k.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey){lift();return}went=true;lift();k.classList.add('down');hold=setTimeout(lift,4000)}});
addEventListener('pageshow',lift);addEventListener('hashchange',lift)}
}
