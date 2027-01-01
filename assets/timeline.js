// The timeline: one blade per event, placed by date. EVENTS comes from the page.
{const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,BASE=new URL('.',document.currentScript.src).href;
const MONTHS=['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Each year is cut from one material, in turn
const STONE={brass:'#b8a263',fir:'#7b8d76',granite:'#8f4d3e',marble:'#e4e0d7',blue:'#98a8b6',rose:'#c29c8b'},ORDER=['fir','brass','granite','marble','fir','blue','marble','rose','fir','brass','marble'];
const FIRST=Math.min(...EVENTS.map(e=>e.y)),LAST=Math.max(...EVENTS.map(e=>e.y)),SPAN=LAST-FIRST+.15;
// Blades lean away from the pointer and the nearest one stands up.
const svg=$('#grass'),seen={},n=i=>{const s=Math.sin(i*127.1+3)*43758.5;return s-Math.floor(s)};
const T=EVENTS.map((e,i)=>{const k=e.y+'-'+e.m,j=seen[k]=(seen[k]??-1)+1;return{e,i,t:e.y+((e.m||1)-1)/12+j*.024,h:0,l:0}});
let at=Math.max(0,EVENTS.findIndex(e=>e.t.includes('Trench Coat'))),W,H,b,px=null,raf;
function setup(){W=svg.clientWidth;if(!W)return;H=svg.clientHeight;b=H-32;const small=W<500;
T.forEach(o=>{o.x=(o.t-FIRST)/SPAN*W+2;o.w=(small?1.2:1.75)*(.75+.6*n(o.i+90));o.lean=(n(o.i+200)-.5)*(small?26:44);o.tall=b*(.26+.44*n(o.i)**1.3)});
svg.innerHTML=T.map(o=>`<path fill="url(#${ORDER[(o.e.y-FIRST)%ORDER.length]})"/>`).join('')+`<defs>${Object.entries(STONE).map(([k,c])=>`<pattern id="${k}" width="128" height="128" patternUnits="userSpaceOnUse"><rect width="128" height="128" fill="${c}"/><image href="${BASE}${k==='brass'?'brush':'cut'}.webp" width="128" height="128" style="mix-blend-mode:soft-light"/></pattern>`).join('')}</defs><rect class="sill" x="0" y="${b}" width="${W}" height="5" fill="url(#brass)"/>`+[...Array(LAST-FIRST+1)].map((_,i)=>small&&(i%2||W<300&&i===LAST-FIRST-2)?'':`<text x="${Math.min(i/SPAN*W,W)}" y="${H-4}"${i===LAST-FIRST?' text-anchor="end"':''}>${FIRST+i}</text>`).join('');
T.forEach((o,i)=>o.el=svg.children[i])}
function step(){let busy=false;T.forEach((o,i)=>{const on=i===at,d=px===null?1e3:o.x-px,th=on?b*.93:o.tall,tl=on?o.lean*.35:o.lean+Math.sign(d)*22*Math.exp(-d*d/2200),k=still?1:.14;
o.h+=(th-o.h)*k;o.l+=(tl-o.l)*k;if(Math.abs(th-o.h)+Math.abs(tl-o.l)>.3)busy=true;
const{x,h,l}=o,w=o.w*(on?1.9:1),tx=(x+l).toFixed(1),ty=(b-h).toFixed(1);
o.el.setAttribute('d',`M${x-w} ${b}C${x-w} ${b-h*.5} ${x-w*.7+l*.25} ${b-h*.82} ${tx} ${ty}C${x+w*.9+l*.3} ${b-h*.78} ${x+w} ${b-h*.48} ${x+w} ${b}Z`)});raf=busy?requestAnimationFrame(step):0}
const go=()=>{if(!raf)raf=requestAnimationFrame(step)};
function tell(){const e=T[at].e,[a,c]=$('#now').children;a.textContent=e.t||e.n;c.textContent=[e.t?e.n:'',e.p,e.m?MONTHS[e.m]+' '+e.y:e.y+', date TBD'].filter(Boolean).join(', ')}
const mv=ev=>{px=ev.clientX-svg.getBoundingClientRect().left;let m=0;T.forEach((o,i)=>{if(Math.abs(o.x-px)<Math.abs(T[m].x-px))m=i});if(m!==at){at=m;tell()}go()};
svg.onpointermove=svg.onpointerdown=mv;svg.onpointerleave=()=>{px=null;go()};addEventListener('resize',()=>{setup();go()});setup();tell();go();
}
