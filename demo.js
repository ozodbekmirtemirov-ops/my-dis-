/* Diplomat Класс — демо-режим (?demo). Все имена и результаты вымышлены. By Mirtemirov Ozodbek */
(function(){
var DEMO=/[?&]demo\b/.test(location.search);window.DEMO=DEMO;if(!DEMO)return;
var VER='d6';
var P=function(k){return 'demo-'+k};
var ADMIN_ID='ue85eb446888aa0d128e3';
if(localStorage.getItem(P('ver'))!==VER){
  Object.keys(localStorage).forEach(function(k){if(k.indexOf('demo-')===0)localStorage.removeItem(k)});
  var seed=20261221;function rnd(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}
  function ri(a,b){return a+Math.floor(rnd()*(b-a+1))}
  var DAY=864e5,now=Date.now();
  var TOP={
    'Алгебра':['Одночлены и многочлены','Формулы сокращённого умножения','Линейные уравнения','Системы уравнений','Квадратные уравнения','Функции и графики'],
    'Геометрия':['Треугольники','Теорема Пифагора','Параллельные прямые','Площади фигур','Подобие треугольников','Окружность'],
    'Физика':['Механическое движение','Плотность вещества','Давление','Сила Архимеда','Работа и мощность','Закон Ома'],
    'География':['Литосфера','Атмосфера и климат','Мировой океан','Материки','Население мира','Природа Узбекистана'],
    'Химия':['Строение атома','Периодическая система','Кислород','Водород','Вода и растворы','Оксиды и кислоты'],
    'Английский язык':['Present Simple','Past Simple','My family','Travelling','Future forms','Irregular verbs'],
    'Русский язык':['Причастие','Деепричастие','Наречие','Правописание НЕ','Сложное предложение','Орфограммы'],
    'Биология':['Клетка','Фотосинтез','Растения','Животные','Человек и здоровье','Экосистемы']};
  var TEACH=[
    {id:'dT1',first:'Малика',last:'Каримова',subj:['Алгебра','Геометрия'],g:[7,8,9],skill:4},
    {id:'dT2',first:'Нодира',last:'Юсупова',subj:['Физика'],g:[7,8,9],skill:2},
    {id:'dT3',first:'Дилноза',last:'Ахмедова',subj:['География'],g:[5,6,7,8,9],skill:0},
    {id:'dT4',first:'Азиз',last:'Рахимов',subj:['Химия'],g:[7,8,9],skill:-3},
    {id:'dT5',first:'Гульнора',last:'Саидова',subj:['Английский язык'],g:[5,6,7,8,9],skill:3},
    {id:'dT6',first:'Шахноза',last:'Турсунова',subj:['Русский язык'],g:[5,6,7],skill:1},
    {id:'dT7',first:'Бахтиёр',last:'Норматов',subj:['Биология'],g:[6,7,8],skill:-1}];
  var CLS={};[5,6,7,8,9].forEach(function(g){['R','P','C'].forEach(function(b){CLS[g+b]={base:52+ri(-12,22),cnt:ri(22,30)}})});
  CLS['6C'].base=84;CLS['7P'].base=80;CLS['8R'].base=41;CLS['9C'].base=45;
  var NAMES=['Абдуллаев Тимур','Алиева Мадина','Ахмедов Жасур','Бобоева Севара','Валиев Шерзод','Ганиева Нигина','Давлатов Бехруз','Ергашева Диёра','Иброхимов Азиз','Каримова Лола','Махмудов Сардор','Назарова Камила','Олимов Фаррух','Пулатова Зарина','Рахимов Ислом','Саидова Мохира','Ташпулатов Бобур','Умарова Нилуфар','Файзиев Акмал','Хасанова Малика','Шарипов Даниёр','Юлдашева Сабина','Яхьяев Отабек','Эргашев Аброр'];
  var accs={};var PRES=window.DEMO_PRES||{};
  TEACH.forEach(function(t,ti){
    accs[t.id]={first:t.first,last:t.last,created:now-ri(40,90)*DAY,salt:'demo',hash:'demo'};
    var grades=t.g.map(function(n){return{id:'g'+n,name:n+' класс',num:n}});
    var secs=[];t.g.forEach(function(n){['R','P','C'].forEach(function(b){secs.push({id:'s'+n+b,name:n+' «'+b+'»',gradeId:'g'+n,count:CLS[n+b].cnt})})});
    var runs=[],nr=ti===3?9:ri(22,34);if(ti===6)nr=4;
    for(var i=0;i<nr;i++){var sc=secs[ri(0,secs.length-1)],n=+sc.name[0],subj=t.subj[ri(0,t.subj.length-1)],lvl=ri(1,5);
      var days=ti===6?ri(18,40):ri(0,68);var trend=(68-days)/68*8;
      var p=Math.max(15,Math.min(97,CLS[sc.id.slice(1)].base+t.skill+trend-(lvl-3)*4));
      var mode=['solo','group','group','live'][ri(0,3)],rows=[],k=mode==='solo'?ri(3,8):ri(18,sc.count);
      for(var j=0;j<k;j++){var tot=20;var c=Math.max(0,Math.min(tot,Math.round((p+(rnd()-.5)*36)/100*tot)));rows.push({pid:'p'+i+'_'+j,correct:c,total:tot,answers:[]})}
      var tp=TOP[subj][ri(0,5)];
      runs.push({id:'r'+ti+'_'+i,sectionId:sc.id,gradeId:'g'+n,testId:'demo',title:(mode==='live'?'Итог месяца: ':'')+subj+', '+n+' класс. Уровень '+lvl,subject:subj,topic:tp,level:lvl,ts:now-days*DAY-ri(8,15)*36e5,mode:mode,rows:rows})}
    if(ti===0){[['s8P','Алгебра',3],['s9R','Геометрия',12]].forEach(function(x,e){var sc=secs.find(function(s){return s.id===x[0]});var rows=NAMES.slice(0,sc.count-ri(0,3)).map(function(nm,j){var pp=Math.max(10,Math.min(100,CLS[sc.id.slice(1)].base+t.skill+(rnd()-.5)*50));return{pid:'e'+e+'_'+j,name:nm,leaves:rnd()<.12?ri(1,3):0,correct:Math.round(pp/100*20),total:20,answers:[]}});
      runs.push({id:'rex'+e,exam:true,sectionId:sc.id,gradeId:sc.gradeId,testId:'demo-ex',title:'Контрольная: '+x[1]+', '+sc.name,subject:x[1],topic:'Контрольная работа',level:3,ts:now-x[2]*DAY-10*36e5,mode:'group',rows:rows})})}
    var app=[{id:'meta',v:2,init:true,teacher:t.first+' '+t.last,subjects:t.subj},{id:'log',items:[{t:now-2*36e5,x:'Демо-режим: данные вымышлены'}]}];
    Object.keys(PRES).forEach(function(q,pi){var pr=PRES[q];if((ti===0&&q==='Теорема Пифагора')||(ti===3&&q==='Кислород'))app.push({id:'pres_demo'+pi,kind:'pres',title:q,src:pr.src,ts:now-ri(1,6)*DAY,slides:pr.slides})});
    localStorage.setItem(P('kl-data-'+t.id),JSON.stringify({grades:grades,sections:secs,runs:runs,tests:[],sessions:[],materials:[],app:app}));
  });
  localStorage.setItem(P('kl-accounts'),JSON.stringify(accs));
  localStorage.setItem(P('kl-me'),JSON.stringify({tid:'dT1',first:'Малика',last:'Каримова',role:'teacher'}));
  localStorage.setItem(P('ver'),VER);
}
var ROLES=[['teacher','Учитель'],['admin','Завуч'],['student','Ученик']];
window.demoRole=function(r){var me=r==='admin'?{tid:ADMIN_ID,first:'Администратор',last:'Diplomat',role:'admin'}:{tid:'dT1',first:'Малика',last:'Каримова',role:'teacher'};localStorage.setItem(P('kl-me'),JSON.stringify(me));localStorage.setItem(P('role'),r);location.hash=r==='student'?'learn':'home';location.reload()};
function bar(){if(document.getElementById('demoBar'))return;var cur=localStorage.getItem(P('role'))||'teacher';var d=document.createElement('div');d.id='demoBar';
  d.innerHTML='<b>ДЕМО</b><span class="db-t">данные вымышлены</span>'+ROLES.map(function(r){return '<button class="'+(cur===r[0]?'on':'')+'" onclick="demoRole(\''+r[0]+'\')">'+r[1]+'</button>'}).join('')+'<a href="./">Выйти</a>';
  document.body.appendChild(d)}
/* вымышленные результаты для раздела «Аналитика» */
window.DEMO_STAT=(function(){var s=7;function r(){s=(s*16807)%2147483647;return s/2147483647}
  var LN=['Абдуллаев','Алиева','Ахмедов','Бобоева','Валиев','Ганиева','Давлатов','Ергашева','Иброхимов','Каримова','Махмудов','Назарова','Олимов','Пулатова','Рахимов','Саидова','Тошев','Умарова','Файзиев','Хасанова','Шарипов','Юсупова'],FM=['Тимур','Мадина','Жасур','Севара','Шерзод','Нигина','Бехруз','Диёра','Азиз','Лола','Сардор','Камила','Фаррух','Зарина','Ислом','Мохира','Бобур','Малика','Отабек','Сабина','Дамир','Амина'],SB=['Математика','Русский язык','Английский язык','История'],C=[],now=Date.now(),B={R:4,P:-3,C:0};
  for(var g=1;g<=11;g++)['R','P','C'].forEach(function(b){var id=g+b,base={'6C':84,'6R':74,'6P':60,'7P':80,'8R':45,'9C':49}[id]||66+B[b]+(r()-.5)*22,st=[],n=18+Math.floor(r()*4);for(var i=0;i<n;i++){var a=base+(r()-.5)*56,L=[];['month','exam','test','test','month','exam'].forEach(function(k,j){var t=20,c=Math.max(2,Math.min(t,Math.round((a+(r()-.5)*22)/5))),pts=k==='month'?Math.round(c*(780+r()*160)):null;L.push({k:k,s:SB[j%4],title:'',c:c,n:t,pts:pts,p:k==='month'?pts/200:c*5,at:new Date(now-(j*11+2)*864e5).toISOString()})});var u=(i*5+g*3)%22;st.push({id:id+i,last:LN[u],first:FM[u],L:L,missed:Math.floor(r()*5)})}C.push({id:id,name:g+' «'+b+'»',grade:g,st:st})});
  function av(a){return a.length?a.reduce(function(x,y){return x+y},0)/a.length:null}
  function card(x,p){var L=x.L.filter(function(w){return(!p.sub||w.s===p.sub)&&(!p.days||now-new Date(w.at)<p.days*864e5)}),k={};[['m','month'],['e','exam'],['t','test']].forEach(function(z){k[z[0]]=av(L.filter(function(w){return w.k===z[1]}).map(function(w){return w.p}))});k.av=av([k.m,k.e,k.t].filter(function(v){return v!=null}));k.n=L.length;return{a:k,L:L}}
  function subs(L){return SB.map(function(s){var z=L.filter(function(w){return w.s===s});return{s:s,p:av(z.map(function(w){return w.p})),n:z.length}}).filter(function(z){return z.n}).sort(function(a,b){return b.p-a.p})}
  return function(op,p){if(op==='school')return{subs:SB,cls:C.map(function(c){var K=c.st.map(function(x){return card(x,p)}).filter(function(z){return z.a.n}),V=K.map(function(z){return z.a.av}),o={id:c.id,name:c.name,grade:c.grade,all:c.st.length,n:V.length,av:av(V),head:'',g5:0,g4:0,g3:0,g2:0,subs:subs([].concat.apply([],K.map(function(z){return z.L})))};V.forEach(function(v){o[v>=85?'g5':v>=70?'g4':v>=50?'g3':'g2']++});return o})};
    if(op==='class')return C.find(function(c){return c.id===p.id}).st.map(function(x){var a=card(x,p).a;a.id=x.id;a.first=x.first;a.last=x.last;return a}).sort(function(a,b){return(b.av==null?-1:b.av)-(a.av==null?-1:a.av)});
    var x;C.forEach(function(c){c.st.forEach(function(z){if(z.id===p.id)x=z})});var k=card(x,p);return{first:x.first,last:x.last,missed:x.missed,a:k.a.n?k.a:null,subs:subs(k.L),list:k.L}}})();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bar);else bar();
var css=document.createElement('style');css.textContent='#demoBar{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:9999;display:flex;align-items:center;gap:8px;background:#0F1531;color:#fff;padding:8px 10px 8px 14px;border-radius:99px;box-shadow:0 10px 30px rgba(0,0,0,.35);font:600 13px/1 -apple-system,Segoe UI,Roboto,sans-serif;max-width:calc(100vw - 20px);flex-wrap:wrap;justify-content:center}#demoBar b{background:#F2B422;color:#0F1531;padding:5px 9px;border-radius:99px}#demoBar .db-t{opacity:.7;font-weight:500}#demoBar .db-l{opacity:.7;margin-left:6px}#demoBar button{border:0;background:rgba(255,255,255,.12);color:#fff;padding:8px 13px;border-radius:99px;font:inherit;cursor:pointer}#demoBar button.on{background:#fff;color:#0F1531}#demoBar a{color:#F2B422;text-decoration:none;margin-left:6px}@media(max-width:700px){#demoBar .db-t,#demoBar b{display:none}#demoBar{bottom:78px;flex-wrap:nowrap;padding:6px 10px;white-space:nowrap}#demoBar button{padding:7px 10px}}body:has(.sh) #demoBar{display:none}@media print{#demoBar{display:none}}';
document.head.appendChild(css);
})();
