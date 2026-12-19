{
const C={carbon:'#121212',chalk:'#F1EFE8',tide:'#14C2B0',deep:'#0A3440',abyss:'#061A21',signal:'#FF5A1F',steel:'#8A8F98'};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
let D=null;

/* content */
const disc=[
  ['BRAND','Names, identities and the story underneath.','Built in the Gulf, sound anywhere.'],
  ['STRATEGY','Where to play, what to say, who to say it to first.','Market entry with the culture already in the plan.'],
  ['SOCIAL','Always on, in the dialect people actually type.','Made by people who live here.'],
  ['CULTURE','Ramadan rhythm, majlis manners, the unwritten rules.','We write them down before you launch.']
];
const walk=[
  ['v10','Sand','Dunes and ghaf','m_oros'],['v02','Road','Sand over road','Eslam Tawakol'],['v05','Wall','Wind tower, Al Fahidi','Rushikesh Patil'],
  ['v07','Street','Street at night','Mubaris Nendukanni'],['v08','Coffee','Dallah','yaz00ne alani'],['v04','Creek','Dubai Creek','Nick Fewings'],
  ['v03','Abra','Abra station, Dubai Creek','Karthik Thoguluva'],['v01','Water','Waterline','Linus Nylund']
];
const crew=[
  ['ROBERT BOCK','PRINCIPAL // ECD','DXB','AT THE TABLE'],
  ['LEAD 01','SOCIAL + DIGITAL','DXB','ON BOARD'],
  ['LEAD 02','WEB + ENGINEERING','ADD','ON BOARD'],
  ['LEAD 03','CREATIVE + DESIGN','HAM','ON BOARD'],
  ['THE BENCH','20+ SPECIALISTS','ALL','ON CALL']
];
$('disc').innerHTML=disc.map(d=>`<div class="d"><p class="desc"><b>${d[1]}</b>${d[2]}</p><div class="word">${d[0]}</div><div class="refl" aria-hidden="true">${d[0]}</div><i class="ln"></i></div>`).join('');
$('track').innerHTML=$('track').innerHTML+walk.map(w=>`<figure class="fr"><img src="assets/img/${w[0]}.jpg" alt="${w[2]}"><b>${w[1]}</b><figcaption>${w[2]} // ${w[3]} // Unsplash</figcaption></figure>`).join('')+'<div class="wend"><b>0 m</b><p class="mono muted">Sea level. Where we work.</p></div>';
const head=document.querySelector('.walkhead');$('track').prepend(head);
const flap=s=>s.split(' ').map(w=>`<span class="wd">${[...w].map(c=>`<i class="f" data-c="${c}">${c}</i>`).join('')}</span>`).join('');
$('rowsb').innerHTML=crew.map(r=>`<div class="br" role="row">${r.map(c=>`<span role="cell" aria-label="${c}">${flap(c)}</span>`).join('')}</div>`).join('');

/* kinetic: discipline words slide and breathe with scroll */
const rowsD=[...document.querySelectorAll('.d')];
function kin(){
  const vh=innerHeight;
  rowsD.forEach((r,i)=>{
    const b=r.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(b.top+b.height/2-vh/2)/(vh/2)));
    const dir=i%2?-1:1;
    r.style.setProperty('--x',(reduce?0:p*dir*innerWidth*.18).toFixed(1)+'px');
    r.style.setProperty('--w',(reduce?125:125-Math.abs(p)*55).toFixed(1));
    r.style.setProperty('--l',(reduce?1:Math.max(0,1-Math.max(0,p)*1.2)).toFixed(3));
  });
}

/* pinned walk */
const walkS=$('walk'),track=$('track');
function walkGo(){
  const r=walkS.getBoundingClientRect(),span=walkS.offsetHeight-innerHeight;
  const p=Math.max(0,Math.min(1,-r.top/span));
  const dist=track.scrollWidth-walkS.querySelector('.pin').clientWidth;
  track.style.transform=`translateX(${-p*Math.max(0,dist)}px)`;$('wbar').style.width=(p*100)+'%';
}

/* pinned corridor */
const corrS=$('corridor'),claims=[...document.querySelectorAll('.claims p')];
let cp=-1;
const places=[[0,'Addis Ababa'],[.12,'Afar lowlands'],[.24,'Red Sea'],[.3,'Yemen highlands'],[.45,'Hadhramaut'],[.55,'Empty Quarter'],[.92,'UAE coast'],[.985,'Dubai']];
function corrGo(){
  const r=corrS.getBoundingClientRect(),span=corrS.offsetHeight-innerHeight;
  const p=Math.max(0,Math.min(1,-r.top/span/.92));
  if(Math.abs(p-cp)<.002)return;cp=p;
  if(D)corridor($('corr'),D.profile,p);
  $('rkm').textContent=Math.round(p*2500).toLocaleString('en');
  const prof=D?D.profile:[2355];const v=prof[Math.min(prof.length-1,Math.round(p*(prof.length-1)))];
  $('ralt').textContent=p>.985?'0':Math.round(p<.03?2355:Math.max(0,v)).toLocaleString('en');
  $('rover').textContent=places.filter(q=>p>=q[0]).pop()[1];
  let last=null;claims.forEach(c=>{const on=p>=+c.dataset.at;c.classList.toggle('on',on);c.classList.remove('last');if(on)last=c});if(last)last.classList.add('last');
  $('arrow').style.transform=p>.97?'rotate(180deg)':'none';
}

