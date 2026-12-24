/* Видеоурок: звонок один на один и общая доска. Доска работает, даже если видео не соединилось. */
(function(){
const ICE=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}],COL=['#0F1531','#1557F0','#E5383B','#128A4A','#F2B422'];
let C=null;const el=q=>C&&C.root.querySelector(q),tch=()=>me&&me.role==='teacher';
const CALL=window.CALL={active:false,open,watch:look};
async function open(id){if(C)return;let info={};try{info=(await rpc('sc_calls',{})).find(x=>x.id===id)||{}}catch(e){return toast(e.message,true)}if(!info.id)return toast('Видеоурок не найден',true);
  const root=document.createElement('div');root.className='vc';root.setAttribute('role','dialog');root.setAttribute('aria-label','Видеоурок');document.body.append(root);document.body.style.overflow='hidden';
  C={id,info,root,s:uid(),after:0,first:true,out:[],pc:null,peer:'',ice:[],pend:[],local:null,mic:true,cam:true,st:[],live:{},tool:'pen',col:COL[0],w:3,started:0,view:'both'};CALL.active=true;
  root.innerHTML=`<div class="vc-lobby"><video id="vL0" autoplay playsinline muted></video><div><h2>${esc(info.who.first+' '+info.who.last)}</h2><p>${esc(info.topic||'Видеоурок')}</p><p id="vcMsg">Разрешите доступ к камере и микрофону.</p><div class="vc-b"><button class="btn" data-v="mic">Микрофон</button><button class="btn" data-v="cam">Камера</button></div><div class="vc-b"><button class="btn big" data-v="quit">Не сейчас</button><button class="btn pri big" data-v="enter">Войти в урок</button></div></div></div>`;
  root.addEventListener('click',onClick);await media()}
async function grab(){for(const c of [{audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}},{audio:true}]){try{return await navigator.mediaDevices.getUserMedia(c)}catch(e){C&&(C.err=e.name)}}return null}
/* в урок пускаем только после ответа микрофона: раньше можно было войти без звука и не заметить */
async function media(){const c=C;c.err='';ent('Включаем микрофон…',true);if(!navigator.mediaDevices){ent('Войти без звука');return msg('В этом браузере нет доступа к микрофону. Откройте сайт в Safari или Chrome.')}
  const slow=setTimeout(()=>{if(C===c&&!c.on&&!c.local){msg('Телефон ещё не включил микрофон. Нажмите «Разрешить» в окне браузера. Если окна нет, закройте другие приложения со звонком.');ent('Войти без звука')}},9000);
  const s=await grab();clearTimeout(slow);if(C!==c){s&&s.getTracks().forEach(t=>t.stop());return}
  if(!s){ent('Войти без звука');again();return msg(c.err==='NotAllowedError'?'Микрофон запрещён. Разрешите его в настройках сайта (значок слева от адреса) и нажмите «Попробовать ещё раз».':'Микрофон занят или не найден. Закройте другие звонки и нажмите «Попробовать ещё раз».')}
  use(s);if(c.on)note('');ent('Войти в урок');const v=el('#vL0');if(v)v.srcObject=s;msg(s.getVideoTracks().length?'Микрофон и камера включены. Можно входить.':'Микрофон включён, камеры нет. Можно входить.')}
function ent(t,off){const b=el('[data-v=enter]');if(b){b.textContent=t;b.disabled=!!off}}
function again(){const b=el('[data-v=enter]');if(!b||el('[data-v=retry]'))return;const n=document.createElement('button');n.className='btn pri big';n.dataset.v='retry';n.textContent='Попробовать ещё раз';b.classList.remove('pri');b.after(n)}
/* новый поток с устройства: сразу подставляем его в идущий звонок */
function use(s){const old=C.local;C.local=s;s.getAudioTracks().forEach(t=>{t.enabled=C.mic;t.onended=()=>remic();t.onmute=()=>{if(C&&C.on)note('Микрофон занят другим приложением')};t.onunmute=()=>note('')});s.getVideoTracks().forEach(t=>t.enabled=C.cam);if(!s.getVideoTracks().length)C.cam=false;
  if(C.tx){C.tx.audio.sender.replaceTrack(s.getAudioTracks()[0]||null).catch(()=>{});if(!C.scr)C.tx.video.sender.replaceTrack(s.getVideoTracks()[0]||null).catch(()=>{})}
  feed('audio');if(!C.scr)feed('video');const v=el('#vL');if(v&&!C.scr)v.srcObject=s;if(old&&old!==s)old.getTracks().forEach(t=>{t.onended=t.onmute=null;t.stop()});labels();if(C.on)mine()}
