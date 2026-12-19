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
const pinsD=[
  ['JBR beach',25.078,55.133,[['v01','Waterline','Linus Nylund']]],
  ['Jumeirah',25.205,55.238,[['v11','Lifeguard tower','Aleksandr Artiushenko']]],
  ['Old Dubai',25.2637,55.2972,[['v05','Wind tower, Al Fahidi','Rushikesh Patil'],['v04','Dubai Creek','Nick Fewings'],['v03','Abra station','Karthik Thoguluva']]],
  ['Deira',25.287,55.333,[['v07','Street at night','Mubaris Nendukanni'],['v08','Dallah','yaz00ne alani']]],
  ['Al Qudra',24.83,55.37,[['v10','Dunes and ghaf','m_oros']]],
  ['Desert road',24.95,55.55,[['v02','Sand over road','Eslam Tawakol']]]
];
const citiesD=[
  {k:'dubai',n:'Dubai',r:'Creative hub',d:'Creative direction, social and digital, the client side. Where the work is pitched, shaped and launched.',c:'25.20°N 55.27°E',e:'5 m',tz:'Asia/Dubai',lv:0,step:10,col:'tide'},
  {k:'addis',n:'Addis Ababa',r:'Delivery engine',d:'Production, web and engineering, design at scale. Home of Studio 2355, our sister studio.',c:'9.03°N 38.74°E',e:'2,355 m',tz:'Africa/Addis_Ababa',lv:2355,step:50,col:'signal'},
  {k:'hamburg',n:'Hamburg',r:'Strategic backbone',d:'Strategy, research and planning. European rigour on every brief, before a single pixel moves.',c:'53.55°N 9.99°E',e:'6 m',tz:'Europe/Berlin',lv:1,step:5,col:'tide'}
];
const BENCH=['Film and photography','Motion and 3D','Naming and copy','Strategy and research','Product and UX','Front-end engineering','Back end and data','Sound and music','Illustration','Type design','Arabic and localisation','Print and production','Objects and packaging','Spatial and retail','PR and culture','Government relations','Performance media','CRM and lifecycle','Editorial and content','AI pipelines','Events and activation','Interiors','Board and investor decks','Executive search'];
$('disc').innerHTML=disc.map(d=>`<div class="d"><p class="desc"><b>${d[1]}</b>${d[2]}</p><div class="word">${d[0]}</div><div class="refl" aria-hidden="true">${d[0]}</div><i class="ln"></i></div>`).join('');
$('cgrid').innerHTML=citiesD.map((c,i)=>`<article class="city"><canvas id="cm${i}" aria-label="Contour map of ${c.n}"></canvas><div class="cbody"><p class="mono kicker">${c.c} // ${c.e}</p><h3>${c.n}</h3><p class="role">${c.r}</p><p>${c.d}</p><p class="mono clock"><span>Local time</span><b id="ck${i}">--:--</b></p></div></article>`).join('');
$('bench').innerHTML=BENCH.map(b=>`<div><b>${b}</b><span class="mono">On call</span></div>`).join('');
$('benchN').textContent=`${BENCH.length-4}+`;
{const cells=[...document.querySelectorAll('#bench div')];let on=[];if(!reduce)setInterval(()=>{const r=(Math.random()*cells.length)|0;on.push(r);if(on.length>4){const o=on.shift();cells[o].classList.remove('on');cells[o].lastChild.textContent='On call'}cells[r].classList.add('on');cells[r].lastChild.textContent='On a brief'},700)}
$('pins').innerHTML=pinsD.map((p,i)=>`<button type="button" class="mp" data-i="${i}" aria-label="${p[0]}: ${p[3].map(f=>f[1]).join(', ')}"><i></i><span class="mono">${p[0]}</span></button>`).join('');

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

