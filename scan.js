/* Сканер QR-кода внутри приложения и установка на телефон */
(function(){
"use strict";
const W=window;let C=null,lib=null;
const load=()=>W.jsQR?Promise.resolve():lib||(lib=new Promise((ok,no)=>{const s=document.createElement('script');s.src='jsqr.js';s.onload=ok;s.onerror=()=>{lib=null;no(new Error('net'))};document.head.append(s)}));
/* принимаем только коды нашего сайта; чужие ссылки не открываем */
function codeOf(t){t=String(t||'').trim();let m=t.match(/#s-([A-Za-z0-9]{6})$/)||t.match(/[?&]code=([A-Za-z0-9]{6})(?:$|&)/);if(m){try{const u=new URL(t);if(u.host!==location.host)return ''}catch(e){return ''}return m[1].toUpperCase()}return /^[A-Z0-9]{6}$/.test(t)?t:''}
const q=s=>C&&C.root.querySelector(s),say=(t,bad)=>{const e=q('#qrM');if(e&&e.textContent!==t){e.textContent=t;e.classList.toggle('bad',!!bad)}};
async function open(){if(C)return;const root=document.createElement('div');root.className='qrs';root.setAttribute('role','dialog');root.setAttribute('aria-label','Сканер QR-кода');
 root.innerHTML=`<video playsinline muted autoplay></video><div class="qrs-f" aria-hidden="true"><i></i></div><header><h2>Наведи на QR-код</h2><button class="btn" data-q="x">Закрыть</button></header><footer><p id="qrM" role="status">Включаем камеру</p><div><button class="btn" data-q="photo">Выбрать фото с кодом</button><button class="btn" data-q="code">Ввести код</button></div><input type="file" accept="image/*" hidden></footer>`;
 document.body.append(root);document.body.style.overflow='hidden';const c=C={root,cv:document.createElement('canvas')};
 root.onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const k=b.dataset.q;if(k==='x')close();if(k==='photo')root.querySelector('input').click();if(k==='code'){close();if(!(me&&me.role==='student')||!J)jReset();window._ja='';go('join')}};
 root.querySelector('input').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)photo(f)};
 const L=load().catch(()=>{});if(!navigator.mediaDevices){say('В этом браузере нет доступа к камере. Выбери фото или введи код.',true);return}
 let s;try{s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}})}catch(e){if(C===c)say(e.name==='NotAllowedError'?'Камера запрещена. Разреши её в настройках или введи код.':'Камера занята или не найдена. Введи код с доски.',true);return}
 if(C!==c){s.getTracks().forEach(t=>t.stop());return}c.s=s;const v=q('video');v.srcObject=s;v.play().catch(()=>{});say('Держи код внутри рамки');
 try{if('BarcodeDetector' in W&&(await BarcodeDetector.getSupportedFormats()).includes('qr_code'))c.det=new BarcodeDetector({formats:['qr_code']})}catch(e){}
 await L;tick()}
async function read(src,w,h){const c=C;if(!c)return '';if(c.det){try{const r=await c.det.detect(src);if(r.length)return r[0].rawValue}catch(e){}}if(!W.jsQR)return '';
 const k=Math.min(1,900/Math.max(w,h)),x=c.cv;x.width=Math.round(w*k);x.height=Math.round(h*k);const g=x.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,x.width,x.height);const r=jsQR(g.getImageData(0,0,x.width,x.height).data,x.width,x.height,{inversionAttempts:'dontInvert'});return r?r.data:''}
async function tick(){const c=C;if(!c)return;const v=q('video');if(v.videoWidth&&!document.hidden){const t=await read(v,v.videoWidth,v.videoHeight);if(C!==c)return;if(t&&got(t))return}c.t=setTimeout(tick,180)}
function got(t){const k=codeOf(t);if(!k){say('Это другой QR-код. Нужен код с доски учителя.',true);return false}try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}close();enter(k);return true}
function photo(f){const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>say('Это не картинка',true);i.onload=async()=>{await load().catch(()=>{});const t=await read(i,i.width,i.height);URL.revokeObjectURL(u);if(!C)return;if(!t)say('На фото код не виден. Попробуй ещё раз.',true);else got(t)};i.src=u}
function enter(k){jReset();W._ja=k;if(me&&me.role!=='student'){J={st:'form',code:k,err:''};go('join')}else{J={st:'form',code:k,err:''};go('s-'+k)}setTimeout(()=>{const i=$('#jCode');if(i){i.value=k;A['j-find']()}},150)}
function close(){const c=C;if(!c)return;C=null;clearTimeout(c.t);c.s&&c.s.getTracks().forEach(t=>t.stop());c.root.remove();document.body.style.overflow=''}
W.SCAN={open,codeOf};A['qr-scan']=()=>open();document.addEventListener('keydown',e=>{if(C&&e.key==='Escape')close()});W.addEventListener('pagehide',close);
W.qrIcon='<svg class="ic" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 8h3v3H8zM14 8h2v2h-2zM8 14h2v2H8zM14 14h2v2h-2z"/></svg>';

/* ---------- установка на телефон ---------- */
let P=null;const inst=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true,ios=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),mob=()=>ios()||/Android/.test(navigator.userAgent);
W.addEventListener('beforeinstallprompt',e=>{e.preventDefault();P=e;if(typeof softRender==='function')softRender()});W.addEventListener('appinstalled',()=>{P=null;toast('Приложение установлено');render()});
W.instBtn=(cls)=>inst()||W.DEMO||!(P||mob())?'':`<button type="button" class="${cls||'btn ghost'}" data-a="app-inst"><img src="logo.png" alt="" width="26" height="26">Установить приложение</button>`;
A['app-inst']=async()=>{if(P){const e=P;P=null;e.prompt();await e.userChoice.catch(()=>{});return render()}
 const L=ios()?['Открой этот сайт в Safari','Нажми «Поделиться»: квадрат со стрелкой вверх','Выбери «На экран „Домой“»','Нажми «Добавить». Герб школы появится на экране телефона']:['Открой этот сайт в Chrome','Нажми три точки справа вверху','Выбери «Установить приложение» или «Добавить на главный экран»','Подтверди. Герб школы появится на экране телефона'];
 openModal(`<div class="ins"><img src="icon-192.png" alt="Герб Diplomat International School" width="84" height="84"><h2>Приложение Diplomat</h2><ol>${L.map(x=>`<li>${x}</li>`).join('')}</ol><button class="btn pri big" data-a="close">Понятно</button></div>`)};
})();