async function remic(){const c=C;if(!c||c.rm||!navigator.mediaDevices)return;c.rm=1;const s=await grab();c.rm=0;if(C!==c){s&&s.getTracks().forEach(t=>t.stop());return}if(s){use(s);note('')}else note('Микрофон не включился. Нажмите «Микрофон».')}
const note=t=>{const n=el('#vcN');if(n){n.textContent=t;n.hidden=!t}};
const mine=()=>send({t:'me',s:C.s,mic:C.mic&&!!(C.local&&C.local.getAudioTracks().length),cam:C.cam&&!!(C.local&&C.local.getVideoTracks().length)},true);
const msg=t=>{const m=el('#vcMsg');if(m)m.textContent=t};
function labels(){if(!C)return;const m=C.mic&&!!(C.local&&C.local.getAudioTracks().length),v=C.cam&&!!(C.local&&C.local.getVideoTracks().length);
  C.root.querySelectorAll('[data-v=mic]').forEach(b=>{b.textContent=m?'Микрофон':'Микрофон выкл.';b.classList.toggle('off',!m)});
  C.root.querySelectorAll('[data-v=cam]').forEach(b=>{b.textContent=v?'Камера':'Камера выкл.';b.classList.toggle('off',!v)})}
function onClick(e){if(C&&C.on&&C.eye)hear();else if(C&&C.on&&C.mute)sound();const b=e.target.closest('[data-v]');if(!b||!C)return;const k=b.dataset.v;
  if(k==='say')return say();if(k==='retry'){b.remove();return media()}if(k==='mic'&&C.on&&(!C.local||!C.local.getAudioTracks().some(t=>t.readyState==='live'))){C.mic=true;return remic()}
  if(k==='mic'||k==='cam'){C[k]=!C[k];if(C.local)(k==='mic'?C.local.getAudioTracks():C.local.getVideoTracks()).forEach(t=>t.enabled=C[k]);if(C.rx)C.rx.et=Date.now();if(C.on)mine();return labels()}
  if(k==='quit'||k==='leave')return close();if(k==='enter')return enter();
  if(k==='end')return confirmBox('Завершить видеоурок для обоих?',()=>{closeModal();const i=C.id;C.bye=true;close();setTimeout(()=>rpc('sc_call_set',{p_id:i,p_st:'end'}).catch(()=>{}),2500)},'Завершить');
  if(k==='tool'){C.tool=b.dataset.k;return tools()}if(k==='col'){C.col=b.dataset.k;if(C.tool==='er')C.tool='pen';return tools()}if(k==='w'){C.w=+b.dataset.k;return tools()}
  if(k==='undo'){const m=[...C.st].reverse().find(x=>x.by===me.uid);if(m){add({k:'del',id:m.id});send({t:'d',d:{k:'del',id:m.id}},true)}return}
  if(k==='clear')return confirmBox('Стереть всю доску?',()=>{closeModal();add({k:'clr'});send({t:'d',d:{k:'clr'}},true)},'Стереть');
  if(k==='img')return el('#vcF').click();if(k==='share')return share();
  if(k==='view'){C.view=C.view==='both'?'video':'both';C.root.classList.toggle('only-v',C.view==='video');b.textContent=C.view==='video'?'Показать доску':'Крупнее видео';return size()}
  if(k==='play')return C.eye?hear():sound()}
function enter(){const w=C.info.who,n=esc(w.first+' '+w.last);
  C.root.innerHTML=`<header><div><b>${n}</b><span id="vcS">Ждём собеседника</span></div><time id="vcT"></time><button class="btn" data-v="view">Крупнее видео</button><button class="btn vc-x" data-v="${tch()?'end':'leave'}">${tch()?'Завершить':'Выйти'}</button></header>
  <main><section class="vc-board"><div class="vc-cv"><canvas id="vcC"></canvas></div><div class="vc-t" id="vcTools"></div><input type="file" id="vcF" accept="image/*" hidden></section>
  <aside><div class="vc-r"><video id="vR" autoplay playsinline muted></video><audio id="vA" autoplay></audio><span>${esc((w.first||'?')[0]+(w.last||'')[0])}</span></div><p id="vcN" class="vc-n" role="status" hidden></p><div class="vc-l"><video id="vL" autoplay playsinline muted></video></div><div class="vc-b"><button class="btn" data-v="mic"></button><button class="btn" data-v="cam"></button>${tch()&&navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia?'<button class="btn" data-v="share">Показать экран</button>':''}</div></aside></main>`;
  if(C.local)el('#vL').srcObject=C.local;C.on=true;C.rem={};if(!C.local)note('Вы вошли без микрофона, вас не слышно. Нажмите «Микрофон».');labels();tools();board();el('#vcF').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)image(f)};
  C.tick=setInterval(()=>{if(!C||!C.started)return;const s=Math.floor((Date.now()-C.started)/1000);el('#vcT').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},1000);
  send({t:'hi',s:C.s});C.wt=setInterval(watch,2500);loop()}
