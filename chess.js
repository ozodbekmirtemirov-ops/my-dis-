/* Diplomat: шахматы и турнир месяца. Ходы проверяет сервер, здесь доска, поиск соперника и тренировка с компьютером */
(function(){
const W=window,H=()=>W.SCHOOL.h,X=()=>W.SCHOOL.X,stu=()=>me&&me.role==='student',on=()=>!!SBC;
const START='rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR';
IC.knight="M8 20h10M9 20c0-5 4-5 4-9l-4 2-3-2 4-6 1-2 2 2c4 1 6 5 5 15";IC.chat="M4 5h16v11H10l-5 4v-4H4z";IC.cal="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4";IC.video="M3 6h12v12H3zM15 11l6-3v8l-6-3z";

/* ---------- правила ---------- */
const at=(b,r,c)=>r<0||r>7||c<0||c>7?'#':b[r*8+c],DR=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]],KN=[[-2,-1],[-2,1],[2,-1],[2,1],[-1,-2],[-1,2],[1,-2],[1,2]];
const isW=p=>p>='A'&&p<='Z',put=(b,i,p)=>b.slice(0,i)+p+b.slice(i+1);
function att(b,s,w){const r=s>>3,c=s&7,z=p=>w?p:p.toLowerCase(),pr=w?r+1:r-1;if(at(b,pr,c-1)===z('P')||at(b,pr,c+1)===z('P'))return true;
  for(let i=0;i<8;i++){if(at(b,r+KN[i][0],c+KN[i][1])===z('N')||at(b,r+DR[i][0],c+DR[i][1])===z('K'))return true;
    for(let k=1;k<8;k++){const q=at(b,r+DR[i][0]*k,c+DR[i][1]*k);if(q==='#')break;if(q!=='.'){if(q===z('Q')||q===z(i<4?'R':'B'))return true;break}}}return false}
function mk(b,w,cas,ep,f,t,pr){const p=b[f],q=b[t];if(f===t||p==='.'||isW(p)!==w||(q!=='.'&&isW(q)===w)||q.toLowerCase()==='k')return null;
  const u=p.toUpperCase(),fr=f>>3,fc=f&7,tr=t>>3,tc=t&7,dr=tr-fr,dc=tc-fc,fw=w?-1:1,h=w?56:0;let n=put(put(b,f,'.'),t,p);
  if(u==='N'){if(Math.abs(dr*dc)!==2)return null}
  else if(u==='K'){if(Math.max(Math.abs(dr),Math.abs(dc))>1){if(f!==h+4||dr||Math.abs(dc)!==2||att(b,f,!w))return null;
    if(dc===2){if(!cas.includes(w?'K':'k')||b.slice(h+5,h+7)!=='..'||att(b,h+5,!w))return null;n=put(put(n,h+7,'.'),h+5,b[h+7])}
    else{if(!cas.includes(w?'Q':'q')||b.slice(h+1,h+4)!=='...'||att(b,h+3,!w))return null;n=put(put(n,h,'.'),h+3,b[h])}}}
  else if(u==='P'){if(!dc){if(q!=='.')return null;if(dr===2*fw){if(fr!==(w?6:1)||at(b,fr+fw,fc)!=='.')return null}else if(dr!==fw)return null}
    else if(Math.abs(dc)===1&&dr===fw){if(q==='.'){if(t!==ep)return null;n=put(n,fr*8+tc,'.')}}else return null;
    if(tr===0||tr===7){pr=pr||'q';n=put(n,t,w?pr.toUpperCase():pr)}}
  else{const line=!dr||!dc,dg=Math.abs(dr)===Math.abs(dc);if(!(line&&'RQ'.includes(u)||dg&&'BQ'.includes(u)))return null;const m=Math.max(Math.abs(dr),Math.abs(dc));for(let i=1;i<m;i++)if(at(b,fr+Math.sign(dr)*i,fc+Math.sign(dc)*i)!=='.')return null}
  return att(n,n.indexOf(w?'K':'k'),!w)?null:n}
function next(s,f,t,pr){const n=mk(s.b,s.w,s.cas,s.ep,f,t,pr);if(!n)return null;let c=s.cas;const d=x=>{c=[...c].filter(y=>!x.includes(y)).join('')},h=z=>f===z||t===z;if(h(60))d('KQ');if(h(4))d('kq');if(h(63))d('K');if(h(56))d('Q');if(h(7))d('k');if(h(0))d('q');
  const p=s.b[f].toLowerCase()==='p';let ep=-1;if(p&&Math.abs(t-f)===16){const k=s.w?'p':'P';if(at(s.b,t>>3,(t&7)-1)===k||at(s.b,t>>3,(t&7)+1)===k)ep=(f+t)/2}
  return{b:n,w:!s.w,cas:c,ep,half:p||s.b[t]!=='.'?0:(s.half||0)+1,mv:(s.mv?s.mv+' ':'')+f+'-'+t+(p&&(t>>3===0||t>>3===7)?pr||'q':''),ply:(s.ply||0)+1}}