function plan(cv,g,sea,o={}){
  const[x,W,H]=fit(cv);
  const sc=Math.max(W/g.w,H/g.h),ox=(W-g.w*sc)/2,oy=(H-g.h*sc)/2;
  x.drawImage(raster(g,sea),ox,oy,g.w*sc,g.h*sc);
  const draw=(lv,col,lw)=>{x.strokeStyle=col;x.lineWidth=lw;x.beginPath();for(const[a,b]of iso(g,lv)){x.moveTo(ox+(a[0]+.5)*sc,oy+(a[1]+.5)*sc);x.lineTo(ox+(b[0]+.5)*sc,oy+(b[1]+.5)*sc)}x.stroke()};
  const st=o.step||10,lv=o.lv??0;let mx=0,mn=0;for(const v of g.z){if(v>mx)mx=v;if(v<mn)mn=v}
  for(let l=Math.ceil(Math.max(0,mn)/st)*st+st;l<mx;l+=st)draw(l+sea,'rgba(241,239,232,.34)',.7);
  for(let l=-2;l>Math.max(-14,mn);l-=2)draw(l+sea,'rgba(20,194,176,.22)',.6);
  draw(lv+sea+.01,o.col||C.tide,o.lw||2.5);
  return{ox,oy,sc};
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
let PT=null;
function placePins(){if(!PT||!D)return;const g=D.dubai,[n,w,s,e]=g.bbox;document.querySelectorAll('.mp').forEach(b=>{const p=pinsD[+b.dataset.i];const gx=(p[2]-w)/(e-w)*(g.w-1)+.5,gy=(n-p[1])/(n-s)*(g.h-1)+.5;b.style.left=(PT.ox+gx*PT.sc)+'px';b.style.top=(PT.oy+gy*PT.sc)+'px'})}
function drawCities(){citiesD.forEach((c,i)=>{const g=D[c.k];if(g)plan($('cm'+i),g,0,{lv:c.lv,step:c.step,col:C[c.col],lw:2})})}
function drawAll(sea){if(!D)return;cp=-1;corrGo();PT=plan($('plan'),D.dubai,sea);placePins();drawCities()}

/* tide: only while the coast is on screen */
let sea=0,last=0,t0=performance.now(),vis=false;
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!reduce)requestAnimationFrame(tide)}).observe($('notes'));
function tide(now){if(!vis||!D)return;if(now-last>160){last=now;sea=Math.sin((now-t0)/4000)*2;PT=plan($('plan'),D.dubai,sea)}requestAnimationFrame(tide)}

const ro=new ResizeObserver(()=>drawAll(sea));
fetch('assets/data/gulf.json').then(r=>r.json()).then(j=>{D=j;$('k0').textContent=Math.round(elevAt(0));drawAll(0);gauge();ro.observe(document.body);if(vis&&!reduce)requestAnimationFrame(tide)});
document.fonts&&document.fonts.ready.then(()=>drawAll(sea));

/* sister: lines draw in */
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in-view')),{threshold:.35}).observe(document.querySelector('.sister'));

/* map pins */
const peek=$('peek'),map=$('map');
function show(i,btn){const p=pinsD[i];peek.style.setProperty('--n',p[3].length);
  peek.innerHTML=`<div class="pk">${p[3].map(f=>`<img src="assets/img/${f[0]}.jpg" alt="${f[1]}">`).join('')}</div><figcaption class="mono">${p[0]} // ${p[3].map(f=>`${f[1]}, ${f[2]}`).join(' // ')} // Unsplash</figcaption>`;
  const r=btn.getBoundingClientRect(),m=map.getBoundingClientRect();const x=r.left-m.left,y=r.top-m.top;
  peek.style.left=Math.min(m.width-peek.offsetWidth-8,Math.max(8,x+(x>m.width/2?-peek.offsetWidth-18:18)))+'px';
  peek.style.top=Math.min(m.height-peek.offsetHeight-8,Math.max(8,y-peek.offsetHeight/2))+'px';
  peek.classList.add('on');document.querySelectorAll('.mp').forEach(b=>b.classList.toggle('on',b===btn))}
document.querySelectorAll('.mp').forEach(b=>{const i=+b.dataset.i;b.addEventListener('mouseenter',()=>show(i,b));b.addEventListener('focus',()=>show(i,b));b.addEventListener('click',()=>show(i,b))});
map.addEventListener('mouseleave',()=>{peek.classList.remove('on');document.querySelectorAll('.mp').forEach(b=>b.classList.remove('on'))});

/* city clocks */
function clocks(){const d=new Date();citiesD.forEach((c,i)=>{$('ck'+i).textContent=d.toLocaleTimeString('en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',second:'2-digit'})})}
clocks();setInterval(clocks,1000);

/* scroll loop */
let tk2=false;
function onScroll(){if(tk2)return;tk2=true;requestAnimationFrame(()=>{tk2=false;gauge();kin();corrGo()})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(reduce)document.getElementById('rip')?.remove();
}