/* обмен через сервер */
function send(m,now){if(!C)return;C.out.push(m);if(now)flush()}
async function flush(){const c=C;if(!c||!c.out.length||c.fl)return;c.fl=1;const o=c.out.splice(0,60);try{await rpc('sc_signal',{p_id:c.id,p_d:o})}catch(e){if(/большой/.test(e.message))toast(e.message,true);else if(!/закрыт/.test(e.message))c.out.unshift(...o)}c.fl=0}
async function loop(){const c=C;if(!c||!c.on)return;
  try{await flush();const l=await rpc('sc_signals',{p_id:c.id,p_after:c.after});if(C!==c)return;for(const x of l){c.after=x.id;if(C.eye){await seen(x);if(C!==c)return}else if(x.f==='w'){if(!x.me&&!(c.first&&x.old))await guest(x.d)}else if(x.d.t==='d')add({...x.d.d,by:x.me?me.uid:'o'});else if(!x.me&&!(c.first&&x.old))await signal(x.d);if(C!==c)return}c.first=false;guests()}
  catch(e){if(C===c&&/закрыт/.test(e.message)){toast('Видеоурок завершён');return close()}}
  if(C===c)c.lt=setTimeout(loop,c.eye||c.pc&&c.pc.connectionState==='connected'?1300:700)}
/* соединение видео: звонит учитель */
function mk(peer){if(C.pc){C.pc.onconnectionstatechange=C.pc.ontrack=C.pc.onicecandidate=null;C.pc.close()}const pc=new RTCPeerConnection({iceServers:ICE});C.pc=pc;C.peer=peer;C.ice=[];C.dc=null;C.tx=null;C.rem={};C.born=Date.now();C.rx=null;
  pc.onicecandidate=e=>e.candidate&&C&&send({t:'ice',to:peer,s:C.s,n:C.no,c:e.candidate.toJSON()});
  pc.ontrack=e=>{if(!C||C.pc!==pc)return;const t=e.track,box=el('.vc-r');C.rem[t.kind]=t;
    if(t.kind==='audio')sound();else{const v=el('#vR');v.srcObject=new MediaStream([t]);v.play().catch(()=>{});const on=()=>box.classList.toggle('on',!t.muted&&C&&C.pcam!==false);t.onmute=t.onunmute=on;on()}};
  pc.ondatachannel=e=>chan(e.channel);
  pc.onconnectionstatechange=()=>{if(!C||C.pc!==pc)return;const s=pc.connectionState;
    if(s==='connected'){C.started=C.started||Date.now();C.fails=0;C.down=0;stat('На связи');mine();sound()}else if(s==='disconnected'){C.down=Date.now();stat('Связь прервалась, восстанавливаем')}else if(s==='connecting')stat('Соединяем');
    else if(s==='failed')redo()};
  return pc}
/* звук отдельно от видео: играет, даже если у собеседника нет камеры */
function sound(){const a=el('#vA'),t=C&&C.rem&&C.rem.audio;if(!a||!t)return;if(!a.srcObject||a.srcObject.getAudioTracks()[0]!==t)a.srcObject=new MediaStream([t]);a.muted=false;a.volume=1;
  const p=a.play();if(p)p.then(()=>{if(!C)return;C.mute=false;const b=el('[data-v=play]');b&&b.remove()},e=>{if(!C||e.name==='AbortError')return;C.mute=true;if(!el('[data-v=play]')){const b=document.createElement('button');b.className='btn pri vc-p';b.dataset.v='play';b.textContent='Включить звук';el('.vc-r').append(b)}})}
function redo(){if(!C||!C.on||!C.seen)return;C.fails=(C.fails||0)+1;C.down=0;C.born=Date.now();if(C.fails>5)return stat('Не соединяется: сеть не пропускает звонок. Попробуйте другой Wi-Fi или мобильный интернет. Доска работает.');stat('Соединяем ещё раз');if(tch())offer(C.seen);else send({t:'re',to:C.seen,s:C.s},true)}
/* каждые 2,5 секунды проверяем, что звук действительно идёт в обе стороны */
async function watch(){const c=C;if(!c||!c.on||!c.pc)return;const pc=c.pc,now=Date.now();
  if(pc.connectionState!=='connected'){if(c.seen&&((c.down&&now-c.down>5000)||(!c.down&&now-c.born>14000)))redo();return}
  let got=null,en=null;try{(await pc.getStats()).forEach(x=>{const a=(x.kind||x.mediaType)==='audio';if(a&&x.type==='inbound-rtp')got=x.packetsReceived||0;if(a&&x.type==='media-source'&&x.totalAudioEnergy!=null)en=x.totalAudioEnergy})}catch(e){return}
  if(C!==c||c.pc!==pc||document.hidden)return;
  const p=c.rx||(c.rx={got,gt:now,en,et:now});if(got!==p.got){p.got=got;p.gt=now;c.heal=0}if(en!==p.en){p.en=en;p.et=now}
  const lm=c.local&&c.local.getAudioTracks()[0];
  if(c.mic&&(!lm||lm.readyState!=='live')){note('Вас не слышно. Нажмите «Микрофон».')}
  else if(c.mic&&en!==null&&now-p.et>9000&&!c.tried){c.tried=1;remic()}
  if(c.pmic===false)who('Собеседник выключил микрофон');else if(now-p.gt>8000){who('Звук собеседника не приходит, восстанавливаем');if((c.heal=(c.heal||0)+1)<=2){p.gt=now;redo()}}else{who('');const a=el('#vA');if(a&&a.paused)sound()}}
