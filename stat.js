/* Результаты учеников в процентах: итог месяца, контрольные и тесты попадают в кабинет ученика; у завуча аналитика по классам и показ для родителей. */
(function(){
"use strict";
const W=window,H=()=>W.SCHOOL.h,X=()=>W.SCHOOL.X,stu=()=>me&&me.role==='student';
const KN={month:'Итог месяца',exam:'Контрольная',test:'Тест'},KS=[['m','Итог месяца'],['e','Контрольные'],['t','Тесты']];
const lv=p=>p==null?'n':p>=85?'5':p>=70?'4':p>=50?'3':'2',LN={5:'Отлично',4:'Хорошо',3:'Средне',2:'Меньше 50%'},pc=p=>p==null?'—':Math.round(p)+'%';
const pl=(n,a,b,c)=>{const m=n%100,k=n%10;return n+' '+(m>10&&m<20?c:k===1?a:k>1&&k<5?b:c)};
const ring=(p,z)=>`<div class="rg l${lv(p)}" style="--z:${z}px"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="f" cx="60" cy="60" r="52" pathLength="100" stroke-dasharray="${p==null?0:Math.max(1,p)} 100"/></svg><b>${pc(p)}</b></div>`;

/* ---------- ученик входит в игру или контрольную своим кабинетом ---------- */
W.PLAY={
 name(){return me.last+' '+me.first},
 nick(){return (me.first+' '+(me.last||'')[0]+'.').slice(0,15)},
 async link(){if(!stu()||!J||J.cab)return;const j=J;for(let i=0;i<3&&!j.cab;i++){try{await rpc('sc_play',{p_code:j.code,p_pid:j.pid});j.cab=true}catch(e){if(i===2){j.cabErr=e.message;toast('Результат не привязан к кабинету: '+e.message,true)}else await new Promise(r=>setTimeout(r,700))}}},
 back(){let h='';try{h=sessionStorage.getItem('kl-back')||'';sessionStorage.removeItem('kl-back')}catch(e){}return h&&J&&J.st==='who'?h:''},
 resume(){if(J&&J.st==='who')W.jNext()},
 ask(){const s=J.sess;return `<div class="hero pl-w"><div class="sub">${s.exam?'КОНТРОЛЬНАЯ РАБОТА':s.mode==='live'?'ИТОГ МЕСЯЦА':'ТЕСТ'}</div><h1>${esc(s.sectionName)}</h1><p>Войди в свой кабинет, и результат сразу появится в нём.</p><button class="btn big gold" data-a="pl-cab">Войти в мой кабинет</button><button class="btn big" data-a="pl-new">Создать кабинет</button><button class="btn ghost" data-a="pl-guest">Продолжить без кабинета</button><small>Без кабинета результат не попадёт в твой средний балл.</small></div>`},
 end(){return stu()?`<button class="btn big gold" data-a="pl-res">Мои результаты</button>`:''}};
const toLogin=up=>{try{sessionStorage.setItem('kl-back','s-'+J.code)}catch(e){}W.stuMode(up);go('student')};
A['pl-cab']=()=>toLogin(false);A['pl-new']=()=>toLogin(true);A['pl-guest']=()=>{J.guest=true;W.jNext()};
A['pl-res']=()=>{jReset();delete X().cache.mm;go('marks')};

/* ---------- учитель: результаты уходят в кабинеты; без интернета ждут в очереди ---------- */
const QK=()=>'kl-mq-'+(me?me.tid:'x');let fl=0,warned='';
W.MARKS={send(run,code,kind,o,rows){if(!SBC||!me||me.role!=='teacher'||!rows.length)return;const q=ls(QK())||{};q[run]={run,code,kind,subject:o.subject||'',title:o.title||'',at:o.at||Date.now(),rows:rows.map(w=>({pid:w.pid,c:w.correct,n:w.total,s:w.points||0}))};ls(QK(),q);flush()},
 del(run){const q=ls(QK())||{};delete q[run];ls(QK(),q);if(SBC&&me&&me.role==='teacher')rpc('sc_marks_del',{p_run:run}).catch(()=>{})}};
async function flush(){if(fl||!SBC||!me||me.role!=='teacher'||!ls('kl-tok'))return;const q=ls(QK())||{};if(!Object.keys(q).length)return;fl=1;const key=QK();
 for(const k of Object.keys(q)){const sent=JSON.stringify(q[k]);try{const r=await rpc('sc_marks_save',{p:q[k]});const now=ls(key)||{};if(now[k]&&JSON.stringify(now[k])===sent){delete now[k];ls(key,now)}
   if(r&&r.n&&q[k].kind==='month')toast('Результаты в кабинетах учеников: '+r.n)}catch(e){if(e.message!==warned){warned=e.message;toast('Результаты пока не попали в кабинеты учеников: '+e.message,true)}break}}fl=0;
 const l=ls(key)||{};if(Object.keys(l).length&&!warned)setTimeout(flush,1500)}
setInterval(()=>{warned=warned&&!/связи/.test(warned)?warned:'';flush()},30000);setTimeout(flush,4000);window.addEventListener('online',flush);

/* ---------- кабинет ученика ---------- */
const mine=()=>H().use('mm',()=>rpc('sc_my_marks',{}));
W.stuMarkCard=()=>{const M=mine(),a=M.v&&M.v.a;if(!M.v)return '';return `<button class="mk-c" data-a="go" data-h="marks">${ring(a?a.av:null,92)}<span><b>Средний балл</b><small>${a?KS.filter(k=>a[k[0]]!=null).map(k=>k[1]+': '+pc(a[k[0]])).join('. '):'Появится после первого теста, контрольной или итога месяца'}</small></span>${M.v.top?'<em>Лидер класса</em>':''}</button>`};
const works=l=>l.length?`<div class="mk-l">${l.map(x=>`<div class="l${lv(x.p)}"><b>${pc(x.p)}</b><span>${KN[x.k]}${x.s?', '+esc(x.s):''}<small>${new Date(x.at).toLocaleDateString('ru-RU',{day:'numeric',month:'long'})}. ${x.pts!=null?`${x.pts} очков из ${x.n*1000}, верно ${x.c} из ${x.n}`:`Верно ${x.c} из ${x.n}`}</small></span></div>`).join('')}</div>`:'<p class="mk-no">Пока нет результатов.</p>';
const kinds=a=>`<div class="mk-k">${KS.map(k=>{const p=a?a[k[0]]:null;return `<div class="l${lv(p)}"><small>${k[1]}</small><b>${pc(p)}</b><i><u style="width:${p||0}%"></u></i></div>`}).join('')}</div>`;
const subjs=s=>`<div class="mk-s">${s.filter(x=>x.s).map(x=>`<div class="l${lv(x.p)}"><span>${esc(x.s)}</span><i><u style="width:${x.p}%"></u></i><b>${pc(x.p)}</b></div>`).join('')||'<p class="mk-no">Пока нет предметов.</p>'}</div>`;
W.stuMarks=()=>{const M=mine();if(!M.v)return '<h1>Мои результаты</h1>'+H().wait(M);const v=M.v;return `<h1>Мои результаты</h1><section class="s-card mk-top">${ring(v.a?v.a.av:null,150)}<div><h2>${v.a?(v.top?'Ты лидер класса':'Твой средний балл'):'Результатов пока нет'}</h2><p>Это среднее трёх чисел: итог месяца, контрольные и тесты. От 0 до 100%.</p></div></section>${kinds(v.a)}<div class="s-two"><section class="s-card"><h2>По предметам</h2>${subjs(v.subs)}</section><section class="s-card"><h2>Все работы</h2>${works(v.list)}</section></div>`};

/* ---------- завуч ---------- */
const DAYS=[['','Всё время'],['30','Месяц'],['70','Четверть'],['365','Учебный год']],F={days:'',sub:'',g:0,c:'',s:''};
const q=(op,p)=>W.DEMO?Promise.resolve(W.DEMO_STAT(op,{...F,...p})):rpc('sc_stat',{p_op:op,p:{days:F.days,sub:F.sub,...p}});
const fk=()=>F.days+'|'+F.sub,school=()=>H().use('st:'+fk(),()=>q('school',{}));
const enough=c=>c.n>=5&&c.n*2>=c.all;
const lvls=c=>`<div class="st-b" aria-hidden="true">${[5,4,3,2].map(k=>c['g'+k]?`<i class="l${k}" style="flex:${c['g'+k]}"></i>`:'').join('')}</div>`;
const bySc=(a,b)=>(enough(b)-enough(a))||((b.av??-1)-(a.av??-1));
const filt=(v)=>`<div class="ad-f"><select data-st="days" aria-label="Период">${DAYS.map(d=>`<option value="${d[0]}" ${F.days===d[0]?'selected':''}>${d[1]}</option>`).join('')}</select><select data-st="sub" aria-label="Предмет"><option value="">Все предметы</option>${[...new Set([...(v?v.subs:[]),F.sub].filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru')).map(s=>`<option ${F.sub===s?'selected':''}>${esc(s)}</option>`).join('')}</select></div>`;
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.st;if(k){F[k]=e.target.value;render()}});
W.statAdmin=()=>{const S0=school(),v=S0.v,back=(a,t)=>`<button class="ad-back" data-a="${a}">← ${t}</button>`;if(!v)return `<div class="ad-hd"><h1>Аналитика</h1></div>${H().wait(S0)}`;
 if(!v.cls.length)return '<div class="ad-hd"><h1>Аналитика</h1></div><section class="ad-card"><p>Сначала добавьте классы в разделе «Классы».</p></section>';
 const grades=[...new Set(v.cls.map(c=>c.grade))];if(!grades.includes(F.g)){const w={};v.cls.forEach(c=>w[c.grade]=(w[c.grade]||0)+c.n);F.g=grades.slice().sort((a,b)=>w[b]-w[a])[0]};
 const c=v.cls.find(x=>x.id===F.c);
 if(F.s&&c)return oneStu(back,c,v);if(c)return oneCls(back,c,v);
 const L=v.cls.filter(x=>x.grade===F.g).sort(bySc),best=L.length>1&&enough(L[0])&&enough(L[1])?L[0].id:'';
 return `<div class="ad-hd"><h1>Аналитика</h1>${filt(v)}</div><nav class="st-g" aria-label="Параллель">${[1,2,3,4,5,6,7,8,9,10,11].map(g=>{const k=v.cls.filter(x=>x.grade===g&&x.n),n=k.reduce((a,x)=>a+x.n,0),p=n?k.reduce((a,x)=>a+x.av*x.n,0)/n:null;return `<button class="${g===F.g?'on':''}" data-a="st-g" data-g="${g}" ${grades.includes(g)?'':'disabled'}><b>${g}</b><small>${grades.includes(g)?pc(p):'нет'}</small></button>`}).join('')}</nav>
 <div class="st-h"><h2>${F.g} классы</h2><button class="ad-btn pri" data-a="st-show">Показать родителям</button></div>
 <section class="st-cs">${L.map(x=>`<button class="st-c${x.id===best?' best':''}" data-a="st-c" data-id="${x.id}"><header><b>${esc(x.name)}</b>${x.id===best?'<em>Лучший результат</em>':''}</header>${x.n?`${ring(x.av,128)}${lvls(x)}<dl>${[[5,'Отличников'],[4,'Хорошистов'],[3,'Троечников'],[2,'Двоечников']].map(k=>`<div class="l${k[0]}"><dt>${k[1]}</dt><dd>${x['g'+k[0]]}</dd></div>`).join('')}</dl>`:'<p>Результатов пока нет</p>'}<small>${x.all?`Результаты есть у ${x.n} из ${x.all}`:'Учеников на сайте пока нет'}</small></button>`).join('')}</section>
 <p class="st-t">Средний балл ученика складывается из трёх чисел: итог месяца, контрольные и тесты. Балл класса складывается из баллов его учеников.</p>`};
