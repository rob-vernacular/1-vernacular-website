{
const C={carbon:'#121212',chalk:'#F1EFE8',tide:'#14C2B0',deep:'#0A3440',abyss:'#061A21',signal:'#FF5A1F',steel:'#8A8F98'};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=id=>document.getElementById(id);
let D=null;
const WALK=[199.3,202.1,209.4,221.4,221.9,218.3,208.0,204.1,203.1,198.3,192.3,188.8,185.9,184.2,184.0,183.3,183.6,185.3,190.9,188.5,182.6,175.9,175.3,178.9,182.2,184.0,184.0,180.4,174.0,169.1,165.1,162.5,160.3,160.3,160.1,159.6,157.3,156.2,155.0,153.8,152.2,150.1,147.9,147.4,150.9,156.0,152.6,143.7,136.6,131.5,129.3,129.3,128.8,127.0,127.3,127.9,127.1,127.9,131.2,136.9,141.7,143.2,139.3,130.8,121.5,117.3,115.7,113.5,112.0,112.7,112.6,110.0,107.8,107.1,105.9,104.0,101.5,100.5,100.3,99.6,96.9,95.1,93.1,89.5,85.3,83.4,80.2,76.0,73.5,72.3,71.1,70.0,70.5,70.4,69.1,70.6,71.0,67.0,62.5,60.2,59.5,59.1,58.0,57.9,56.7,56.0,55.2,57.7,59.0,54.4,50.5,47.5,46.3,45.3,45.8,45.8,45.4,44.8,43.8,42.5,44.0,47.4,42.3,36.7,35.3,34.1,33.7,33.6,32.0,32.3,35.5,37.4,33.1,30.5,27.7,25.6,23.4,23.4,23.9,25.9,26.1,26.1,25.5,24.4,25.2,26.0,22.1,15.0,12.1,10.8,12.4,12.3,11.3,10.5,10.6,12.8,13.4,14.1,13.8,13.0,8.4,4.8,3.3,3.2,1.9,0.3,0,0,3.2,6.7,5.3,0.6,1.8,3.7,3.0,5.0,6.1,5.0,3.6,2.9,1.2,0,0,1.1,3.0,4.3,3.7,3.1,1.1,0,0,0,0,0,0,0,0,0,0,0,0];
const PROF=[2648,2864,2846,2859,2869,2818,2894,2755,2706,2679,2646,2675,2693,2714,2747,2685,2579,2431,2276,2280,2570,2651,2849,2732,2474,2117,1588,1370,1655,1589,1479,1486,1398,1231,1031,855,796,691,613,580,569,562,639,713,774,751,710,651,618,578,522,484,452,429,447,439,582,847,792,821,537,335,348,356,367,383,372,622,670,546,464,208,573,493,449,389,394,314,365,438,384,286,476,679,613,606,658,538,554,483,394,313,191,92,31,2,3,5,-6,-19,-32,-18,-97,-212,-74,-34,-38,-29,-11,8,30,46,69,104,142,196,587,594,504,622,816,944,981,1141,1329,1183,1277,1332,1262,1367,1749,2310,2175,1980,2330,2476,2445,2371,2386,2513,2505,2277,2129,2084,1842,1877,1992,1890,1779,1786,2063,1623,1541,1408,1176,1189,1221,1199,1106,1088,1060,1035,1023,1011,998,986,975,971,960,985,1006,984,997,1018,1020,1003,980,965,972,978,976,986,1018,1040,1036,1011,981,963,950,933,917,901,878,855,835,823,817,823,815,808,795,785,777,794,813,829,820,796,780,765,751,737,725,713,701,687,673,657,642,626,618,609,598,587,576,564,553,543,537,525,516,506,496,487,477,467,458,456,448,440,432,424,416,409,401,395,388,381,374,368,359,353,351,348,345,343,339,335,330,326,322,315,311,308,303,300,295,291,286,283,277,271,270,267,263,259,255,251,246,242,238,234,229,226,222,219,215,210,206,204,200,195,191,187,179,179,176,169,164,160,156,152,148,145,143,139,134,131,130,125,119,114,112,110,107,105,103,101,100,97,98,99,99,98,97,98,98,100,100,102,102,101,100,101,102,106,109,111,115,118,122,127,129,133,136,139,141,143,144,144,147,149,149,149,148,147,145,140,134,129,119,112,103,94,81,64,44,24,11,5,4,3,4,4,3,0,0,-2,-2,2,-1,-5,-2,-2,2,6,15,12,12,20,19,13,13,8,-1,-2,-3,-3,-1,3];

/* content */
const disc=[
  ['BRAND','Names, identities and the story underneath.','Built in the Gulf, sound anywhere.'],
  ['STRATEGY','Where to play, what to say, who to say it to first.','Market entry with the culture already in the plan.'],
  ['GROWTH','Performance, paid media and CRM, judged on revenue.','Creative that has to sell, tested in market.'],
  ['SOCIAL','Always on, in the dialect people actually type.','Made by people who live here.'],
  ['BUILD','Web, apps and product, engineered in Addis.','Built by our sister studio. One team accountable.'],
  ['CULTURE','Ramadan rhythm, majlis manners, the unwritten rules.','We write them down before you launch.']
];
const placesD=[
  ['Desert road',133,'24.95°N 55.55°E','v02','Sand over road','Eslam Tawakol'],
  ['Al Qudra',98,'24.83°N 55.37°E','v10','Dunes and ghaf','m_oros'],
  ['Al Fahidi',10,'25.26°N 55.30°E','v05','Wind tower','Rushikesh Patil'],
  ['The Creek',6,'25.26°N 55.31°E','v04','Dubai Creek','Nick Fewings'],
  ['Deira',5,'25.29°N 55.33°E','v07','Street at night','Mubaris Nendukanni'],
  ['Coffee',5,'25.27°N 55.30°E','v08','Dallah','yaz00ne alani'],
  ['Abra',2,'25.26°N 55.30°E','v03','Abra station','Karthik Thoguluva'],
  ['Jumeirah',1,'25.21°N 55.24°E','v11','Lifeguard tower','Aleksandr Artiushenko'],
  ['The water',0,'25.08°N 55.13°E','v01','Waterline','Linus Nylund']
];
const citiesD=[
  {k:'dubai',n:'Dubai',r:'Creative hub',d:'Creative direction, social and digital, the client side. Where the work is pitched, shaped and launched.',c:'25.20°N 55.27°E',e:'5 m',tz:'Asia/Dubai',lv:0,step:10,col:'tide'},
  {k:'addis',n:'Addis Ababa',r:'Delivery engine',d:'Production, web and engineering, design at scale. Home of Studio 2355, our sister studio.',c:'9.03°N 38.74°E',e:'2,355 m',tz:'Africa/Addis_Ababa',lv:2355,step:50,col:'signal'},
  {k:'hamburg',n:'Hamburg',r:'Strategic backbone',d:'Strategy, research and planning. European rigour on every brief, before a single pixel moves.',c:'53.55°N 9.99°E',e:'6 m',tz:'Europe/Berlin',lv:1,step:5,col:'tide'}
];
const BENCH=['Film and photography','Motion and 3D','Naming and copy','Strategy and research','Product and UX','Front-end engineering','Back end and data','Sound and music','Illustration','Type design','Arabic and localisation','Print and production','Objects and packaging','Spatial and retail','PR and culture','Government relations','Performance media','CRM and lifecycle','Editorial and content','AI pipelines','Events and activation','Interiors','Board and investor decks','Executive search'];
$('benchN').textContent=`${BENCH.length-4}+`;
{const cells=[...document.querySelectorAll('#bench div')];let on=[];if(!reduce)setInterval(()=>{const r=(Math.random()*cells.length)|0;on.push(r);if(on.length>4){const o=on.shift();cells[o].classList.remove('on');cells[o].lastChild.textContent='On call'}cells[r].classList.add('on');cells[r].lastChild.textContent='On a brief'},700)}

/* kinetic: discipline words slide and breathe with scroll */
const rowsD=[...document.querySelectorAll('.d')];
function kin(){
  const vh=innerHeight;
  rowsD.forEach((r,i)=>{
    const b=r.getBoundingClientRect();const p=Math.max(-1,Math.min(1,(b.top+b.height/2-vh/2)/(vh/2)));
    const dir=i%2?-1:1;
    r.style.setProperty('--x',(reduce?0:p*dir*innerWidth*.18).toFixed(1)+'px');
    r.style.setProperty('--w',(reduce?125:125-Math.abs(p)*55).toFixed(1));
    r.style.setProperty('--py',(reduce?0:p).toFixed(3));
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
  corridor($('corr'),PROF,p);
  $('rkm').textContent=Math.round(p*2500).toLocaleString('en');
  const prof=PROF;const v=prof[Math.min(prof.length-1,Math.round(p*(prof.length-1)))];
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
    const f=Math.min(1,p)*200,i=Math.min(199,Math.floor(f));return WALK[i]+(WALK[i+1]-WALK[i])*(f-i);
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
  const base=H*(1-.252),top=H*.42,mx=Math.max(...arr),mn=Math.min(0,...arr);
  const up=(base-top)/mx,dn=Math.min((H-base-8)/(-mn||1),up*.6);
  const Y=v=>v>=0?base-v*up:base-v*dn,X=i=>i/(arr.length-1)*W;
  x.clearRect(0,0,W,H);x.fillStyle=C.abyss;x.fillRect(0,base,W,H-base);
  const n=Math.max(1,Math.round(p*(arr.length-1))),tx=X(n),ty=Y(arr[n]);
  /* ghost: dotted, so the route ahead reads as not yet walked */
  x.strokeStyle='rgba(241,239,232,.22)';x.lineWidth=1;x.setLineDash([2,6]);x.beginPath();for(let i=n;i<arr.length;i++)i>n?x.lineTo(X(i),Y(arr[i])):x.moveTo(X(i),Y(arr[i]));x.stroke();x.setLineDash([]);
  /* walked ground: filled, orange high, tide low */
  const gr=x.createLinearGradient(0,Y(mx),0,base);gr.addColorStop(0,'rgba(255,90,31,.55)');gr.addColorStop(.55,'rgba(255,90,31,.12)');gr.addColorStop(1,'rgba(20,194,176,.18)');
  x.beginPath();x.moveTo(0,base);for(let i=0;i<=n;i++)x.lineTo(X(i),Math.min(Y(arr[i]),base));x.lineTo(tx,base);x.closePath();x.fillStyle=gr;x.fill();
  x.strokeStyle=C.chalk;x.lineWidth=3;x.lineJoin='round';x.beginPath();for(let i=0;i<=n;i++)i?x.lineTo(X(i),Y(arr[i])):x.moveTo(X(i),Y(arr[i]));x.stroke();
  x.fillStyle=C.tide;x.fillRect(0,base-1.5,W,3);
  const l=Math.max(40,W*.07);x.fillStyle=C.signal;x.fillRect(0,Y(2355)-1.5,l,3);
  /* walker: drop line to the waterline, ring, live height tag */
  const my=Math.min(ty,base);
  x.strokeStyle='rgba(241,239,232,.6)';x.lineWidth=1;x.beginPath();x.moveTo(tx,my);x.lineTo(tx,base);x.stroke();
  x.fillStyle=C.carbon;x.beginPath();x.arc(tx,my,9,0,7);x.fill();x.strokeStyle=C.chalk;x.lineWidth=3;x.stroke();
  x.fillStyle=p>.985?C.tide:C.chalk;x.beginPath();x.arc(tx,my,3.5,0,7);x.fill();
  const v=p>.985?0:Math.max(0,Math.round(p<.03?2355:arr[n]));const t=v.toLocaleString('en')+' m';
  x.font='500 14px "IBM Plex Mono",monospace';const tw=x.measureText(t).width+14,lx=Math.min(W-tw-4,Math.max(4,tx-tw/2)),ly=Math.max(8,my-40);
  x.fillStyle=C.chalk;x.fillRect(lx,ly,tw,24);x.fillStyle=C.carbon;x.fillText(t,lx+7,ly+17);
}
function drawCities(){citiesD.forEach((c,i)=>{const g=D[c.k];if(g)plan($('cm'+i),g,0,{lv:c.lv,step:c.step,col:C[c.col],lw:2})})}
function drawAll(){cp=-1;corrGo();if(D)drawCities()}

const ro=new ResizeObserver(()=>drawAll());
ro.observe(document.body);
/* city contours: load the ground only when the cities come near */
new IntersectionObserver((es,o)=>{if(!es[0].isIntersecting)return;o.disconnect();fetch('assets/data/cities.json').then(r=>r.json()).then(j=>{D=j;drawCities()})},{rootMargin:'1200px 0px'}).observe($('crew'));
document.fonts&&document.fonts.ready.then(()=>drawAll());

/* sister: lines draw in */
new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in-view')),{threshold:.35}).observe(document.querySelector('.sister'));

/* places: the photo follows the cursor */
const fol=$('follow'),fimg=$('fimg'),fcap=$('fcap'),pl=$('plist');
const hover=matchMedia('(hover:hover) and (pointer:fine)').matches;
let fx=0,fy=0,tx2=0,ty2=0,cur=-1,fr=0;
function pick(i){if(i===cur)return;cur=i;const p=placesD[i];
  const im=new Image();im.src=`assets/img/${p[3]}-900.webp`;im.alt='';fimg.appendChild(im);requestAnimationFrame(()=>im.classList.add('in'));
  while(fimg.children.length>2)fimg.firstChild.remove();
  fcap.textContent=`${p[4]} // ${p[5]} // Unsplash`;
  pl.querySelectorAll('li').forEach(li=>li.classList.toggle('on',+li.dataset.i===i));fol.classList.add('on');pl.classList.add('act')}
function off(){cur=-1;fol.classList.remove('on');pl.classList.remove('act');pl.querySelectorAll('li').forEach(li=>li.classList.remove('on'))}
function follow(){fx+=(tx2-fx)*.18;fy+=(ty2-fy)*.18;const r=(tx2-fx)*.04;fol.style.transform=`translate3d(${fx}px,${fy}px,0) rotate(${Math.max(-6,Math.min(6,r))}deg)`;fr=fol.classList.contains('on')?requestAnimationFrame(follow):0}
if(hover){
  pl.addEventListener('mousemove',e=>{tx2=e.clientX+28;ty2=e.clientY-fol.offsetHeight/2;if(tx2+fol.offsetWidth>innerWidth-70)tx2=e.clientX-fol.offsetWidth-28;const li=e.target.closest('li');if(li){if(cur<0){fx=tx2;fy=ty2}pick(+li.dataset.i);if(!fr)fr=requestAnimationFrame(follow)}});
  pl.addEventListener('mouseleave',off);
  pl.querySelectorAll('li').forEach(li=>li.addEventListener('focus',()=>{const r=li.getBoundingClientRect();tx2=fx=Math.min(innerWidth-fol.offsetWidth-80,r.left+r.width*.55);ty2=fy=r.top+r.height/2-fol.offsetHeight/2;pick(+li.dataset.i);if(!fr)fr=requestAnimationFrame(follow)}));
  pl.addEventListener('focusout',e=>{if(!pl.contains(e.relatedTarget))off()});
  addEventListener('scroll',()=>{if(cur>=0&&!pl.matches(':hover'))off()},{passive:true});
}

/* city clocks */
function clocks(){const d=new Date();citiesD.forEach((c,i)=>{$('ck'+i).textContent=d.toLocaleTimeString('en-GB',{timeZone:c.tz,hour:'2-digit',minute:'2-digit',second:'2-digit'})})}
clocks();setInterval(clocks,1000);

/* hero: frames crossfade, slow push in */
{const fr=[...document.querySelectorAll('#frames img')],no=$('fno'),sub=$('fsub'),cr=$('fcr'),bar=$('fbar');let i=0,t=null,heroOn=true;
 const go=k=>{fr[i].classList.remove('on');i=(k+fr.length)%fr.length;const f=fr[i];f.loading='eager';f.classList.add('on');no.textContent=`Frame ${String(i+1).padStart(2,'0')} / ${String(fr.length).padStart(2,'0')}`;sub.textContent=f.alt.split(',')[0];cr.textContent=f.dataset.cr;bar.style.animation='none';bar.offsetWidth;bar.style.animation=''};
 const run=()=>{clearInterval(t);if(!reduce&&heroOn)t=setInterval(()=>go(i+1),6000)};
 new IntersectionObserver(es=>{heroOn=es[0].isIntersecting;$('home').classList.toggle('paused',!heroOn);run()}).observe($('home'));
 sub.textContent=fr[0].alt.split(',')[0];if(reduce)bar.style.animation='none';
 setTimeout(()=>fr.forEach(f=>f.loading='eager'),2500)}

/* the machine: brief in, Gulf out */
{const btns=[...document.querySelectorAll('#mlist button')],m1=$('m1'),m2=$('m2'),m3=$('m3'),loss=$('mloss'),bar=$('mbar'),cv=$('mwave'),pn=$('mpanel');
 const G='ABCDEFGHIJKLMNOPQRSTUVWXYZ/\\_=+<>';let cur=0,auto=true,seen=false,timers=[],amp=0,ampT=0,raf=0,lossV=0;
 const later=(f,ms)=>timers.push(setTimeout(f,ms));
 function scr(el,txt,dur){if(reduce){el.textContent=txt;return}const t0=performance.now();const tick=now=>{const k=Math.min(1,(now-t0)/dur),n=Math.floor(txt.length*k);let o=txt.slice(0,n);for(let j=n;j<Math.min(txt.length,n+14);j++)o+=txt[j]===' '?' ':G[(Math.random()*G.length)|0];el.textContent=o;if(k<1)requestAnimationFrame(tick);else el.textContent=txt};requestAnimationFrame(tick)}
 function count(to,dur){const from=lossV,t0=performance.now();const tick=now=>{const k=Math.min(1,(now-t0)/dur),v=Math.round(from+(to-from)*(1-Math.pow(1-k,3)));lossV=v;loss.textContent=v+'%';bar.style.width=v+'%';bar.classList.toggle('ok',to<10);if(k<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
 function wave(){const[x,W,H]=fit(cv);x.clearRect(0,0,W,H);amp+=(ampT-amp)*.06;const mid=H/2,now=performance.now()/1000;
   x.strokeStyle=amp>.2?'rgba(241,239,232,.85)':C.tide;x.lineWidth=2;x.beginPath();
   for(let px=0;px<=W;px+=3){const n=Math.sin(px*.021+now*3)*.5+Math.sin(px*.067-now*5.3)*.3+Math.sin(px*.13+now*8)*.2;const y=mid+n*amp*H*.42+Math.sin(px*.012+now*1.2)*2;px?x.lineTo(px,y):x.moveTo(px,y)}x.stroke();
   x.fillStyle='#ffffff14';x.fillRect(0,mid,W,1);raf=seen?requestAnimationFrame(wave):0}
 function sel(i,user){timers.forEach(clearTimeout);timers=[];if(user)auto=false;cur=i;const b=btns[i];
   btns.forEach(x=>{x.setAttribute('aria-selected',x===b?'true':'false');x.classList.toggle('on',x===b)});
   pn.classList.remove('s2','s3');pn.classList.add('s1');m2.textContent='';m3.textContent='';
   scr(m1,b.textContent.slice(2).trim(),450);ampT=.15;count(0,300);
   later(()=>{pn.classList.add('s2');scr(m2,b.dataset.hear,650);ampT=1;count(+b.dataset.loss,900)},650);
   later(()=>{pn.classList.add('s3');scr(m3,b.dataset.brief,1100);ampT=.04;count(3,1300)},2300);
   later(()=>{if(auto&&seen)sel((cur+1)%btns.length)},8200)}
 btns.forEach((b,i)=>b.addEventListener('click',()=>sel(i,true)));
 $('mnext').addEventListener('click',()=>sel((cur+1)%btns.length,true));
 new IntersectionObserver(es=>{const was=seen;seen=es[0].isIntersecting;if(seen&&!raf)raf=requestAnimationFrame(wave);if(seen&&!was)sel(cur);if(!seen){timers.forEach(clearTimeout);timers=[]}},{threshold:.35}).observe($('machine'));
 btns[0].classList.add('on')}

/* strip: drifts on its own, drag to scrub */
{const rail=$('srail'),tr=$('strack');tr.insertAdjacentHTML('beforeend',tr.innerHTML.replace(/<img /g,'<img aria-hidden="true" ').replace(/<figure class="sf"/g,'<figure class="sf" aria-hidden="true"'));
 let x=0,v=reduce?0:-.45,drag=false,lx=0,vel=0,half=0,on=false,hov=false,r=0;
 const measure=()=>half=tr.scrollWidth/2;measure();addEventListener('resize',measure);
 const step=()=>{if(!drag){x+=hov?vel*.92:v+vel;vel*=.94}if(half){if(x<-half)x+=half;if(x>0)x-=half}tr.style.transform=`translate3d(${x}px,0,0)`;r=on?requestAnimationFrame(step):0};
 new IntersectionObserver(es=>{on=es[0].isIntersecting;if(on&&!r){measure();r=requestAnimationFrame(step)}}).observe(rail);
 rail.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;vel=0;rail.setPointerCapture(e.pointerId);rail.classList.add('grab')});
 rail.addEventListener('pointermove',e=>{if(!drag)return;const d=e.clientX-lx;lx=e.clientX;x+=d;vel=d});
 const up=()=>{drag=false;rail.classList.remove('grab')};rail.addEventListener('pointerup',up);rail.addEventListener('pointercancel',up);
 rail.addEventListener('mouseenter',()=>hov=true);rail.addEventListener('mouseleave',()=>hov=false);
 rail.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x-=e.deltaX}},{passive:false})}

/* scroll loop */
let tk2=false;
function onScroll(){if(tk2)return;tk2=true;requestAnimationFrame(()=>{tk2=false;gauge();kin();corrGo()})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
if(reduce)document.getElementById('rip')?.remove();
}