const who=t=>stat(t||'На связи');
const stat=t=>{const s=el('#vcS');if(s)s.textContent=t};
function chan(d){C.dc=d;d.onmessage=e=>{if(!C)return;try{const m=JSON.parse(e.data);if(m.k==='seg'&&!C.st.some(x=>x.id===m.id)){const x=C.live[m.id]||(C.live[m.id]={k:'st',id:m.id,c:String(m.c),w:+m.w,e:m.e,p:[],by:'o'});if(x.p.length<20000)x.p.push(...m.p.map(Number));draw()}}catch(x){}}}
const trk=k=>k==='video'&&C.scr?C.scr.getVideoTracks()[0]:C.local?C.local.getTracks().find(t=>t.kind===k):null;
async function offer(peer){const pc=mk(peer);C.no=uid();C.tx={};for(const k of['audio','video']){C.tx[k]=pc.addTransceiver(k,{direction:'sendrecv'});await C.tx[k].sender.replaceTrack(trk(k)||null)}chan(pc.createDataChannel('b'));
  await pc.setLocalDescription(await pc.createOffer());if(!C||C.pc!==pc)return;send({t:'offer',to:peer,s:C.s,n:C.no,d:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}},true)}
async function signal(m){try{
  if(m.t==='bye'){toast('Урок завершён');return close()}
  if(m.t==='out'){if(m.s&&C.seen&&m.s!==C.seen)return;stat('Собеседник вышел');el('.vc-r').classList.remove('on');C.seen='';if(C.pc){C.pc.onconnectionstatechange=null;C.pc.close();C.pc=null;C.tx=null}return}
  if(m.t==='me'){if(m.s===C.seen||m.s===C.peer){C.pmic=m.mic;C.pcam=m.cam;const v=C.rem&&C.rem.video;el('.vc-r').classList.toggle('off',m.cam===false);el('.vc-r').classList.toggle('on',!!v&&!v.muted&&m.cam!==false)}return}
  if(m.t==='hi'){const n=C.seen!==m.s;C.seen=m.s;if(!n)return;C.fails=0;C.pmic=C.pcam=undefined;stat('Собеседник вошёл');if(tch())await offer(m.s);else send({t:'hi',s:C.s},true);return}
  if(m.to!==C.s)return;if(m.t==='re'){if(tch()&&Date.now()-C.born>2500){C.seen=m.s;await offer(m.s)}return}
  if(m.t==='offer'){const pc=mk(m.s);C.no=m.n;C.seen=m.s;await pc.setRemoteDescription(m.d);C.tx={};for(const x of pc.getTransceivers()){const k=x.receiver.track.kind;if(C.tx[k])continue;C.tx[k]=x;x.direction='sendrecv';await x.sender.replaceTrack(trk(k)||null)}await pc.setLocalDescription(await pc.createAnswer());send({t:'ans',to:m.s,s:C.s,n:m.n,d:{type:pc.localDescription.type,sdp:pc.localDescription.sdp}},true);const q=C.pend;C.pend=[];for(const c of q)if(c.s===m.s&&c.n===m.n)await pc.addIceCandidate(c.c).catch(()=>{})}
  else if(m.t==='ans'&&C.pc&&m.n===C.no&&C.pc.signalingState==='have-local-offer'){await C.pc.setRemoteDescription(m.d);for(const c of C.ice)await C.pc.addIceCandidate(c).catch(()=>{});C.ice=[]}
  else if(m.t==='ice'){if(C.pc&&m.n===C.no&&C.pc.remoteDescription)await C.pc.addIceCandidate(m.c).catch(()=>{});else if(C.pc&&m.n===C.no)C.ice.push(m.c);else C.pend.push(m)}}catch(e){console.warn('call',e)}}