function oneCls(back,c,v){const M=H().use('sc:'+c.id+fk(),()=>q('class',{id:c.id})),head=`<div class="ad-hd"><div>${back('st-back','Все '+c.grade+' классы')}<h1>${esc(c.name)}</h1></div>${filt(v)}</div>`;if(!M.v)return head+H().wait(M);
 const R=M.v.filter(s=>s.n),N=M.v.filter(s=>!s.n),low=R.filter(s=>s.av<50).length;
 return `${head}<section class="ad-kpis st-kp"><div class="ad-k"><div class="l">Средний балл класса</div><div class="v">${pc(c.av)}</div><div class="s">результаты у ${R.length} из ${M.v.length}</div></div><div class="ad-k"><div class="l">Лидер класса</div><div class="v sm">${R[0]?esc(R[0].last+' '+R[0].first):'—'}</div><div class="s">${R[0]?pc(R[0].av):''}</div></div><div class="ad-k"><div class="l">Отлично и хорошо</div><div class="v">${R.filter(s=>s.av>=70).length}</div><div class="s">от 70%</div></div><div class="ad-k"><div class="l">Нужна помощь</div><div class="v">${low}</div><div class="s">меньше 50%</div></div></section>
 ${M.v.length?`<section class="ad-card st-r"><div class="st-rh"><span>Ученик</span><span>Итог месяца</span><span>Контрольные</span><span>Тесты</span><span>Средний балл</span></div>${R.map((s,i)=>`<button class="${i===0&&s.av>=50?'is1':s.av<50?'is2':''}" data-a="st-s" data-id="${s.id}"><i>${i+1}</i><span><b>${esc(s.last+' '+s.first)}</b><small>${i===0&&s.av>=50?'Топ 1, лидер класса':s.av<50?'Нужна помощь':LN[lv(s.av)]}</small></span>${KS.map(k=>`<span class="k" data-l="${k[1]}">${pc(s[k[0]])}</span>`).join('')}<span class="a l${lv(s.av)}"><u style="width:${s.av}%"></u><b>${pc(s.av)}</b></span></button>`).join('')}${N.length?`<div class="st-n"><b>Пока без результатов: ${N.length}</b><p>${N.map(s=>esc(s.last+' '+s.first)).join(', ')}</p></div>`:''}</section>`:'<section class="ad-card"><p>В этом классе на сайте пока нет учеников. Пусть они войдут по коду класса.</p></section>'}`}