function moves(s,only){const o=[];for(let f=0;f<64;f++){if(only!=null&&f!==only)continue;const p=s.b[f];if(p==='.'||isW(p)!==s.w)continue;for(let t=0;t<64;t++)if(mk(s.b,s.w,s.cas,s.ep,f,t))o.push([f,t])}return o}
const chk=s=>att(s.b,s.b.indexOf(s.w?'K':'k'),!s.w);
const poor=b=>{const x=b.replace(/\./g,'');return x.length<=3&&!/[PRQ]/i.test(x)};
W.CHESS_RULES={START,next,moves,chk};

/* ---------- компьютер ---------- */
const VAL={p:100,n:310,b:325,r:500,q:900,k:0};
function score(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(p==='.')continue;const w=isW(p),k=p.toLowerCase(),r=i>>3,c=i&7,cen=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));let x=VAL[k]+(k==='p'?(w?6-r:r-1)*6+cen*5:k==='k'?-cen*7:k==='q'?cen*2:cen*9);v+=w?x:-x}return s.w?v:-v}
function neg(s,d,a,z){if(!d)return score(s);const m=moves(s);if(!m.length)return chk(s)?-90000-d:0;m.sort((x,y)=>(VAL[s.b[y[1]].toLowerCase()]||0)-(VAL[s.b[x[1]].toLowerCase()]||0));for(const[f,t]of m){const v=-neg(next(s,f,t),d-1,-z,-a);if(v>a)a=v;if(a>=z)break}return a}
function think(s,lv){let best=null,bv=-1e9;const m=moves(s);for(const[f,t]of m){const v=-neg(next(s,f,t),lv,-1e9,1e9)+Math.random()*(lv===0?140:lv===1?35:8);if(v>bv){bv=v;best=[f,t]}}return best}

/* ---------- фигуры (рисунки свои) ---------- */
const BASE='<path d="M12 39h21l-1.5-4.5h-18z"/>';
const PC={p:'<circle cx="22.500" cy="14" r="5.500"/><path d="M19 19h7c0 6 3 9 5 15.500H14c2-6.500 5-9.500 5-15.500z"/>'+BASE,
 r:'<path d="M12 8h5v4h3V8h5v4h3V8h5v9l-3.500 3 1.500 14.500H14L15.500 20 12 17z"/>'+BASE,
 n:'<path d="M14 34.500c0-9 8-10 8-17l-6.500 4.500-4.500-3 6-9 1-4.500 4.500 3.500C31 10 33.500 19 32 34.500z"/><circle class="e" cx="20" cy="13.500" r="1.300"/>'+BASE,
 b:'<circle cx="22.500" cy="7" r="2.500"/><path d="M22.500 9.500c7 5 8.500 12 4 16.500 1 4 3 6 4.500 8.500H14c1.500-2.500 3.500-4.500 4.500-8.500-4.500-4.500-3-11.500 4-16.500z"/><path class="l" d="M22.500 14v7M19 17.500h7"/>'+BASE,
 q:'<path d="M9 13l6 9 2-12 5.500 11L28 10l2 12 6-9-4 21.500H13z"/><circle cx="9" cy="12" r="2.200"/><circle cx="17" cy="9" r="2.200"/><circle cx="28" cy="9" r="2.200"/><circle cx="36" cy="12" r="2.200"/>'+BASE,
 k:'<path d="M20.800 4h3.400v3h3v3.400h-3V14h-3.400v-3.600h-3V7h3z"/><path d="M22.500 15c4-5 13-3 11.500 5-.7 4-4 6-4 14.500H15c0-8.500-3.300-10.500-4-14.500-1.500-8 7.500-10 11.500-5z"/>'+BASE};
const pcs=p=>`<svg viewBox="0 0 45 45" class="pc ${isW(p)?'w':'b'}" aria-hidden="true">${PC[p.toLowerCase()]}</svg>`;
const NM={p:'пешка',r:'ладья',n:'конь',b:'слон',q:'ферзь',k:'король'},sqn=i=>'abcdefgh'[i&7]+(8-(i>>3));

/* ---------- партия ---------- */
let G=null,tm=null,cl=null;
const WHY={mate:'Мат',resign:'Соперник сдался',time:'Время вышло',agree:'Ничья по согласию',stale:'Пат: ходить нечем',few:'Мало фигур для мата',rep:'Позиция повторилась три раза',fifty:'50 ходов без взятий'};
const ava=x=>`<i class="ch-av">${H().ini(x)}</i>`,nm=x=>esc(x.first+' '+x.last)+(x.cls?`<small>${esc(x.cls)}</small>`:'');
function open(g){close(true);const o=document.createElement('div');o.id='chx';o.className='chx';document.body.appendChild(o);document.body.style.overflow='hidden';G={s:g,sel:-1,t0:Date.now(),o,anim:null,prev:null};closeModal();
  o.addEventListener('pointerdown',down);o.addEventListener('pointermove',mvp);o.addEventListener('pointerup',up);o.addEventListener('pointercancel',()=>{if(G)G.drag=null;draw()});o.addEventListener('click',clk);draw();cl=setInterval(clock,250);if(!g.bot)loop()}
