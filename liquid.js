/* Меню «жидкое стекло»: капля едет за пальцем, увеличивает значки и пружинит */
(function(){
const NAVS=[['navs','.side .navs'],['tab','.tabbar'],['u','.u-top nav']],ST={};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let raf=0,last=0,drag=null,handled=0;
const btns=n=>[...n.querySelectorAll('.lq-b>button')];
const box=b=>({x:b.offsetLeft,w:b.offsetWidth});
function mount(key,sel){const n=document.querySelector(sel);if(!n||n._lq||!n.querySelector(':scope>button'))return;n._lq=1;
  const b=document.createElement('div');b.className='lq-b';n.querySelectorAll(':scope>.pill').forEach(x=>x.remove());b.append(...n.childNodes);
  const l=document.createElement('div');l.className='lq-l';l.setAttribute('aria-hidden','true');l.inert=true;
  const c=document.createElement('div');c.className='lq-c';c.innerHTML=b.innerHTML;c.querySelectorAll('button').forEach(x=>{x.removeAttribute('data-a');x.removeAttribute('data-h');x.tabIndex=-1;x.disabled=false;x.setAttribute('aria-current','false')});
  l.append(c);n.append(b,l);n.classList.add('lq');
  n.addEventListener('pointerdown',e=>{if(e.button)return;let s=ST[key];if(!s){const q=box(near(n,local(n,e.clientX)));s=ST[key]={x:q.x,w:q.w,vx:0,vw:0,l:0,vl:0}}handled=0;drag={key,sel,x0:e.clientX,moved:false};s.px=e.clientX;kick()});
  n.addEventListener('click',e=>{if(e.isTrusted&&e.detail>0&&handled&&performance.now()-handled<700){e.stopPropagation();e.preventDefault()}},true);
  n.addEventListener('dragstart',e=>e.preventDefault());
  const on=n.querySelector('.lq-b>button.on');
  if(on&&n.offsetWidth){const t=box(on);if(!ST[key])ST[key]={x:t.x,w:t.w,vx:0,vw:0,l:0,vl:0};draw(key,n)}
  else l.style.opacity=0;kick()}
function near(n,cx){let r=null,d=1e9;btns(n).forEach(b=>{const m=Math.abs(b.offsetLeft+b.offsetWidth/2-cx);if(m<d){d=m;r=b}});return r}
function local(n,px){const b=n.querySelector('.lq-b').getBoundingClientRect();return Math.max(0,Math.min(b.width,px-b.left))}
function draw(key,n){const s=ST[key],b=n.querySelector('.lq-b'),l=n.querySelector('.lq-l'),c=l&&l.firstChild;if(!b||!c)return;
  const H=b.offsetHeight,g=Math.max(0,Math.min(1.15,s.l)),sp=Math.min(1,Math.abs(s.vx)/2200),ex=7*g+16*sp*g,ey=8*g-5*sp*g;
  const L=s.x-ex,W=s.w+ex*2,T=-ey,Hh=H+ey*2,m=1+.15*g;
  l.style.opacity=1;l.style.width=W+'px';l.style.height=Hh+'px';l.style.transform=`translate(${L}px,${T}px)`;l.style.setProperty('--l',Math.min(1,g).toFixed(3));
  c.style.width=b.offsetWidth+'px';c.style.height=H+'px';c.style.transform=`translate(${W/2-m*(s.x+s.w/2)}px,${Hh/2-m*H/2}px) scale(${m})`;
  const a=L+4,z=L+W-4,k=`linear-gradient(90deg,#000 ${a}px,transparent ${a+3}px,transparent ${z-3}px,#000 ${z}px)`;b.style.webkitMaskImage=k;b.style.maskImage=k}
const spr=(s,k,vk,t,K,D,dt)=>{s[vk]+=((t-s[k])*K-s[vk]*D)*dt;s[k]+=s[vk]*dt};
function tick(now){const dt=Math.min(.032,(now-last)/1000||.016);last=now;let live=false;
  for(const [key,sel] of NAVS){const n=document.querySelector(sel);if(!n||!n._lq||!n.offsetWidth)continue;const mine=drag&&drag.key===key,on=n.querySelector('.lq-b>button.on');
    let s=ST[key];if(!s){if(!on)continue;const t=box(on);s=ST[key]={x:t.x,w:t.w,vx:0,vw:0,l:0,vl:0}}
    const bw=n.querySelector('.lq-b').offsetWidth;let t,b;
    if(mine){const cx=local(n,s.px);b=near(n,cx);const q=box(b);t={x:Math.max(0,Math.min(bw-q.w,cx-q.w/2)),w:q.w}}
    else if(s.go&&now<s.go.t&&s.go.i<btns(n).length)t=box(btns(n)[s.go.i]);
    else if(on)t=box(on);else{n.querySelector('.lq-l').style.opacity=0;const q=n.querySelector('.lq-b');q.style.maskImage=q.style.webkitMaskImage='none';delete ST[key];continue}
    const far=Math.abs(t.x-s.x)>9,lift=mine||far?1:0;
    if(calm.matches){s.x=t.x;s.w=t.w;s.l=s.vx=s.vw=s.vl=0}
    else for(let i=0;i<4;i++){const d=dt/4;spr(s,'x','vx',t.x,mine?620:290,mine?40:25,d);spr(s,'w','vw',t.w,320,30,d);spr(s,'l','vl',lift,lift?420:210,lift?30:21,d)}
    if(mine||Math.abs(t.x-s.x)>.3||Math.abs(s.vx)>4||Math.abs(t.w-s.w)>.3||Math.abs(s.l-lift)>.004||Math.abs(s.vl)>.02)live=true;
    else{s.x=t.x;s.w=t.w;s.l=0;s.vx=s.vw=s.vl=0}
    if(s.go&&now<s.go.t)live=true;
    draw(key,n)}
  if(live)raf=requestAnimationFrame(tick);else raf=0}
function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}}
window.addEventListener('pointermove',e=>{if(!drag)return;if(Math.abs(e.clientX-drag.x0)>5)drag.moved=true;if(ST[drag.key])ST[drag.key].px=e.clientX;kick()});
window.addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;const n=document.querySelector(d.sel),s=ST[d.key];kick();if(!n||!n.offsetWidth||!s)return;
  const r=n.getBoundingClientRect();if(!d.moved&&(e.clientY<r.top-30||e.clientY>r.bottom+30))return;
  const b=near(n,local(n,e.clientX)),i=btns(n).indexOf(b);s.go={i,t:performance.now()+350};
  const old=btns(n).findIndex(x=>x.classList.contains('on'));document.documentElement.style.setProperty('--dx',(i>=old?1:-1)*26+'px');handled=performance.now();b.click()});
window.addEventListener('pointercancel',()=>{drag=null;kick()});
const all=()=>NAVS.forEach(x=>mount(...x));
new MutationObserver(all).observe(document.getElementById('app')||document.body,{childList:true,subtree:true});
const re=()=>{for(const k in ST){delete ST[k]}kick()};
window.addEventListener('resize',re);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(re);
all()})();