function oneStu(back,c,v){const M=H().use('ss:'+F.s+fk(),()=>q('student',{id:F.s}));if(!M.v)return `<div class="ad-hd"><div>${back('st-sb',esc(c.name))}</div></div>`+H().wait(M);const s=M.v;
 return `<div class="ad-hd"><div>${back('st-sb',esc(c.name))}<h1>${esc((s.last||'')+' '+(s.first||''))}</h1></div>${filt(v)}</div><section class="ad-card st-sv">${ring(s.a?s.a.av:null,150)}<div>${kinds(s.a)}<p>Пропущено уроков: ${s.missed}. Всего работ: ${s.a?s.a.n:0}.</p></div></section><section class="ad-grid st-2"><div class="ad-card"><div class="ad-ct">По предметам</div>${subjs(s.subs)}</div><div class="ad-card span2"><div class="ad-ct">Все работы</div>${works(s.list)}</div></section>`}
A['st-g']=d=>{F.g=+d.g;F.c=F.s='';render()};A['st-c']=d=>{F.c=d.id;F.s='';scrollTo(0,0);render()};A['st-back']=()=>{F.c=F.s='';render()};A['st-s']=d=>{F.s=d.id;scrollTo(0,0);render()};A['st-sb']=()=>{F.s='';render()};

