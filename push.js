/* Настоящие уведомления и объявления завуча */
(function(){"use strict";const W=window,H=()=>W.SCHOOL.h,on=()=>!!SBC&&!!me&&!!ls('kl-tok')&&!W.DEMO;
const can='serviceWorker' in navigator&&'PushManager' in W&&'Notification' in W,ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const fn=()=>fetch(SB_CFG.url+'/functions/v1/push',{method:'POST',keepalive:true,headers:{apikey:SB_CFG.key,Authorization:'Bearer '+SB_CFG.key,'Content-Type':'application/json'},body:'{}'}).then(r=>r.json()).catch(()=>({}));
let kick=0;W.pushKick=()=>{clearTimeout(kick);kick=setTimeout(fn,250)};
let reg=null;if(can)navigator.serviceWorker.register('sw.js').then(r=>{reg=r}).catch(()=>{});
if(can)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&typeof e.data.go==='string'&&e.data.go.startsWith('#'))location.hash=e.data.go;news(true)});
const b64=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');return Uint8Array.from(atob(s+'==='.slice((s.length+3)%4)),c=>c.charCodeAt(0))};
let busy=false;
async function subscribe(quiet){if(busy||!can||!on())return false;busy=true;try{const r=reg||await navigator.serviceWorker.ready;let s=await r.pushManager.getSubscription();
  if(!s){const k=(await fn()).key;if(!k)throw new Error('Сервер уведомлений не отвечает. Попробуйте позже');s=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(k)})}
  const j=s.toJSON();await rpc('sc_push',{p_op:'on',p:{endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth}});ls('kl-push',me.uid);return true}catch(e){if(!quiet)toast(/denied|permission/i.test(e.message)?'Разрешите уведомления в настройках браузера':e.message,true);return false}finally{busy=false}}
/* вошёл другой человек или вышли: старая подписка не должна получать чужое */
async function sync(){const w=ls('kl-push');if(!can||busy)return;if(!me&&w){ls('kl-push',null);try{const s=await (reg||await navigator.serviceWorker.ready).pushManager.getSubscription();if(s)await s.unsubscribe()}catch(e){}return}
  if(on()&&Notification.permission==='granted'&&w!==me.uid)subscribe(true)}
/* карточки поверх страницы */
let box=null;const N={list:[],u:'',at:0};
const quiet=()=>{const r=route();return !on()||r.startsWith('s-')||/^(run|join|pres-show)/.test(r)||(W.CALL&&CALL.active)||(typeof Q!=='undefined'&&Q)};
function draw(){let h='';if(!quiet()){const f=N.list.filter(x=>x.fresh);
  if(f.length)h=`<div class="nt nt-n"><div class="nt-h"><img src="logo.png" alt=""><b>Объявление школы</b><small>${new Date(f[0].at).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}</small></div>${f.slice(0,3).map(x=>`<p>${esc(x.body)}</p>`).join('')}<button class="btn pri" data-a="nt-ok" data-id="${f[0].id}">Понятно</button></div>`;
  else if((ls('kl-nt-no')||0)<Date.now()){
   if(can&&Notification.permission==='default')h=`<div class="nt"><div class="nt-h"><img src="logo.png" alt=""><b>Включите уведомления</b></div><p>Сообщения и объявления школы придут на экран, даже если сайт закрыт.</p><div class="row"><button class="btn" data-a="nt-no">Позже</button><button class="btn pri" data-a="nt-on">Включить</button></div></div>`;
   else if(!can&&ios&&!app)h=`<div class="nt"><div class="nt-h"><img src="logo.png" alt=""><b>Уведомления на iPhone</b></div><p>Нажмите «Поделиться» внизу Safari, затем «На экран „Домой“». Откройте Diplomat с экрана и включите уведомления.</p><button class="btn" data-a="nt-no">Понятно</button></div>`}}
  if(!box){box=document.createElement('div');box.id='ntBox';document.body.append(box)}if(box._h!==h){box._h=h;box.innerHTML=h}}