const vs=()=>C.tx&&C.tx.video&&C.tx.video.sender;
async function share(){if(C.scr){C.scr.getTracks().forEach(t=>t.stop());return unshare()}try{const x=vs();if(!x)return toast('Экран можно показать, когда соединится видео',true);const s=await navigator.mediaDevices.getDisplayMedia({video:true}),t=s.getVideoTracks()[0];if(!C)return t.stop();C.scr=s;await x.replaceTrack(t);feed('video');el('#vL').srcObject=s;el('[data-v=share]').textContent='Убрать экран';t.onended=unshare}catch(e){}}
function unshare(){if(!C||!C.scr)return;C.scr=null;const v=C.local&&C.local.getVideoTracks()[0],x=vs();if(x)x.replaceTrack(v||null);feed('video');el('#vL').srcObject=C.local;el('[data-v=share]').textContent='Показать экран'}
/* завуч на уроке. Участник отправляет ему свои видео и звук отдельным соединением и видит, что завуч здесь */
const track=k=>trk(k)||null;
function feed(k){for(const g of Object.values(C&&C.G||{}))if(g.tx)g.tx[k].sender.replaceTrack(track(k)).catch(()=>{})}
function drop(id){const g=C.G&&C.G[id];if(!g)return;if(g.pc){g.pc.onconnectionstatechange=null;g.pc.close()}g.au&&g.au.remove();delete C.G[id]}
async function guest(m){try{const G=C.G=C.G||{},id=m.s;if(!id||typeof id!=='string')return;
  if(m.t==='w-out'){drop(id);return guests()}
  if(m.t==='w-hi'){let g=G[id];const now=Date.now();if(g){g.at=now;g.say=!!m.say;guests();if(!(m.need||[]).includes(me.role)||now-g.born<9000)return;drop(id)}else if(Object.keys(G).length>=3)return;
    const pc=new RTCPeerConnection({iceServers:ICE}),n=uid();g=G[id]={pc,n,born:now,at:now,say:!!m.say,ice:[],tx:{}};
    pc.onicecandidate=e=>e.candidate&&C&&send({t:'w-ice',to:id,s:C.s,n,c:e.candidate.toJSON()});
    pc.ontrack=e=>{if(!C||e.track.kind!=='audio')return;const a=g.au=document.createElement('audio');a.autoplay=true;a.srcObject=new MediaStream([e.track]);C.root.append(a);a.play().catch(()=>{})};
    g.tx.audio=pc.addTransceiver('audio',{direction:'sendrecv'});g.tx.video=pc.addTransceiver('video',{direction:'sendonly'});for(const k of['audio','video'])await g.tx[k].sender.replaceTrack(track(k));
    await pc.setLocalDescription(await pc.createOffer());if(!C||!C.G||C.G[id]!==g)return;send({t:'w-offer',to:id,s:C.s,n,mic:C.mic&&!!track('audio'),cam:C.cam&&!!track('video'),d:{type:'offer',sdp:pc.localDescription.sdp}},true);return guests()}
  const g=G[id];if(!g||m.n!==g.n)return;
  if(m.t==='w-ans'&&g.pc.signalingState==='have-local-offer'){await g.pc.setRemoteDescription(m.d);for(const c of g.ice)await g.pc.addIceCandidate(c).catch(()=>{});g.ice=[]}
  else if(m.t==='w-ice'){if(g.pc.remoteDescription)await g.pc.addIceCandidate(m.c).catch(()=>{});else g.ice.push(m.c)}}catch(e){console.warn('guest',e)}}
function guests(){if(!C||C.eye||!C.on)return;for(const[i,g]of Object.entries(C.G||{}))if(Date.now()-g.at>30000)drop(i);const L=Object.values(C.G||{});let b=el('#vcG');if(!L.length)return b&&b.remove();if(!b){b=document.createElement('em');b.id='vcG';b.className='vc-g';b.setAttribute('role','status');el('header').after(b)}const t=L.some(g=>g.say)?'Завуч на уроке, микрофон включён':'Завуч смотрит урок';if(b.textContent!==t)b.textContent=t}
/* сторона завуча */
const RN={t:'teacher',s:'student'};
function look(x){if(C)return;const root=document.createElement('div'),T=x.teacher,S=x.student;root.className='vc vc-w';root.setAttribute('role','dialog');root.setAttribute('aria-label','Видеоурок, просмотр');document.body.append(root);document.body.style.overflow='hidden';
  C={id:x.id,root,eye:true,w:3,on:true,s:uid(),after:0,first:true,out:[],G:{},P:{t:{},s:{}},mic:false,cam:false,st:[],live:{},started:new Date(x.at).getTime(),view:'both'};CALL.active=true;
  const box=(k,p,l)=>`<div class="vc-r" data-r="${k}"><video autoplay playsinline muted></video><audio autoplay></audio><span>${esc((p.first||'?')[0]+(p.last||'')[0])}</span><p><b>${esc(p.first+' '+p.last)}</b><small>${l}</small></p></div>`;
  root.innerHTML=`<header><div><b>${esc(x.topic||'Видеоурок')}</b><span id="vcS">Участники видят, что вы на уроке</span></div><time id="vcT"></time><button class="btn" data-v="view">Крупнее видео</button><button class="btn vc-x" data-v="leave">Выйти</button></header>
  <main><section class="vc-board"><div class="vc-cv"><canvas id="vcC"></canvas></div></section><aside>${box('t',T,'Учитель')}${box('s',S,'Ученик'+(x.cls?', '+esc(x.cls):''))}<p id="vcN" class="vc-n" role="status" hidden></p><div class="vc-b"><button class="btn pri" data-v="say">Включить микрофон</button></div></aside></main>`;
  root.addEventListener('click',onClick);C.ro=new ResizeObserver(size);C.ro.observe(el('.vc-cv'));size();tile();
  const tick=()=>{if(!C)return;const s=Math.max(0,Math.floor((Date.now()-C.started)/1000));el('#vcT').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};tick();C.tick=setInterval(tick,1000);C.wt=setInterval(here,6000);here();loop()}