function close(q){clearTimeout(tm);clearInterval(cl);if(G){G.o.remove();G=null;document.body.style.overflow=''}if(!q){H().inval('chess');if(route()!=='chess'&&stu())go('chess');else render()}}
const live=()=>G&&G.s.st==='on',mine=()=>live()&&G.s.w===(G.s.me==='w')&&!G.wait;
/* ход заранее: выбирается, пока думает соперник, и делается сам, если он возможен по правилам */
function preT(f){const s=G.s,p=s.b[f],w=s.me==='w',o=[];if(p==='.'||isW(p)!==w)return o;const u=p.toUpperCase(),fr=f>>3,fc=f&7,fw=w?-1:1,h=w?56:0;for(let t=0;t<64;t++){if(t===f)continue;const dr=(t>>3)-fr,dc=(t&7)-fc,a=Math.abs(dr),b=Math.abs(dc);
  if(u==='N'?a*b===2:u==='K'?Math.max(a,b)===1||(f===h+4&&!dr&&b===2&&s.cas.includes(dc>0?(w?'K':'k'):(w?'Q':'q'))):u==='P'?(b<2&&dr===fw)||(!dc&&dr===2*fw&&fr===(w?6:1)):(u!=='B'&&(!dr||!dc))||(u!=='R'&&a===b))o.push(t)}return o}