/* ---------- показ для родителей: без имён учеников ---------- */
let P=null;
A['st-show']=()=>{const v=school().v;if(!v)return;const L=v.cls.filter(c=>c.grade===F.g).sort(bySc);P={L,i:0,g:F.g,root:document.createElement('div')};P.root.className='sw';P.root.setAttribute('role','dialog');P.root.setAttribute('aria-label','Показ для родителей');document.body.append(P.root);document.body.style.overflow='hidden';P.root.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;b.dataset.p==='x'?shut():P.go(+b.dataset.p)};P.go=i=>{P.i=Math.max(0,Math.min(P.L.length,i));paint()};paint();const el=P.root;el.requestFullscreen&&el.requestFullscreen().catch(()=>{})};
function shut(){if(!P)return;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});P.root.remove();P=null;document.body.style.overflow=''}
document.addEventListener('keydown',e=>{if(!P)return;if(e.key==='Escape')shut();else if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();P.go(P.i+1)}else if(e.key==='ArrowLeft')P.go(P.i-1)});
const few=c=>c.n?`Пока мало данных: результаты есть у ${c.n} из ${c.all}`:'Результатов пока нет';
function paint(){const {L,i,g}=P;let b;const sub=[F.sub,F.days&&DAYS.find(d=>d[0]===F.days)[1]].filter(Boolean).join(', ').toLowerCase();
 if(!i)b=`<div class="sw-c"><h1>${g} классы: какой подойдёт вашему ребёнку</h1><p class="sw-s">Средний балл учеников за итог месяца, контрольные и тесты${sub?'. '+esc(sub[0].toUpperCase()+sub.slice(1)):''}</p><div class="sw-g">${L.map((c,k)=>`<button data-p="${k+1}"><div class="sw-bar"><i class="${enough(c)?'l'+lv(c.av):'few'}" style="height:${enough(c)?Math.max(4,c.av):4}%"><b>${enough(c)?pc(c.av):'—'}</b></i></div><h2>${esc(c.name)}</h2><p>${enough(c)?`Учатся на отлично и хорошо: <b>${Math.round((c.g5+c.g4)/c.n*100)}%</b>`:few(c)}</p></button>`).join('')}</div></div>`;
 else{const c=L[i-1],ok=enough(c),mx=Math.max(1,c.g5,c.g4,c.g3,c.g2);b=`<div class="sw-o"><div class="sw-l"><h1>${esc(c.name)}</h1>${ok?ring(c.av,300):''}<p>${ok?'средний балл класса':few(c)}</p></div><div class="sw-r">${ok?`<h2>Как учатся ребята</h2><div class="sw-v">${[5,4,3,2].map(k=>`<div class="l${k}"><span>${LN[k]}</span><i><u style="width:${c['g'+k]/mx*100}%"></u></i><b>${c['g'+k]}</b></div>`).join('')}</div>${c.subs.length?`<h2>Сильные предметы</h2><div class="sw-t">${c.subs.slice(0,3).map(s=>`<span>${esc(s.s)} <b>${pc(s.p)}</b></span>`).join('')}</div>`:''}`:''}<p class="sw-m">Учеников в классе: ${c.all}${c.head?'. Классный руководитель: '+esc(c.head):''}</p></div></div>`}
 P.root.innerHTML=`<header><img src="logo.png" alt=""><b>Diplomat International School</b><span class="sp"></span><button data-p="x">Закрыть</button></header><main>${b}</main><footer><button data-p="${i-1}" ${i?'':'disabled'}>Назад</button><nav>${['Все классы',...L.map(c=>c.name)].map((n,k)=>`<button class="${k===i?'on':''}" data-p="${k}">${esc(n)}</button>`).join('')}</nav><button data-p="${i+1}" ${i<L.length?'':'disabled'}>Дальше</button></footer>`}
W.addEventListener('hashchange',()=>{if(P)shut();const r=route();if(!me)return;const c=X().cache;if(r==='adm-stat'){for(const k in c)if(/^s[tcs]:/.test(k))delete c[k];F.c=F.s='';setTimeout(render,0)}if((r==='marks'||r==='home')&&stu()&&c.mm&&c.mm.v)rpc('sc_my_marks',{}).then(v=>{if(JSON.stringify(v)!==JSON.stringify(c.mm.v)){c.mm={v};H().keep()}}).catch(()=>{})});
})();