async function news(now){if(!on()||me.role==='admin'){N.list=[];return draw()}if(!now&&N.u===me.uid&&Date.now()-N.at<45e3)return draw();N.u=me.uid;N.at=Date.now();try{N.list=(await rpc('sc_news',{p_op:'list',p:{}})).list}catch(e){N.list=[]}draw()}
A['nt-ok']=d=>{N.list.forEach(x=>x.fresh=false);draw();rpc('sc_news',{p_op:'seen',p:{id:+d.id}}).catch(()=>{})};
A['nt-no']=()=>{ls('kl-nt-no',Date.now()+3*864e5);draw()};
A['nt-on']=async()=>{const p=await Notification.requestPermission();draw();if(p!=='granted'){if(p==='denied')toast('Уведомления запрещены. Включить можно в настройках браузера',true);return}if(await subscribe()){toast('Уведомления включены');rpc('sc_push',{p_op:'test',p:{}}).then(W.pushKick).catch(()=>{})}};
setInterval(()=>{if(document.hidden)return;sync();news()},5000);W.addEventListener('hashchange',()=>setTimeout(draw,50));document.addEventListener('visibilitychange',()=>{if(!document.hidden)news(true)});setTimeout(()=>{sync();news()},2500);
/* ---------- завуч: объявления ---------- */
const F={body:'',who:'all',cls:''},WH={all:'Всем',teachers:'Учителям',students:'Ученикам'};
W.newsAdmin=()=>{if(!on())return '<div class="ad-hd"><h1>Объявления</h1></div><section class="ad-card"><p>В демо этот раздел не работает. Войдите в свой аккаунт.</p></section>';
 const c=H().use('news',()=>rpc('sc_news',{p_op:'all',p:{}})),k=H().use('newscls',()=>rpc('sc_classes',{}));
 return `<div class="ad-hd"><h1>Объявления</h1></div><section class="ad-grid"><div class="ad-card span2 nw"><div class="ad-ct">Новое объявление</div><textarea id="nwT" maxlength="500" rows="4" placeholder="Например: Завтра у всех свободная форма">${esc(F.body)}</textarea>
 <div class="nw-w">${Object.entries(WH).map(([a,b])=>`<button class="ad-btn${F.who===a?' pri':''}" data-a="nw-who" data-w="${a}">${b}</button>`).join('')}${F.who==='students'&&k.v&&k.v.length?`<select id="nwC" aria-label="Класс"><option value="">Все классы</option>${k.v.map(x=>`<option value="${x.id}" ${F.cls===x.id?'selected':''}>${esc(x.name)}</option>`).join('')}</select>`:''}</div>
 <button class="ad-btn pri nw-s" data-a="nw-send">Отправить</button>${c.v?`<p class="nw-i">Уведомления включили ${c.v.on} из ${c.v.people} человек. Остальные увидят объявление, когда откроют сайт.</p>`:''}</div>
 <div class="ad-card span2"><div class="ad-ct">Отправленные</div>${!c.v?H().wait(c):c.v.list.length?`<div class="nw-l">${c.v.list.map(x=>`<div><div><b>${esc(x.body)}</b><small>${new Date(x.at).toLocaleString('ru-RU',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}. ${x.cls?'Класс '+esc(x.cls):WH[x.who]}. Прочитали ${x.seen} из ${x.total}</small></div><button class="ad-btn" data-a="nw-del" data-id="${x.id}">Удалить</button></div>`).join('')}</div>`:'<p>Пока ничего не отправляли.</p>'}</div></section>`};
document.addEventListener('input',e=>{if(e.target.id==='nwT')F.body=e.target.value});document.addEventListener('change',e=>{if(e.target.id==='nwC')F.cls=e.target.value});
A['nw-who']=d=>{F.who=d.w;if(d.w!=='students')F.cls='';render()};
A['nw-send']=()=>{const b=F.body.trim();if(b.length<2)return toast('Напишите объявление',true);const s=document.getElementById('nwC'),to=F.cls&&s?'классу '+s.selectedOptions[0].textContent:{all:'всем учителям и ученикам',teachers:'всем учителям',students:'всем ученикам'}[F.who];
 confirmBox(`Отправить ${to}: «${b}»`,H().act(async()=>{const v=await rpc('sc_news',{p_op:'send',p:{body:b,who:F.who,cls:F.cls}});F.body='';W.SCHOOL.X.cache.news={v};W.pushKick()},'Объявление отправлено'),'Отправить')};
A['nw-del']=d=>confirmBox('Удалить объявление? Уведомления, которые уже пришли, останутся на телефонах.',H().act(async()=>{W.SCHOOL.X.cache.news={v:await rpc('sc_news',{p_op:'del',p:{id:+d.id}})}},'Удалено'),'Удалить');
})();