/* gauge */
const K=6,TOP=230,tape=$('tape');
let tk='';for(let m=TOP;m>=-20;m-=2){const y=(TOP-m)*K;tk+=m%10===0?`<div class="m" style="top:${y}px"></div><span style="top:${y}px">${m}</span>`:`<div class="s" style="top:${y}px"></div>`}
tape.innerHTML=tk;
function elevAt(p){
  const t=Math.min(1,p)*0.8;
  if(!D)return 204*(1-p);
  return Math.max(0,sample(D.dubai,24.80+(25.30-24.80)*t,55.62+(55.08-55.62)*t));
}
function gauge(){
  const h=document.documentElement,max=h.scrollHeight-innerHeight,p=max>0?scrollY/max:0;
  const e=p>0.985?0:elevAt(p);
  $('alt').textContent=String(Math.round(e)).padStart(3,'0');
  tape.style.transform=`translateY(${innerHeight*0.748-(TOP-e)*K}px)`;
}


/* terrain drawing */
function hex(h){return[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]}
function mix(a,b,t){return a.map((v,i)=>Math.round(v+(b[i]-v)*t))}
function raster(g,sea){
  const cv=document.createElement('canvas');cv.width=g.w;cv.height=g.h;
  const x=cv.getContext('2d'),im=x.createImageData(g.w,g.h);
  const dp=hex(C.deep),sh=hex('#0F4D57'),cb=hex(C.carbon),hi=hex('#242424');
  let mn=0,mx=0;for(const v of g.z){if(v<mn)mn=v;if(v>mx)mx=v}
  g.z.forEach((v,i)=>{const e=v-sea;const c=e<0?mix(sh,dp,Math.min(1,e/(mn||-1))):mix(cb,hi,Math.min(1,e/(mx||1)));im.data.set([...c,255],i*4)});
  x.putImageData(im,0,0);return cv;
}
function iso(g,lv){
  const s=[],W=g.w,z=g.z;
  for(let j=0;j<g.h-1;j++)for(let i=0;i<W-1;i++){
    const a=z[j*W+i],b=z[j*W+i+1],c=z[(j+1)*W+i+1],d=z[(j+1)*W+i];
    const k=(a>lv)|((b>lv)<<1)|((c>lv)<<2)|((d>lv)<<3);if(k===0||k===15)continue;
    const p=(u,v,x0,y0,x1,y1)=>{const t=(lv-u)/(v-u);return[x0+(x1-x0)*t,y0+(y1-y0)*t]};
    const T=p(a,b,i,j,i+1,j),R=p(b,c,i+1,j,i+1,j+1),B=p(d,c,i,j+1,i+1,j+1),L=p(a,d,i,j,i,j+1);
    const m={1:[[L,T]],2:[[T,R]],3:[[L,R]],4:[[R,B]],5:[[L,T],[R,B]],6:[[T,B]],7:[[L,B]],8:[[L,B]],9:[[T,B]],10:[[T,R],[L,B]],11:[[R,B]],12:[[L,R]],13:[[T,R]],14:[[L,T]]}[k];
    for(const q of m)s.push(q);
  }
  return s;
}
function fit(cv){const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.max(1,Math.round(r.width*dpr));cv.height=Math.max(1,Math.round(r.height*dpr));const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);return[x,r.width,r.height]}
function sample(g,lat,lon){const[n,w,s,e]=g.bbox;const fx=(lon-w)/(e-w)*(g.w-1),fy=(n-lat)/(n-s)*(g.h-1);const i=Math.max(0,Math.min(g.w-2,Math.floor(fx))),j=Math.max(0,Math.min(g.h-2,Math.floor(fy))),u=fx-i,v=fy-j,z=g.z,W=g.w;return z[j*W+i]*(1-u)*(1-v)+z[j*W+i+1]*u*(1-v)+z[(j+1)*W+i]*(1-u)*v+z[(j+1)*W+i+1]*u*v}