const okp=p=>p.pc&&(p.pc.connectionState==='connected'||(/new|connecting/.test(p.pc.connectionState)&&Date.now()-p.born<12000));
function here(){if(!C||!C.eye)return;send({t:'w-hi',s:C.s,say:!!C.say,need:Object.keys(RN).filter(k=>!okp(C.P[k])).map(k=>RN[k])},true);tile()}
function tile(){for(const k of['t','s']){const p=C.P[k],b=el(`[data-r=${k}]`),ok=p.pc&&p.pc.connectionState==='connected',sm=b.querySelector('small');sm.dataset.l=sm.dataset.l||sm.textContent;const t=ok?(p.mic?'':'Микрофон выключен'):p.pc?'Соединяем':'Пока не в уроке';sm.textContent=sm.dataset.l+(t?'. '+t:'');b.classList.toggle('off',!!(ok&&!p.cam));b.classList.toggle('on',!!(ok&&p.cam&&p.v&&!p.v.muted))}}
function hear(){if(!C||!C.eye)return;let bad=false;const L=['t','s'].map(k=>[k,el(`[data-r=${k}] audio`)]).filter(x=>x[1].srcObject);Promise.all(L.map(([,a])=>a.play().catch(e=>{if(e.name!=='AbortError')bad=true}))).then(()=>{if(!C||!C.eye)return;let b=el('[data-v=play]');if(!bad)return b&&b.remove();if(!b){b=document.createElement('button');b.className='btn pri';b.dataset.v='play';b.textContent='Включить звук';el('aside .vc-b').prepend(b)}})}
async function seen(x){const m=x.d,c=C;try{if(x.me)return;if(m.t==='d')return add({...m.d,by:'o'});if(x.f!=='t'&&x.f!=='s')return;const p=C.P[x.f];
  if(m.t==='bye'&&!(c.first&&x.old)){toast('Урок завершён');return close()}
  if(m.t==='me'){if(m.s===p.s||!p.s){p.mic=m.mic;p.cam=m.cam;tile()}return}
  if(m.t==='out'){if(m.s===p.s&&p.pc){p.pc.onconnectionstatechange=null;p.pc.close();p.pc=null;p.v=null;tile()}return}
  if(m.to!==C.s)return;
  if(m.t==='w-offer'){if(p.pc){p.pc.onconnectionstatechange=null;p.pc.close()}const pc=new RTCPeerConnection({iceServers:ICE}),b=el(`[data-r=${x.f}]`);Object.assign(p,{pc,s:m.s,n:m.n,born:Date.now(),mic:m.mic,cam:m.cam,v:null,tx:null});
    pc.onicecandidate=e=>e.candidate&&C===c&&send({t:'w-ice',s:C.s,n:m.n,c:e.candidate.toJSON()});
    pc.ontrack=e=>{if(C!==c)return;const t=e.track;if(t.kind==='audio'){b.querySelector('audio').srcObject=new MediaStream([t]);hear()}else{p.v=t;const v=b.querySelector('video');v.srcObject=new MediaStream([t]);v.play().catch(()=>{});t.onmute=t.onunmute=()=>C===c&&tile();tile()}};
    pc.onconnectionstatechange=()=>{if(C!==c)return;tile();if(pc.connectionState==='failed')here()};
    await pc.setRemoteDescription(m.d);const a=pc.getTransceivers().find(t=>t.receiver.track.kind==='audio');a.direction='sendrecv';p.tx=a;await a.sender.replaceTrack(C.say?C.local.getAudioTracks()[0]:null);
    await pc.setLocalDescription(await pc.createAnswer());if(C!==c)return;send({t:'w-ans',s:C.s,n:m.n,d:{type:'answer',sdp:pc.localDescription.sdp}},true);tile()}
  else if(m.t==='w-ice'&&p.pc&&p.n===m.n)await p.pc.addIceCandidate(m.c).catch(()=>{})}catch(e){console.warn('watch',e)}}