const can=i=>mine()?moves(G.s,i).map(m=>m[1]):live()?preT(i):[];
function runPre(){if(!G||!G.pre||!mine()||G.drag)return;const[f,t]=G.pre;G.pre=null;const s=G.s,p=s.b[f].toLowerCase()==='p'&&(t<8||t>55);if(next(s,f,t,p?'q':'')){play(f,t,p?'q':'')}else{G.err='Ход, выбранный заранее, уже невозможен. Выбери другой';draw();setTimeout(()=>{if(G&&G.err){G.err='';draw()}},2600)}}
function left(w){const s=G.s;let v=w?s.wt:s.bt;if(s.st==='on'&&s.w===w&&!s.bot)v-=Date.now()-G.t0;return Math.max(0,v)}
const mmss=v=>{const s=Math.ceil(v/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function clock(){if(!G||G.s.bot)return;for(const k of['w','b']){const e=G.o.querySelector('[data-ck='+k+']');if(!e)continue;const v=left(k==='w');e.textContent=mmss(v);e.classList.toggle('low',v<30000&&G.s.st==='on');}}
function taken(w){const c={};for(const p of START)if(isW(p)!==w&&p!=='.')c[p]=(c[p]||0)+1;for(const p of G.s.b)if(c[p])c[p]--;return'qrbnp'.split('').map(k=>{const p=w?k:k.toUpperCase();return c[p]>0?`<span>${pcs(p)}${c[p]>1?`<em>${c[p]}</em>`:''}</span>`:''}).join('')}
function bar(w){const s=G.s,me1=(s.me==='w')===w,x=me1?{first:me?me.first:'Ты',last:me?me.last:'',cls:me&&me.cls&&me.cls.name}:s.opp;return `<div class="ch-bar${live()&&s.w===w?' act':''}">${ava(x)}<div class="ch-nm"><b>${esc(x.first+' '+x.last)}${x.cls?`<small>${esc(x.cls)}</small>`:''}</b><div class="ch-tk" aria-label="Съеденные фигуры">${taken(w)}</div></div>${s.bot?'':`<time data-ck="${w?'w':'b'}">${mmss(left(w))}</time>`}</div>`}
function board(){const s=G.s,fl=s.me==='b',L=s.mv?s.mv.split(' ').pop().split('-').map(x=>parseInt(x)):[],mv=G.sel>=0?can(G.sel):[],pr=live()&&!mine(),ck=chk(s)?s.b.indexOf(s.w?'K':'k'):-1;let h='';
  for(let k=0;k<64;k++){const i=fl?63-k:k,p=s.b[i],r=i>>3,c=i&7;h+=`<div class="sq ${(r+c)%2?'d':'l'}${L.includes(i)?' last':''}${G.sel===i?' sel':''}${ck===i?' shah':''}${G.pre&&G.pre.includes(i)?' pre':''}${pr&&mv.includes(i)?' pm':''}${mv.includes(i)&&!own(i)?p==='.'&&(pr||i!==s.ep)?' can':' eat':''}" data-s="${i}" role="button" aria-label="${sqn(i)}${p!=='.'?', '+(isW(p)?'белые':'чёрные')+', '+NM[p.toLowerCase()]:''}">${k%8===0?`<u class="r">${8-r}</u>`:''}${k>55?`<u class="f">${'abcdefgh'[c]}</u>`:''}${p==='.'?'':pcs(p)}</div>`}return h}
function status(){const s=G.s;if(s.st!=='on')return'';if(G.err)return G.err;if(s.draw==='me')return'Ничья предложена, ждём ответа';if(mine())return chk(s)?'Тебе шах! Защити короля':'Твой ход';return G.pre?'Ход выбран заранее. Нажми на доску, чтобы отменить':(s.bot?'Компьютер думает…':'Ход соперника')+'. Свой ход можно выбрать заранее'}
function draw(){if(!G)return;const s=G.s,w=s.me==='w',my=s.mv?s.mv.split(' '):[],end=s.st!=='on';let res='';
  if(end){const d=s.res==='1/2',win=!d&&(s.res==='1-0')===w,no=s.st==='no';res=`<div class="ch-end"><div class="ch-ec ${no||d?'':win?'win':'lose'}"><h2>${no?'Партия не состоялась':d?'Ничья':win?'Победа!':'Поражение'}</h2><p>${no?'Соперник не сделал первый ход.':s.why==='resign'&&!win?'Партия сдана':WHY[s.why]||''}</p>${no||s.bot?s.bot?'<p>Это тренировка, баллы не начисляются.</p>':'':`<strong>${s.pts?win?'+3 балла':d?'+1 балл':'0 баллов':'Без баллов'}</strong>${s.pts?'':'<p>Баллы дают за первые три партии в день с одним соперником и не дают, если партия закончилась слишком быстро.</p>'}`}<div class="ch-bt"><button class="btn gold big" data-c="again">${s.bot?'Ещё раз':'Реванш'}</button><button class="btn glass big" data-c="exit">К турниру</button></div></div></div>`}
  const pr=G.pro?`<div class="ch-end"><div class="ch-ec"><h2>Во что превратить пешку?</h2><div class="ch-pr">${['q','r','b','n'].map(k=>`<button data-c="pro" data-k="${k}" aria-label="${NM[k]}">${pcs(w?k.toUpperCase():k)}</button>`).join('')}</div></div></div>`:'';
  const off=s.draw==='opp'?`<div class="ch-off"><b>Соперник предлагает ничью</b><button class="btn gold" data-c="draw">Согласиться</button><button class="btn glass" data-c="nodraw">Играть дальше</button></div>`:'';
  G.o.innerHTML=`<div class="ch-in"><div class="ch-main">${bar(!w)}<div class="ch-bd" id="chB">${board()}</div>${bar(w)}</div><aside class="ch-side"><h2>${s.bot?'Тренировка':'Турнир месяца'}</h2><p class="ch-st" aria-live="polite">${status()}</p>${off}<ol class="ch-mv">${my.map((m,i)=>i%2?'':`<li>${mvn(m)}${my[i+1]?`<span>${mvn(my[i+1])}</span>`:''}</li>`).join('')}</ol><div class="ch-act">${end?'':`${s.bot?'':`<button class="btn glass" data-c="draw" ${s.draw?'disabled':''}>Ничья</button>`}<button class="btn glass" data-c="resign">Сдаться</button>`}${s.bot&&!end?'<button class="btn glass" data-c="exit">Выйти</button>':''}</div></aside>${res}${pr}</div>`;
  const l=G.o.querySelector('.ch-mv');if(l)l.scrollTop=l.scrollHeight;
  if(G.anim){const[f,t]=G.anim;G.anim=null;const a=G.o.querySelector(`[data-s="${f}"]`),z=G.o.querySelector(`[data-s="${t}"]`),p=z&&z.querySelector('.pc');if(p&&a&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const A=a.getBoundingClientRect(),Z=z.getBoundingClientRect();z.style.zIndex=5;p.animate([{transform:`translate(${A.left-Z.left}px,${A.top-Z.top}px)`},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'})}}}
const own=i=>{const p=G.s.b[i];return p!=='.'&&isW(p)===(G.s.me==='w')};
const mvn=m=>{const[f,t]=m.split('-');return sqn(+f)+' '+sqn(parseInt(t))};
const sqAt=e=>{const x=document.elementFromPoint(e.clientX,e.clientY),q=x&&x.closest&&x.closest('.sq');return q?+q.dataset.s:-1};
function down(e){if(!G||!live()||G.pro)return;const q=e.target.closest('.sq');if(!q)return;e.preventDefault();const i=+q.dataset.s,p=G.s.b[i];
  if(G.pre){G.pre=null;G.sel=-1;return draw()}
  if(G.sel>=0&&G.sel!==i&&can(G.sel).includes(i)&&(mine()||p==='.'||isW(p)!==(G.s.me==='w')))return go2(G.sel,i);
  if(p!=='.'&&isW(p)===(G.s.me==='w')){G.err='';G.sel=G.sel===i?-1:i;draw();if(G.sel===i)G.drag={i,x:e.clientX,y:e.clientY}}else if(G.sel>=0){G.sel=-1;draw()}}
function mvp(e){const d=G&&G.drag;if(!d)return;const p=G.o.querySelector(`[data-s="${d.i}"] .pc`);if(p){p.style.transform=`translate(${e.clientX-d.x}px,${e.clientY-d.y}px) scale(1.15)`;p.parentNode.style.zIndex=9;p.style.pointerEvents='none';d.m=d.m||Math.abs(e.clientX-d.x)+Math.abs(e.clientY-d.y)>8}}
function up(e){const d=G&&G.drag;if(!d)return;G.drag=null;if(!d.m)return;const t=sqAt(e);if(t>=0&&t!==d.i&&can(d.i).includes(t))go2(d.i,t,true);else{draw();runPre()}}
function go2(f,t,drag){if(mine())return play(f,t,null,drag);G.pre=[f,t];G.sel=-1;draw()}
function play(f,t,pr,drag){const s=G.s,p=s.b[f].toLowerCase()==='p'&&(t>>3===0||t>>3===7);if(p&&!pr){G.pro=[f,t];return draw()}G.pro=null;G.sel=-1;const n=next(s,f,t,pr),ply=s.ply;if(!n)return draw();
  const wt=left(true),bt=left(false);Object.assign(s,n,{wt,bt,draw:s.draw==='opp'?null:s.draw});G.t0=Date.now();G.anim=drag?null:[f,t];
  if(s.bot){fin();draw();if(live())setTimeout(botMove,450);return}
  G.wait=true;draw();rpc('sc_chess',{p_op:'move',p:{id:s.id,f,to:t,pr:pr||'',n:ply}}).then(v=>{if(!G||G.s.id!==s.id)return;G.wait=false;take(v)},e=>{if(!G||G.s.id!==s.id)return;G.wait=false;G.err=esc(e.message);sync()})}
function fin(){const s=G.s,no=!moves(s).length;if(no){s.st='end';if(chk(s)){s.res=s.w?'0-1':'1-0';s.why='mate'}else{s.res='1/2';s.why='stale'}}else if(poor(s.b)){s.st='end';s.res='1/2';s.why='few'}else if(s.half>=100){s.st='end';s.res='1/2';s.why='fifty'}}
function botMove(){if(!live()||!G.s.bot||mine())return;const s=G.s,m=think(s,s.lv);if(!m)return;const n=next(s,m[0],m[1],'q');Object.assign(s,n);G.anim=m;fin();if(!live())G.pre=null;draw();setTimeout(runPre,260)}
function take(v){if(!G||G.wait)return;const s=G.s,ch=v.ply!==s.ply||v.st!==s.st||v.draw!==s.draw||G.err;if(v.ply<s.ply)return;if(v.ply>s.ply&&v.mv){const l=v.mv.split(' ').pop().split('-');G.anim=[+l[0],parseInt(l[1])]}G.s=v;G.t0=Date.now();if(G.sel>=0&&(v.b[G.sel]==='.'||isW(v.b[G.sel])!==(v.me==='w')))G.sel=-1;if(v.st!=='on'){G.pre=null;G.sel=-1}if(ch&&!G.drag){G.err='';draw()}else clock();if(G.pre&&mine())setTimeout(runPre,200)}
async function sync(){if(!G||G.s.bot)return;const id=G.s.id;try{const v=await rpc('sc_chess',{p_op:'get',p:{id}});if(G&&G.s.id===id){if(G.err){G.s=v;G.t0=Date.now();draw();setTimeout(()=>{if(G){G.err='';draw()}},2500)}else take(v)}}catch(e){}}
function loop(){clearTimeout(tm);if(!G||G.s.bot||G.s.st!=='on')return;tm=setTimeout(async()=>{if(!G)return;if(!G.wait&&!G.drag)await sync();loop()},document.hidden?6000:mine()?2600:1100)}
function clk(e){const b=e.target.closest('[data-c]');if(!b||!G)return;const c=b.dataset.c,s=G.s;
  if(c==='pro'){const[f,t]=G.pro;return play(f,t,b.dataset.k)}if(c==='exit')return close();
  if(c==='again'){if(s.bot)return bot(s.lv);const o=s.opp;close();return ask(o.id,o.first,s.mins)}
  if(c==='resign'){if(!b.dataset.y){b.dataset.y=1;b.textContent='Точно сдаться?';b.classList.add('warn');setTimeout(()=>{if(b.isConnected){delete b.dataset.y;b.textContent='Сдаться';b.classList.remove('warn')}},3500);return}
    if(s.bot){s.st='end';s.res=s.me==='w'?'0-1':'1-0';s.why='resign';return draw()}}
  if(['resign','draw','nodraw'].includes(c)){b.disabled=true;rpc('sc_chess',{p_op:c,p:{id:s.id}}).then(v=>{if(G&&G.s.id===v.id){G.s=v;G.t0=Date.now();draw()}},x=>{if(G){G.err=esc(x.message);draw();setTimeout(()=>{if(G){G.err='';draw()}},3000)}})}}
function bot(lv){const w=Math.random()<.5;open({bot:1,lv,st:'on',b:START,w:true,cas:'KQkq',ep:-1,half:0,ply:0,mv:'',me:w?'w':'b',opp:{first:'Компьютер',last:['лёгкий','средний','сильный'][lv]},wt:0,bt:0});if(!w)setTimeout(botMove,600)}
async function join(id){try{open(await rpc('sc_chess',{p_op:'get',p:{id}}))}catch(e){toast(e.message,true)}}

/* ---------- поиск соперника и вызовы ---------- */
let sk=null;
A['ch-play']=()=>{openModal('<div class="s-ring ch-sk"><i>'+ic('knight')+'</i><h2>Ищем соперника…</h2><p id="chN">Вызов уходит ученикам, которые сейчас на сайте</p><div class="row ch-rw"><button class="btn big" data-a="ch-stop">Отмена</button><button class="btn pri big" data-a="ch-bot">Пока с компьютером</button></div></div>');clearTimeout(sk);seek()};
async function seek(){sk=null;if(!$('.ch-sk'))return stopSeek();try{const r=await rpc('sc_chess',{p_op:'seek',p:{on:true}});if(!$('.ch-sk')&&!r.game)return stopSeek();if(r.game)return join(r.game);const n=$('#chN');if(n)n.textContent=r.n?`Сейчас на сайте: ${plural(r.n,'ученик','ученика','учеников')}. Ждём, кто примет вызов`:'Сейчас никого нет на сайте. Можно подождать или потренироваться с компьютером';sk=setTimeout(seek,3000)}catch(e){closeModal();toast(e.message,true)}}
function stopSeek(){clearTimeout(sk);sk=null;rpc('sc_chess',{p_op:'seek',p:{on:false}}).catch(()=>{})}
A['ch-stop']=()=>{closeModal();stopSeek()};
A['ch-bot']=()=>{if($('.ch-sk'))stopSeek();openModal(`<h2>Тренировка с компьютером</h2><p class="muted">Баллы за неё не начисляются.</p><div class="ch-lv">${['Лёгкий','Средний','Сильный'].map((x,i)=>`<button class="btn big" data-a="ch-bot2" data-l="${i}">${x}</button>`).join('')}</div><div class="row"><span class="sp"></span><button class="btn" data-a="close">Отмена</button></div>`)};
A['ch-bot2']=d=>{closeModal();bot(+d.l)};A['ch-open']=d=>join(d.id);
function ask(id,n,m){X().f.chm=m||10;openModal(`<h2>Вызов: ${esc(n)}</h2><p class="muted">Сколько минут каждому на всю партию?</p><div class="ch-lv">${[5,10,15].map(x=>`<button class="btn big${x===10?' pri':''}" data-a="ch-ask2" data-id="${id}" data-n="${esc(n)}" data-m="${x}">${x} минут</button>`).join('')}</div><div class="row"><span class="sp"></span><button class="btn" data-a="close">Отмена</button></div>`)}
A['ch-ask']=d=>ask(d.id,d.n);
A['ch-ask2']=async d=>{closeModal();try{const r=await rpc('sc_chess',{p_op:'ask',p:{to:d.id,mins:+d.m}});toast(r.on?`Вызов отправлен. Ждём ответа: ${d.n}`:`${d.n} сейчас не на сайте. Вызов придёт при следующем входе`);H().inval('chess');render()}catch(e){toast(e.message,true)}};
A['ch-ans']=async d=>{closeModal();try{const r=await rpc('sc_chess',{p_op:'ans',p:{id:d.id,ok:d.ok==='1'}});H().inval('chess');if(r.game)join(r.game);else render()}catch(e){toast(e.message,true);H().inval('chess');render()}};
A['ch-take']=async d=>{closeModal();try{join((await rpc('sc_chess',{p_op:'take',p:{id:d.id}})).game)}catch(e){toast(e.message,true)}};
A['ch-dnd']=async d=>{try{await rpc('sc_chess',{p_op:'dnd',p:{v:d.v==='1'}});H().inval('chess');render()}catch(e){toast(e.message,true)}};
const seen={},MON=m=>new Date(m+'T12:00').toLocaleDateString('ru-RU',{month:'long'}),MONG=m=>new Date(m+'T12:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'}).replace(/^\d+\s/,'');
const modalOpen=()=>!!document.querySelector('.modal,.modal-bg,dialog[open],.mdl,#modal *'),typing=()=>/^(INPUT|TEXTAREA)$/.test((document.activeElement||{}).tagName||'');
const busy=()=>!!G||!!(W.CALL&&W.CALL.active)||/^(join|s-)/.test(route())||!!$('.u-pq');
let pg=null;
async function ping(){clearTimeout(pg);pg=setTimeout(ping,document.hidden?25000:route()==='chess'?5000:9000);if(!on()||!me||!ls('kl-tok')||sk||(G&&!G.s.bot))return;const u=me.uid;
  try{const r=await rpc('sc_chess',{p_op:'ping',p:{busy:busy()}});if(!me||me.uid!==u||!r)return;
    if(stu()){if(r.game&&!G&&!seen['g'+r.game]&&!busy()){seen['g'+r.game]=1;return join(r.game)}
      if(route()==='chess'&&!G)H().refresh('chess',()=>rpc('sc_chess',{p_op:'home',p:{}}));
      if(!modalOpen()&&!typing()&&!busy()){const c=(r.in||[]).find(x=>!seen[x.id]);
        if(c){seen[c.id]=1;return openModal(`<div class="s-ring"><i>${H().ini(c.who)}</i><h2>${esc(c.who.first+' '+c.who.last)}</h2><p>${esc(c.who.cls||'')} вызывает тебя на партию, ${c.mins} минут</p><div class="row"><button class="btn big" data-a="ch-ans" data-id="${c.id}" data-ok="0">Отказаться</button><button class="btn pri big" data-a="ch-ans" data-id="${c.id}" data-ok="1">Принять</button></div></div>`)}
        if(r.seek&&(!seen['s'+r.seek.id]||Date.now()-seen['s'+r.seek.id]>12e4)){seen['s'+r.seek.id]=Date.now();return openModal(`<div class="s-ring"><i>${H().ini(r.seek)}</i><h2>${esc(r.seek.first+' '+r.seek.last)}</h2><p>${esc(r.seek.cls||'')} ищет соперника в шахматы. Сыграешь?</p><div class="row"><button class="btn big" data-a="close">Не сейчас</button><button class="btn pri big" data-a="ch-take" data-id="${r.seek.id}">Играть</button></div></div>`)}}}
    if(r.champ&&r.champ.l&&!modalOpen()&&!busy()&&ls('kl-champ')!==r.champ.m){ls('kl-champ',r.champ.m);const L=r.champ.l,my=L.some(x=>x.id===me.uid);openModal(`<div class="s-ring ch-cup"><i>${ic('trophy')}</i><h2>${my?'Ты чемпион!':L.length>1?'Чемпионы школы':'Чемпион школы'}</h2><p>Шахматный турнир, ${MON(r.champ.m)}</p>${L.slice(0,4).map(x=>`<b>${esc(x.first+' '+x.last)}${x.cls?', '+esc(x.cls):''}</b><span>${plural(x.pts,'балл','балла','баллов')}</span>`).join('')}<button class="btn pri big" data-a="close">Отлично</button></div>`)}
  }catch(e){}}
setTimeout(ping,4000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ping()});

/* ---------- страница турнира ---------- */
const DEMO={m:'',top:[['Алиев','Тимур','8 «R»',27,9,0,1],['Каримова','Лола','7 «P»',22,7,1,2],['Юсупов','Амир','9 «C»',19,6,1,3],['Рахимов','Ислом','7 «R»',13,4,1,4],['Назарова','Камила','8 «P»',10,3,1,3]].map((x,i)=>({id:'d'+i,last:x[0],first:x[1],cls:x[2],pts:x[3],w:x[4],d:x[5],l:x[6],place:i+1}))};
const table=(v,id)=>{const T=v.top,P=T.slice(0,3),ord=[P[1],P[0],P[2]];return T.length?`<div class="ch-pod">${ord.map(x=>x?`<div class="p${T.indexOf(x)+1}"><i>${H().ini(x)}</i><b>${esc(x.first+' '+x.last)}</b><small>${esc(x.cls||'')}</small><strong>${x.pts}</strong><em>${x.place}</em></div>`:'<div class="nil"></div>').join('')}</div>${T.length>3?`<ol class="ch-top">${T.slice(3).map(x=>`<li class="${x.id===id?'me':''}"><em>${x.place}</em><b>${esc(x.first+' '+x.last)}<small>${esc(x.cls||'')}</small></b><span>${x.w} поб., ${x.d} нич.</span><strong>${x.pts}</strong></li>`).join('')}</ol>`:''}`:'<div class="s-no">В этом месяце ещё никто не играл. Стань первым!</div>'};
const daysLeft=()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-d.getDate()+1};
const champs=v=>(v.champs||[]).length?`<section class="s-card"><h2>Чемпионы прошлых месяцев</h2><div class="ch-old">${v.champs.map(c=>`<div>${ic('trophy')}<b>${c.l.map(x=>esc(x.first+' '+x.last)+(x.cls?', '+esc(x.cls):'')).join('; ')}</b><span>${MON(c.m)}, ${plural(c.l[0].pts,'балл','балла','баллов')}</span></div>`).join('')}</div></section>`:'';
const man=(x,btn)=>`<div class="ch-man">${ava(x)}<b>${nm(x)}</b>${x.on===false?'<span>не на сайте</span>':x.busy?'<span>играет</span>':''}${btn}</div>`,call=x=>x.busy?'':`<button class="btn small pri" data-a="ch-ask" data-id="${x.id}" data-n="${esc(x.first+' '+x.last)}">Вызвать</button>`;
W.chessView=()=>{const demo=!on()||!stu(),C=demo?{v:DEMO}:H().use('chess',()=>rpc('sc_chess',{p_op:'home',p:{}})),v=C.v,mon=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long'}).replace(/^\d+\s/,''),n=daysLeft();
  const hero=`<section class="ch-hero"><div class="ch-hb" aria-hidden="true">${'<i></i>'.repeat(16)}</div><div class="ch-hk" aria-hidden="true">${pcs('N')}</div><div class="ch-ht"><small>Турнир ${mon}, ${n===1?'последний день':'осталось '+plural(n,'день','дня','дней')}</small><h1>Шахматы</h1>${v&&!demo?`<p>${v.me?`У тебя ${plural(v.me.pts,'балл','балла','баллов')}, место ${v.me.place}`:'Победа даёт 3 балла, ничья 1. Сыграй первую партию!'}</p>`:'<p>Победа даёт 3 балла, ничья 1. Лидер месяца становится чемпионом школы.</p>'}<div class="ch-hbt">${v&&v.game?`<button class="btn gold big" data-a="ch-open" data-id="${v.game}">Вернуться в партию</button>`:demo?'':`<button class="btn gold big" data-a="ch-play">${ic('play')}Играть</button>`}<button class="btn ${demo?'gold':'glass'} big" data-a="ch-bot">С компьютером</button></div></div></section>`;
  if(!v)return hero+H().wait(C);
  if(demo)return hero+`<section class="s-card"><h2>Лучшие в этом месяце</h2><p class="muted">Пример: имена и баллы вымышлены. Играть с другими учениками можно после входа.</p>${table(v)}</section>`;
  const q=(X().f.chq||'').trim(),F=q.length>1?H().use('chf:'+q,()=>rpc('sc_chess',{p_op:'find',p:{q}})):null,In=v.in||[],Out=v.out||[];
  return hero+`${In.length?`<section class="s-card ch-inv"><h2>Тебя вызывают</h2>${In.map(x=>man(x.who,`<span>${x.mins} мин</span><button class="btn small" data-a="ch-ans" data-id="${x.id}" data-ok="0">Отказаться</button><button class="btn small pri" data-a="ch-ans" data-id="${x.id}" data-ok="1">Принять</button>`)).join('')}</section>`:''}
  <div class="ch-two"><section class="s-card"><h2>Лучшие в этом месяце</h2>${table(v,me.uid)}</section>
  <section class="s-card"><h2>Вызвать ученика</h2><input class="in" type="search" data-sf="chq" value="${esc(X().f.chq||'')}" placeholder="Имя или фамилия" aria-label="Найти ученика"><div class="ch-list">${F?(!F.v?H().wait(F):F.v.length?F.v.map(x=>man(x,call(x))).join(''):'<p class="s-no">Такого ученика на сайте нет. Проверь имя.</p>'):v.on.length?'<h3>Сейчас на сайте</h3>'+v.on.map(x=>man(x,call(x))).join(''):'<p class="s-no">Сейчас на сайте только ты. Найди друга по имени: вызов придёт ему при входе.</p>'}</div>${Out.length?`<h3>Ждут ответа</h3>${Out.map(x=>man(x.who,`<button class="btn small" data-a="ch-ans" data-id="${x.id}" data-ok="0">Отменить</button>`)).join('')}`:''}
  <button class="u-a" data-a="ch-dnd" data-v="${v.dnd?0:1}">${v.dnd?'Снова принимать вызовы':'Не присылать мне вызовы'}</button></section></div>
  ${(v.last||[]).length?`<section class="s-card"><h2>Твои последние партии</h2><div class="ch-old">${v.last.map(x=>`<div><i class="r-${x.r}">${x.r==='w'?'Победа':x.r==='d'?'Ничья':'Проигрыш'}</i><b>${esc(x.who.first+' '+x.who.last)}${x.who.cls?', '+esc(x.who.cls):''}</b><span>${x.pts?x.r==='w'?'+3':x.r==='d'?'+1':'0':'без баллов'}</span></div>`).join('')}</div></section>`:''}${champs(v)}
  <section class="s-card ch-rl"><h2>Правила турнира</h2><p>Каждый месяц все начинают с нуля. Победа: 3 балла. Ничья: 1 балл. Если баллов поровну, выше тот, у кого больше побед.</p><p>Пока соперник думает, можно выбрать свой ход заранее: он сделается сам сразу после его хода.</p><p>С одним соперником баллы дают только за первые три партии в день. Не успел сделать ход до конца времени, значит, проиграл.</p></section>`};
W.chessAdmin=()=>{const C=H().use('chess',()=>rpc('sc_chess',{p_op:'home',p:{}}));return `<div class="ad-hd"><h1>Шахматный турнир</h1></div>${!C.v?H().wait(C):`<section class="s-card ch-light"><h2>Лучшие в этом месяце</h2><p class="muted">Победа 3 балла, ничья 1. Первого числа объявляется чемпион, и счёт начинается заново.</p>${table(C.v)}</section>${champs(C.v).replace('s-card','s-card ch-light')}`}`};
let ft;document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.sf==='chq'){clearTimeout(ft);ft=setTimeout(()=>H().keep(),350)}});
window.addEventListener('hashchange',()=>{if(route()==='chess'&&on()&&me&&H())H().refresh('chess',()=>rpc('sc_chess',{p_op:'home',p:{}})).catch(()=>{})});
W.CHESS={open,close,bot,get G(){return G}};
})();