function plan(cv,g,sea){
  const[x,W,H]=fit(cv);
  const sc=Math.max(W/g.w,H/g.h),ox=(W-g.w*sc)/2,oy=(H-g.h*sc)/2;
  x.drawImage(raster(g,sea),ox,oy,g.w*sc,g.h*sc);
  const draw=(lv,col,lw)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(const[a,b]of iso(g,lv)){x.moveTo(ox+(a[0]+.5)*sc,oy+(a[1]+.5)*sc);x.lineTo(ox+(b[0]+.5)*sc,oy+(b[1]+.5)*sc)}x.stroke()};
  for(let l=10;l<250;l+=10)draw(l+sea,'rgba(241,239,232,.34)',.7);
  for(let l=-2;l>-14;l-=2)draw(l+sea,'rgba(20,194,176,.22)',.6);
  draw(sea+.01,C.tide,2.5);
}
function corridor(cv,arr,p=1){
  const[x,W,H]=fit(cv);
  const base=H*(1-.252),top=H*.46,mx=Math.max(...arr),mn=Math.min(0,...arr);
  const up=(base-top)/mx,dn=Math.min((H-base-8)/(-mn||1),up*.6);
  const Y=v=>v>=0?base-v*up:base-v*dn,X=i=>i/(arr.length-1)*W;
  x.clearRect(0,0,W,H);x.fillStyle=C.abyss;x.fillRect(0,base,W,H-base);
  const n=Math.max(1,Math.round(p*(arr.length-1)));
  x.beginPath();x.moveTo(0,H);for(let i=0;i<=n;i++)x.lineTo(X(i),Y(arr[i]));x.lineTo(X(n),H);x.closePath();x.fillStyle='#0d242b';x.fill();
  x.strokeStyle='rgba(241,239,232,.85)';x.lineWidth=1.4;x.beginPath();for(let i=0;i<=n;i++)i?x.lineTo(X(i),Y(arr[i])):x.moveTo(X(i),Y(arr[i]));x.stroke();
  x.strokeStyle='rgba(241,239,232,.12)';x.beginPath();for(let i=n;i<arr.length;i++)i>n?x.lineTo(X(i),Y(arr[i])):x.moveTo(X(i),Y(arr[i]));x.stroke();
  x.fillStyle=C.tide;x.fillRect(0,base-1.5,W,3);
  const l=Math.max(40,W*.07);x.fillStyle=C.signal;x.fillRect(0,Y(2355)-1.5,l,3);
  x.fillStyle=C.chalk;x.beginPath();x.arc(X(n),Math.min(Y(arr[n]),base),5,0,7);x.fill();
  x.strokeStyle='rgba(241,239,232,.35)';x.setLineDash([3,4]);x.beginPath();x.moveTo(X(n),0);x.lineTo(X(n),H);x.stroke();x.setLineDash([]);
}
function drawAll(sea){if(!D)return;cp=-1;corrGo();plan($('plan'),D.dubai,sea)}

/* tide: only while the coast is on screen */
let sea=0,last=0,t0=performance.now(),vis=false;
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!reduce)requestAnimationFrame(tide)}).observe($('coast'));
function tide(now){if(!vis||!D)return;if(now-last>160){last=now;sea=Math.sin((now-t0)/4000)*2;plan($('plan'),D.dubai,sea)}requestAnimationFrame(tide)}

const ro=new ResizeObserver(()=>drawAll(sea));
fetch('assets/data/gulf.json').then(r=>r.json()).then(j=>{D=j;$('k0').textContent=Math.round(elevAt(0));drawAll(0);gauge();ro.observe(document.body);if(vis&&!reduce)requestAnimationFrame(tide)});
document.fonts&&document.fonts.ready.then(()=>drawAll(sea));

/* sister: lines draw in */
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in-view')),{threshold:.35}).observe(document.querySelector('.sister'));

/* split-flap crew board */
const AB='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789+/';
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();if(reduce)return;
  document.querySelectorAll('.f[data-c]').forEach((f,i)=>{const c=f.dataset.c;let k=0;const n=6+(i%9)+Math.floor(i/14)*2;
    const t=setInterval(()=>{f.textContent=++k>=n?c:AB[(Math.random()*AB.length)|0];if(k>=n)clearInterval(t)},55)})
}),{threshold:.3}).observe($('rowsb'));

/* city clocks */
const cities=[['Dubai','Asia/Dubai'],['Hamburg','Europe/Berlin'],['Addis Ababa','Africa/Addis_Ababa']];
$('clocks').innerHTML=cities.map((c,i)=>`<div><small>${c[0]}</small><b id="ck${i}">--:--</b></div>`).join('');
function clocks(){const d=new Date();cities.forEach((c,i)=>{$('ck'+i).textContent=d.toLocaleTimeString('en-GB',{timeZone:c[1],hour:'2-digit',minute:'2-digit',second:'2-digit'})})}
clocks();setInterval(clocks,1000);

/* scroll loop */
let tk2=false;
function onScroll(){if(tk2)return;tk2=true;requestAnimationFrame(()=>{tk2=false;gauge();kin();walkGo();corrGo()})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(reduce)document.getElementById('rip')?.remove();
}