async function say(){const c=C,b=el('[data-v=say]');if(b.disabled)return;if(C.say){C.say=false;C.local.getTracks().forEach(t=>t.stop());C.local=null}
  else{b.disabled=true;let s=null;try{s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}catch(e){}if(C!==c){s&&s.getTracks().forEach(t=>t.stop());return}b.disabled=false;if(!s)return note('Микрофон не включился. Разрешите его в браузере и нажмите ещё раз.');note('');C.local=s;C.say=true;s.getAudioTracks()[0].onended=()=>{if(C===c&&C.say&&C.local===s)say()}}
  for(const p of Object.values(C.P))if(p.tx)p.tx.sender.replaceTrack(C.say?C.local.getAudioTracks()[0]:null).catch(()=>{});b.textContent=C.say?'Выключить микрофон':'Включить микрофон';here();hear()}
/* доска: координаты 1600×1000, поэтому у обоих одинаково */
const BW=1600,BH=1000;
function tools(){const t=el('#vcTools');if(!t)return;t.innerHTML=`<div>${[['pen','Перо'],['mark','Маркер'],['er','Ластик'],['txt','Текст']].map(x=>`<button class="${C.tool===x[0]?'on':''}" data-v="tool" data-k="${x[0]}">${x[1]}</button>`).join('')}</div><div>${COL.map((c,i)=>`<button class="c${C.col===c&&C.tool!=='er'?' on':''}" data-v="col" data-k="${c}" style="--c:${c}" aria-label="${['Чёрный','Синий','Красный','Зелёный','Жёлтый'][i]}"></button>`).join('')}</div><div>${[3,6,12].map((w,i)=>`<button class="w${C.w===w?' on':''}" data-v="w" data-k="${w}" aria-label="${['Тонко','Средне','Толсто'][i]}"><i style="width:${w+3}px;height:${w+3}px"></i></button>`).join('')}</div><div><button data-v="img">Картинка</button><button data-v="undo">Отменить</button>${tch()?'<button data-v="clear">Стереть всё</button>':''}</div>`}
function size(){const c=el('#vcC');if(!c)return;const b=c.parentElement,k=Math.min(b.clientWidth/BW,b.clientHeight/BH);if(!k)return;const r=window.devicePixelRatio||1;c.style.width=BW*k+'px';c.style.height=BH*k+'px';c.width=Math.round(BW*k*r);c.height=Math.round(BH*k*r);draw()}
function add(d){if(!C)return;if(d.k==='clr'){C.st=[];C.live={};return draw()}if(d.k==='del'){C.st=C.st.filter(x=>x.id!==d.id);return draw()}if(!d.id)return;if(d.k==='img'&&!/^data:image\/(jpeg|png|webp);base64,/.test(d.src||''))return;delete C.live[d.id];if(C.st.some(x=>x.id===d.id))return draw();C.st.push(d);if(d.k==='img'){d.im=new Image();d.im.onload=draw;d.im.src=d.src}draw()}
let dr=0;function draw(){if(!dr)dr=requestAnimationFrame(()=>{dr=0;paint()})}
function paint(){const c=el('#vcC');if(!c)return;const g=c.getContext('2d'),k=c.width/BW,L=document.createElement('canvas');L.width=c.width;L.height=c.height;const h=L.getContext('2d');h.setTransform(k,0,0,k,0,0);h.lineCap=h.lineJoin='round';
  for(const s of [...C.st,...Object.values(C.live)]){if(s.k==='img'){if(s.im&&s.im.complete&&s.im.naturalWidth)h.drawImage(s.im,s.x,s.y,s.w,s.h);continue}
    if(s.k==='txt'){const z=s.w*5+24;h.fillStyle=s.c;h.font=`600 ${z}px system-ui,sans-serif`;String(s.v).split('\n').forEach((l,i)=>h.fillText(l,s.x,s.y+i*(z+8)));continue}
    const p=s.p;if(!p||p.length<2)continue;h.globalCompositeOperation=s.e?'destination-out':'source-over';h.globalAlpha=s.m?.38:1;h.strokeStyle=s.c;h.lineWidth=s.w*(s.e?7:s.m?5:1.4);h.beginPath();h.moveTo(p[0],p[1]);if(p.length===2)h.lineTo(p[0]+.1,p[1]);
    for(let i=2;i<p.length-2;i+=2)h.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);if(p.length>2)h.lineTo(p[p.length-2],p[p.length-1]);h.stroke();h.globalAlpha=1;h.globalCompositeOperation='source-over'}
  g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(L,0,0)}
function board(){const c=el('#vcC');let cur=null,buf=[],lt=0;C.ro=new ResizeObserver(size);C.ro.observe(c.parentElement);size();
  const pt=e=>{const r=c.getBoundingClientRect();return[Math.round((e.clientX-r.left)/r.width*BW),Math.round((e.clientY-r.top)/r.height*BH)]};
  const fl=()=>{if(buf.length&&C.dc&&C.dc.readyState==='open'&&!cur.m)C.dc.send(JSON.stringify({k:'seg',id:cur.id,c:cur.c,w:cur.w,e:cur.e,p:buf}));buf=[];lt=performance.now()};
  c.onpointerdown=e=>{if(e.button||cur)return;e.preventDefault();const p=pt(e);if(C.tool==='txt')return text(p,e);c.setPointerCapture(e.pointerId);cur={k:'st',id:uid(),c:C.col,w:C.w,p:[...p],pid:e.pointerId};if(C.tool==='er')cur.e=1;if(C.tool==='mark')cur.m=1;buf=[...p];C.live[cur.id]=cur;draw()};
  c.onpointermove=e=>{if(!cur||e.pointerId!==cur.pid)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const x of L.length?L:[e]){const p=pt(x),n=cur.p.length;if(Math.hypot(p[0]-cur.p[n-2],p[1]-cur.p[n-1])<2.5)continue;cur.p.push(...p);buf.push(...p)}if(performance.now()-lt>45)fl();draw()};
  c.onpointerup=c.onpointercancel=e=>{if(!cur||e.pointerId!==cur.pid)return;fl();const {pid,...s}=cur;cur=null;add({...s,by:me.uid});send({t:'d',d:s},true)}}
function text(p,e){if(el('.vc-ti'))return;const b=el('.vc-cv'),r=b.getBoundingClientRect(),t=document.createElement('textarea');t.className='vc-ti';t.rows=2;t.maxLength=300;t.placeholder='Напишите текст';t.style.left=Math.max(4,Math.min(e.clientX-r.left,r.width-220))+'px';t.style.top=Math.max(4,Math.min(e.clientY-r.top-20,r.height-80))+'px';t.style.color=C.col;b.append(t);setTimeout(()=>t.focus(),30);let ok=false;
  const done=()=>{if(ok)return;ok=true;const v=t.value.trim();t.remove();if(v&&C){const d={k:'txt',id:uid(),c:C.col,w:C.w,x:p[0],y:p[1],v};add({...d,by:me.uid});send({t:'d',d},true)}};
  t.onblur=done;t.onkeydown=x=>{if(x.key==='Enter'&&!x.shiftKey){x.preventDefault();done()}if(x.key==='Escape'){t.value='';done()}}}
function image(f){const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>toast('Это не картинка',true);i.onload=()=>{URL.revokeObjectURL(u);if(!C)return;const k=Math.min(1,1100/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);let q=.8,s;do{s=c.toDataURL('image/jpeg',q);q-=.15}while(s.length>380000&&q>.2);
  const z=Math.min(900/i.width,800/i.height),d={k:'img',id:uid(),src:s,x:60,y:60,w:Math.round(i.width*z),h:Math.round(i.height*z)};add({...d,by:me.uid});send({t:'d',d},true);toast('Картинка на доске')};i.src=u}
document.addEventListener('visibilitychange',()=>{if(document.hidden||!C||!C.on)return;if(C.eye)return hear();const t=C.local&&C.local.getAudioTracks()[0];if(C.mic&&C.local&&(!t||t.readyState!=='live'||t.muted))remic();if(C.rx)C.rx.gt=C.rx.et=Date.now();sound()});
function close(){const c=C;if(!c)return;if(c.on){c.on=false;const o=[...c.out,{t:c.eye?'w-out':c.bye?'bye':'out',s:c.s}];rpc('sc_signal',{p_id:c.id,p_d:o}).catch(()=>{})}clearInterval(c.tick);clearInterval(c.wt);clearTimeout(c.lt);c.ro&&c.ro.disconnect();if(c.pc){c.pc.onconnectionstatechange=null;c.pc.close()}for(const g of [...Object.values(c.G||{}),...Object.values(c.P||{})])if(g.pc){g.pc.onconnectionstatechange=null;g.pc.close()}[c.local,c.scr].forEach(s=>s&&s.getTracks().forEach(t=>t.stop()));c.root.remove();document.body.style.overflow='';C=null;CALL.active=false;if(window.SCHOOL){delete SCHOOL.X.cache.calls;SCHOOL.X.soon=null;SCHOOL.poll()}render()}
window.addEventListener('beforeunload',e=>{if(C&&C.on&&!C.eye){e.preventDefault();e.returnValue=''}});
document.addEventListener('paste',e=>{if(!C||!C.on||C.eye)return;const f=[...(e.clipboardData&&e.clipboardData.files||[])].find(x=>x.type.startsWith('image/'));if(f)image(f)});
})();
