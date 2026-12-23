/* Diplomat Класс — инструменты предметов, генератор презентаций, контрольная работа. By Mirtemirov Ozodbek */
(function(){
const W=window;
/* ================= ТАБЛИЦА МЕНДЕЛЕЕВА ================= */
const EL_RAW='H|Водород|1.008,He|Гелий|4.0026,Li|Литий|6.94,Be|Бериллий|9.0122,B|Бор|10.81,C|Углерод|12.011,N|Азот|14.007,O|Кислород|15.999,F|Фтор|18.998,Ne|Неон|20.18,Na|Натрий|22.99,Mg|Магний|24.305,Al|Алюминий|26.982,Si|Кремний|28.085,P|Фосфор|30.974,S|Сера|32.06,Cl|Хлор|35.45,Ar|Аргон|39.948,K|Калий|39.098,Ca|Кальций|40.078,Sc|Скандий|44.956,Ti|Титан|47.867,V|Ванадий|50.942,Cr|Хром|51.996,Mn|Марганец|54.938,Fe|Железо|55.845,Co|Кобальт|58.933,Ni|Никель|58.693,Cu|Медь|63.546,Zn|Цинк|65.38,Ga|Галлий|69.723,Ge|Германий|72.63,As|Мышьяк|74.922,Se|Селен|78.971,Br|Бром|79.904,Kr|Криптон|83.798,Rb|Рубидий|85.468,Sr|Стронций|87.62,Y|Иттрий|88.906,Zr|Цирконий|91.224,Nb|Ниобий|92.906,Mo|Молибден|95.95,Tc|Технеций|98,Ru|Рутений|101.07,Rh|Родий|102.91,Pd|Палладий|106.42,Ag|Серебро|107.87,Cd|Кадмий|112.41,In|Индий|114.82,Sn|Олово|118.71,Sb|Сурьма|121.76,Te|Теллур|127.6,I|Иод|126.9,Xe|Ксенон|131.29,Cs|Цезий|132.91,Ba|Барий|137.33,La|Лантан|138.91,Ce|Церий|140.12,Pr|Празеодим|140.91,Nd|Неодим|144.24,Pm|Прометий|145,Sm|Самарий|150.36,Eu|Европий|151.96,Gd|Гадолиний|157.25,Tb|Тербий|158.93,Dy|Диспрозий|162.5,Ho|Гольмий|164.93,Er|Эрбий|167.26,Tm|Тулий|168.93,Yb|Иттербий|173.05,Lu|Лютеций|174.97,Hf|Гафний|178.49,Ta|Тантал|180.95,W|Вольфрам|183.84,Re|Рений|186.21,Os|Осмий|190.23,Ir|Иридий|192.22,Pt|Платина|195.08,Au|Золото|196.97,Hg|Ртуть|200.59,Tl|Таллий|204.38,Pb|Свинец|207.2,Bi|Висмут|208.98,Po|Полоний|209,At|Астат|210,Rn|Радон|222,Fr|Франций|223,Ra|Радий|226,Ac|Актиний|227,Th|Торий|232.04,Pa|Протактиний|231.04,U|Уран|238.03,Np|Нептуний|237,Pu|Плутоний|244,Am|Америций|243,Cm|Кюрий|247,Bk|Берклий|247,Cf|Калифорний|251,Es|Эйнштейний|252,Fm|Фермий|257,Md|Менделевий|258,No|Нобелий|259,Lr|Лоуренсий|266,Rf|Резерфордий|267,Db|Дубний|268,Sg|Сиборгий|269,Bh|Борий|270,Hs|Хассий|277,Mt|Мейтнерий|278,Ds|Дармштадтий|281,Rg|Рентгений|282,Cn|Коперниций|285,Nh|Нихоний|286,Fl|Флеровий|289,Mc|Московий|290,Lv|Ливерморий|293,Ts|Теннессин|294,Og|Оганесон|294';
const CAT_N={am:'Щелочной металл',ae:'Щёлочноземельный металл',tm:'Переходный металл',pt:'Металл',ml:'Полуметалл',nm:'Неметалл',hg:'Галоген',ng:'Благородный газ',la:'Лантаноид',ac:'Актиноид'};
function catOf(z){if(z===1)return 'nm';if([2,10,18,36,54,86,118].includes(z))return 'ng';if([9,17,35,53,85,117].includes(z))return 'hg';if([3,11,19,37,55,87].includes(z))return 'am';if([4,12,20,38,56,88].includes(z))return 'ae';
  if([5,14,32,33,51,52].includes(z))return 'ml';if([6,7,8,15,16,34].includes(z))return 'nm';if(z>=57&&z<=71)return 'la';if(z>=89&&z<=103)return 'ac';
  if((z>=21&&z<=30)||(z>=39&&z<=48)||(z>=72&&z<=80)||(z>=104&&z<=112))return 'tm';return 'pt'}
function posOf(z){const P=[[1,2],[3,10],[11,18],[19,36],[37,54],[55,86],[87,118]];let per=1;P.forEach((r,i)=>{if(z>=r[0]&&z<=r[1])per=i+1});const st=P[per-1][0],i=z-st;
  if(per===1)return{per,g:z===1?1:18,r:1,c:z===1?1:18};
  if(per<=3){const g=i<2?i+1:i+11;return{per,g,r:per,c:g}}
  if(per<=5)return{per,g:i+1,r:per,c:i+1};
  if(i<2)return{per,g:i+1,r:per,c:i+1};
  if(i<=16){return{per,g:3,r:per+3,c:i+1,f:true}} /* лантаноиды / актиноиды */
  const g=i-13;return{per,g,r:per,c:g}}
const EL=EL_RAW.split(',').map((s,i)=>{const [sym,n,m]=s.split('|');const z=i+1;return{z,sym,n,m:+m,cat:catOf(z),...posOf(z)}});
const ORB=['1s','2s','2p','3s','3p','4s','3d','4p','5s','4d','5p','6s','4f','5d','6p','7s','5f','6d','7p'],CAP={s:2,p:6,d:10,f:14};
const EXC={24:'[Ar] 3d⁵ 4s¹',29:'[Ar] 3d¹⁰ 4s¹',42:'[Kr] 4d⁵ 5s¹',47:'[Kr] 4d¹⁰ 5s¹',46:'[Kr] 4d¹⁰',79:'[Xe] 4f¹⁴ 5d¹⁰ 6s¹',78:'[Xe] 4f¹⁴ 5d⁹ 6s¹'};
const SUP=n=>String(n).replace(/\d/g,d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[d]);
function config(z){let left=z;const out=[];for(const o of ORB){if(left<=0)break;const k=Math.min(left,CAP[o[1]]);out.push([o,k]);left-=k}return out}
function shells(z){const sh={};config(z).forEach(([o,k])=>{sh[o[0]]=(sh[o[0]]||0)+k});
  if(EXC[z]){/* перенос одного электрона с s на d */ const n=EL[z-1].per;if(z===46){sh[5]=(sh[5]||0)-2;sh[4]+=2}else{sh[n]-=1;sh[n-1]+=1}}
  return Object.keys(sh).sort().map(k=>sh[k]).filter(x=>x>0)}
function cfgText(z){if(EXC[z])return EXC[z];const c=config(z);const order=[...c].sort((a,b)=>a[0][0]-b[0][0]||'spdf'.indexOf(a[0][1])-'spdf'.indexOf(b[0][1]));return order.map(([o,k])=>o+SUP(k)).join(' ')}
function molar(f){f=String(f||'').replace(/\s+/g,'').replace(/[·•*]/g,'.');if(!f)throw new Error('Введите формулу');
  const parts=f.split('.');const tot={};
  for(let p of parts){let mult=1;const m=p.match(/^(\d+)(.*)$/);if(m&&parts.length>1){mult=+m[1];p=m[2]}
    let i=0;const parse=()=>{const c={};while(i<p.length){const ch=p[i];if(ch==='('||ch==='['){i++;const inner=parse();if(p[i]!==')'&&p[i]!==']')throw new Error('Не закрыта скобка');i++;const n=num();for(const k in inner)c[k]=(c[k]||0)+inner[k]*n}
      else if(ch===')'||ch===']')return c;else if(/[A-Z]/.test(ch)){let s=ch;i++;if(i<p.length&&/[a-z]/.test(p[i])){s+=p[i];i++}if(!EL.find(e=>e.sym===s))throw new Error('Нет элемента «'+s+'»');const n=num();c[s]=(c[s]||0)+n}
      else throw new Error('Непонятный знак «'+ch+'». Пишите латиницей: H2SO4, Ca(OH)2, CuSO4·5H2O')}return c};
    const num=()=>{let s='';while(i<p.length&&/\d/.test(p[i]))s+=p[i++];return s?+s:1};
    const c=parse();if(i<p.length)throw new Error('Лишняя скобка');for(const k in c)tot[k]=(tot[k]||0)+c[k]*mult}
  const rows=Object.entries(tot).map(([s,n])=>{const e=EL.find(x=>x.sym===s);return{s,n,ar:e.m,m:e.m*n,name:e.n}});const M=rows.reduce((a,r)=>a+r.m,0);rows.forEach(r=>r.w=r.m/M*100);return{M,rows}}

/* ================= ФИЗИКА / МАТЕМАТИКА / АНГЛИЙСКИЙ ================= */
const PHYS_C=[['Ускорение свободного падения','g','9,8 м/с²'],['Скорость света в вакууме','c','3·10⁸ м/с'],['Гравитационная постоянная','G','6,67·10⁻¹¹ Н·м²/кг²'],['Заряд электрона','e','1,6·10⁻¹⁹ Кл'],['Масса электрона','mₑ','9,1·10⁻³¹ кг'],['Масса протона','mₚ','1,67·10⁻²⁷ кг'],['Постоянная Авогадро','Nₐ','6,02·10²³ моль⁻¹'],['Универсальная газовая постоянная','R','8,31 Дж/(моль·К)'],['Постоянная Больцмана','k','1,38·10⁻²³ Дж/К'],['Постоянная Планка','h','6,63·10⁻³⁴ Дж·с'],['Электрическая постоянная','ε₀','8,85·10⁻¹² Ф/м'],['Коэффициент в законе Кулона','k','9·10⁹ Н·м²/Кл²'],['Нормальное атмосферное давление','p₀','101 325 Па'],['Плотность воды','ρ','1000 кг/м³'],['Удельная теплоёмкость воды','c','4200 Дж/(кг·°C)'],['Скорость звука в воздухе','v','≈340 м/с'],['Абсолютный ноль','T₀','0 К = −273 °C']];
const PHYS_F=[['Механика',[['Скорость','v = s / t'],['Путь при равномерном движении','s = v·t'],['Ускорение','a = (v − v₀) / t'],['Путь при равноускоренном','s = v₀t + at²/2'],['Второй закон Ньютона','F = m·a'],['Сила тяжести','F = m·g'],['Вес тела в покое','P = m·g'],['Сила упругости (закон Гука)','F = k·Δl'],['Сила трения','F = μ·N'],['Импульс','p = m·v'],['Плотность','ρ = m / V'],['Давление','p = F / S'],['Давление жидкости','p = ρ·g·h'],['Сила Архимеда','Fₐ = ρ·g·V'],['Работа','A = F·s'],['Мощность','N = A / t'],['Кинетическая энергия','Eₖ = m·v² / 2'],['Потенциальная энергия','Eₚ = m·g·h'],['Момент силы','M = F·l'],['Закон всемирного тяготения','F = G·m₁m₂ / r²']]],
 ['Тепловые явления',[['Количество теплоты','Q = c·m·(t₂ − t₁)'],['Плавление','Q = λ·m'],['Парообразование','Q = L·m'],['Сгорание топлива','Q = q·m'],['КПД','η = Aполезн / Aзатр · 100%'],['Уравнение Менделеева — Клапейрона','pV = (m/M)·R·T'],['Температура','T = t + 273']]],
 ['Электричество',[['Сила тока','I = q / t'],['Закон Ома','I = U / R'],['Сопротивление проводника','R = ρ·l / S'],['Последовательное соединение','R = R₁ + R₂'],['Параллельное соединение','1/R = 1/R₁ + 1/R₂'],['Работа тока','A = U·I·t'],['Мощность тока','P = U·I'],['Закон Джоуля — Ленца','Q = I²·R·t'],['Закон Кулона','F = k·q₁q₂ / r²']]],
 ['Колебания и оптика',[['Период','T = t / N'],['Частота','ν = 1 / T'],['Длина волны','λ = v·T = v / ν'],['Математический маятник','T = 2π√(l / g)'],['Оптическая сила линзы','D = 1 / F'],['Формула тонкой линзы','1/F = 1/d + 1/f'],['Энергия фотона','E = h·ν']]]];
const MATH_F=[['Сокращённое умножение',[['Квадрат суммы','(a + b)² = a² + 2ab + b²'],['Квадрат разности','(a − b)² = a² − 2ab + b²'],['Разность квадратов','a² − b² = (a − b)(a + b)'],['Куб суммы','(a + b)³ = a³ + 3a²b + 3ab² + b³'],['Сумма кубов','a³ + b³ = (a + b)(a² − ab + b²)'],['Разность кубов','a³ − b³ = (a − b)(a² + ab + b²)']]],
 ['Степени и корни',[['Умножение степеней','aᵐ · aⁿ = aᵐ⁺ⁿ'],['Деление степеней','aᵐ : aⁿ = aᵐ⁻ⁿ'],['Степень степени','(aᵐ)ⁿ = aᵐⁿ'],['Нулевая степень','a⁰ = 1'],['Отрицательная степень','a⁻ⁿ = 1 / aⁿ'],['Корень из произведения','√(ab) = √a · √b']]],
 ['Уравнения и функции',[['Квадратное уравнение','ax² + bx + c = 0'],['Дискриминант','D = b² − 4ac'],['Корни','x = (−b ± √D) / 2a'],['Теорема Виета','x₁ + x₂ = −b/a; x₁·x₂ = c/a'],['Линейная функция','y = kx + b'],['Вершина параболы','x₀ = −b / 2a']]],
 ['Прогрессии и проценты',[['Арифметическая: n-й член','aₙ = a₁ + d(n − 1)'],['Арифметическая: сумма','Sₙ = (a₁ + aₙ)·n / 2'],['Геометрическая: n-й член','bₙ = b₁·qⁿ⁻¹'],['Геометрическая: сумма','Sₙ = b₁(qⁿ − 1) / (q − 1)'],['p% от числа a','a·p / 100'],['Среднее арифметическое','(a₁ + … + aₙ) / n']]],
 ['Геометрия',[['Теорема Пифагора','c² = a² + b²'],['Площадь прямоугольника','S = a·b'],['Площадь треугольника','S = a·h / 2'],['Формула Герона','S = √(p(p−a)(p−b)(p−c))'],['Площадь параллелограмма','S = a·h'],['Площадь трапеции','S = (a + b)·h / 2'],['Длина окружности','C = 2πr'],['Площадь круга','S = πr²'],['Сумма углов треугольника','180°'],['Сумма углов n-угольника','180°·(n − 2)'],['Объём куба','V = a³'],['Объём параллелепипеда','V = a·b·c'],['Объём цилиндра','V = πr²h'],['Объём шара','V = 4/3 πr³']]],
 ['Тригонометрия',[['Синус','sin α = противолежащий / гипотенуза'],['Косинус','cos α = прилежащий / гипотенуза'],['Тангенс','tg α = sin α / cos α'],['Основное тождество','sin²α + cos²α = 1'],['Теорема синусов','a / sin A = b / sin B = c / sin C'],['Теорема косинусов','c² = a² + b² − 2ab·cos C']]]];
const IRR='be was/were been быть,become became become становиться,begin began begun начинать,break broke broken ломать,bring brought brought приносить,build built built строить,buy bought bought покупать,catch caught caught ловить,choose chose chosen выбирать,come came come приходить,cost cost cost стоить,cut cut cut резать,do did done делать,draw drew drawn рисовать,drink drank drunk пить,drive drove driven водить,eat ate eaten есть,fall fell fallen падать,feel felt felt чувствовать,find found found находить,fly flew flown летать,forget forgot forgotten забывать,get got got получать,give gave given давать,go went gone идти,grow grew grown расти,have had had иметь,hear heard heard слышать,keep kept kept хранить,know knew known знать,learn learnt learnt учить,leave left left уходить,lose lost lost терять,make made made делать,meet met met встречать,pay paid paid платить,put put put класть,read read read читать,ride rode ridden ездить верхом,ring rang rung звонить,run ran run бегать,say said said сказать,see saw seen видеть,sell sold sold продавать,send sent sent отправлять,sing sang sung петь,sit sat sat сидеть,sleep slept slept спать,speak spoke spoken говорить,spend spent spent тратить,stand stood stood стоять,swim swam swum плавать,take took taken брать,teach taught taught обучать,tell told told рассказывать,think thought thought думать,throw threw thrown бросать,understand understood understood понимать,wake woke woken просыпаться,wear wore worn носить,win won won побеждать,write wrote written писать'.split(',').map(x=>{const p=x.split(' ');return [p[0],p[1],p[2],p.slice(3).join(' ')]});

/* ================= ИНСТРУМЕНТЫ: ЭКРАН ================= */
const T={tool:'',q:'',el:null,f:'H2SO4',calc:'',deg:true,tm:300,tmEnd:0,tmPaused:300,sw:0,swStart:0,pick:{n:25,v:null,hist:[]},pf:'',mf:'',iv:''};
W.TOOLS_STATE=T;
const TOOL_LIST=[
 {k:'mendeleev',n:'Таблица Менделеева',d:'Все 118 элементов, поиск, электронные формулы',s:['Химия','Естествознание','Физика','Биология']},
 {k:'molar',n:'Молярная масса',d:'Мr и массовые доли по формуле вещества',s:['Химия']},
 {k:'phys',n:'Физика: формулы и константы',d:'Формулы 7–11 классов и постоянные величины',s:['Физика','Астрономия']},
 {k:'math',n:'Математика: формулы',d:'Алгебра, геометрия, тригонометрия',s:['Математика','Алгебра','Геометрия']},
 {k:'mult',n:'Таблица умножения',d:'Большая таблица для доски',s:['Математика']},
 {k:'irr',n:'Неправильные глаголы',d:'English irregular verbs с поиском',s:['Английский язык']},
 {k:'calc',n:'Калькулятор',d:'Большой научный калькулятор',s:['*']},
 {k:'timer',n:'Таймер и секундомер',d:'Крупные цифры на весь экран',s:['*']},
 {k:'pick',n:'Кто к доске?',d:'Случайный номер ученика',s:['*']},
 {k:'board',n:'Доска для записей',d:'Рисуйте пальцем или мышью',s:['*']}];
function mySubjects(){try{return meta().subjects||[]}catch(e){return []}}
function toolsView(r){const k=r.split('-')[1]||'';T.tool=k;const ms=mySubjects();
  const mine=t=>t.s.includes('*')||t.s.some(s=>ms.includes(s));
  const list=[...TOOL_LIST].sort((a,b)=>(mine(b)-mine(a)));
  const card=t=>`<button class="tl-card${mine(t)?' mine':''}" data-a="go" data-h="tools-${t.k}"><span class="tl-ic">${tIcon(t.k)}</span><b>${t.n}</b><small>${t.d}</small><em>${t.s.includes('*')?'Для всех предметов':t.s.join(' · ')}</em><span class="go">Открыть</span></button>`;const a=list.filter(mine),b=list.filter(t=>!mine(t));
  if(!k)return `<div class="head"><div><h1>Инструменты</h1><div class="muted">Помощники для урока. Нажмите на карточку, инструмент откроется крупно, для доски.</div></div></div>
   <h2 class="hm-h">${ms.length?'Для ваших предметов':'Для всех предметов'}</h2><div class="tl-grid">${a.map(card).join('')}</div>${b.length?`<h2 class="hm-h">${ms.length?'Другие предметы':'По предметам'}</h2><div class="tl-grid">${b.map(card).join('')}</div>`:''}`;
  const t=TOOL_LIST.find(x=>x.k===k)||TOOL_LIST[0];
  return `<div class="head"><div><button class="crumb" data-a="go" data-h="tools">${ic('back')}Инструменты</button><h1>${t.n}</h1></div><span class="sp"></span><button class="btn" data-a="tl-full">На весь экран</button></div>
   <div class="tl-stage" id="tlStage">${({mendeleev:ptView,molar:molarView,phys:physView,math:mathView,mult:multView,irr:irrView,calc:calcView,timer:timerView,pick:pickView,board:boardView})[t.k]()}</div>`}
function tIcon(k){return {mendeleev:'<b>Fe</b>',molar:'<b>M</b>',phys:'<b>F=ma</b>',math:'<b>a²+b²</b>',mult:'<b>7×8</b>',irr:'<b>go</b>',calc:'<b>=</b>',timer:'<b>5:00</b>',pick:'<b>?</b>',board:'<b>abc</b>'}[k]}
W.toolsView=toolsView;
A['tl-full']=()=>{const s=$('#tlStage');if(!s)return;try{(document.fullscreenElement?document.exitFullscreen():s.requestFullscreen()).catch(()=>{})}catch(e){toast('Полный экран недоступен в этом браузере',true)}};

function ptView(){const q=T.q.trim().toLowerCase();const hit=e=>!q||e.n.toLowerCase().includes(q)||e.sym.toLowerCase()===q||e.sym.toLowerCase().startsWith(q)&&q.length<=2||String(e.z)===q;
  const cells=EL.map(e=>`<button class="pt-el c-${e.cat}${hit(e)?'':' dim'}${T.el===e.z?' on':''}" style="grid-row:${e.r};grid-column:${e.c}" data-a="pt-el" data-z="${e.z}" title="${e.n}"><i>${e.z}</i><b>${e.sym}</b><small>${e.n}</small></button>`).join('');
  const e=T.el&&EL[T.el-1];
  const card=e?`<div class="pt-card c-${e.cat}"><div class="pt-big"><i>${e.z}</i><b>${e.sym}</b><span>${e.m}</span></div><div class="pt-info"><h2>${e.n}</h2><div class="pt-kv"><span>Порядковый номер</span><b>${e.z}</b><span>Относительная атомная масса</span><b>${String(e.m).replace('.',',')}</b><span>Период</span><b>${e.per}</b><span>Группа</span><b>${e.f?(e.cat==='la'?'Лантаноиды':'Актиноиды'):e.g}</b><span>Тип</span><b>${CAT_N[e.cat]}</b><span>Протоны / электроны</span><b>${e.z}</b><span>Нейтроны (≈)</span><b>${Math.max(0,Math.round(e.m)-e.z)}</b><span>Электроны по слоям</span><b>${shells(e.z).join(', ')}</b><span>Электронная формула</span><b class="pt-cfg">${cfgText(e.z)}</b></div></div><button class="btn sq" data-a="pt-el" data-z="0" aria-label="Закрыть">✕</button></div>`:'';
  return `<div class="row" style="gap:10px;flex-wrap:wrap"><input class="in tl-search" id="ptQ" placeholder="Поиск: название, символ или номер — например «железо», «Na», «26»" value="${esc(T.q)}" autocomplete="off"><div class="pt-leg">${Object.entries(CAT_N).map(([k,v])=>`<span class="c-${k}">${v}</span>`).join('')}</div></div>
   ${card}<div class="pt-wrap"><div class="pt">${cells}<div class="pt-gap" style="grid-row:8;grid-column:1/19"></div><div class="pt-lbl" style="grid-row:6;grid-column:3">57–71</div><div class="pt-lbl" style="grid-row:7;grid-column:3">89–103</div></div></div>`}
A['pt-el']=d=>{T.el=+d.z||null;render();if(T.el){const c=document.querySelector('.pt-card');c&&c.scrollIntoView({behavior:'smooth',block:'nearest'})}};
document.addEventListener('input',e=>{const id=e.target.id;
  if(id==='ptQ'){T.q=e.target.value;const q=T.q.trim().toLowerCase();document.querySelectorAll('.pt-el').forEach(b=>{const el=EL[+b.dataset.z-1];const h=!q||el.n.toLowerCase().includes(q)||el.sym.toLowerCase()===q||(el.sym.toLowerCase().startsWith(q)&&q.length<=2)||String(el.z)===q;b.classList.toggle('dim',!h)});
    const ex=EL.filter(el=>el.n.toLowerCase()===q||el.sym.toLowerCase()===q||String(el.z)===q);if(ex.length===1&&T.el!==ex[0].z){T.el=ex[0].z;const pos=e.target.selectionStart;render();const i=$('#ptQ');if(i){i.focus();i.setSelectionRange(pos,pos)}}}
  if(id==='mlF'){T.f=e.target.value;const o=$('#mlOut');if(o)o.innerHTML=molarOut()}
  if(id==='pfQ'||id==='mfQ'||id==='ivQ'){T[{pfQ:'pf',mfQ:'mf',ivQ:'iv'}[id]]=e.target.value;const q=e.target.value.trim().toLowerCase();document.querySelectorAll('[data-srch]').forEach(x=>{x.style.display=!q||x.dataset.srch.includes(q)?'':'none'})}
  if(id==='pkN'){T.pick.n=Math.max(2,Math.min(60,+e.target.value||25))}});
function molarOut(){try{const r=molar(T.f);return `<div class="ml-res"><span>M(${esc(T.f)}) =</span><b>${fmtN(r.M)}</b><span>г/моль</span></div><table class="tbl ml-tbl"><thead><tr><th>Элемент</th><th>Атомов</th><th>Ar</th><th>Масса</th><th>Массовая доля</th></tr></thead><tbody>${r.rows.map(x=>`<tr><td><b>${x.s}</b> <span class="muted">${x.name}</span></td><td>${x.n}</td><td>${fmtN(x.ar)}</td><td>${fmtN(x.m)}</td><td><div class="row"><span class="ml-bar"><i style="width:${x.w}%"></i></span><b>${x.w.toFixed(1).replace('.',',')}%</b></div></td></tr>`).join('')}</tbody></table>`}catch(e){return `<div class="ml-err">${esc(e.message)}</div>`}}
const fmtN=x=>(Math.round(x*100)/100).toString().replace('.',',');
function molarView(){return `<label class="field">Формула вещества (латиницей)<input class="in tl-search" id="mlF" value="${esc(T.f)}" autocomplete="off" spellcheck="false"></label><div class="row" style="flex-wrap:wrap;gap:6px;margin:10px 0 18px">${['H2O','CO2','NaCl','H2SO4','Ca(OH)2','Al2(SO4)3','CuSO4·5H2O','C6H12O6','KMnO4','Fe2O3'].map(f=>`<button class="btn small" data-a="ml-set" data-f="${f}">${f}</button>`).join('')}</div><div id="mlOut">${molarOut()}</div>`}
A['ml-set']=d=>{T.f=d.f;render()};
function srchList(groups,id,ph){return `<input class="in tl-search" id="${id}" placeholder="${ph}" value="${esc(T[{pfQ:'pf',mfQ:'mf'}[id]]||'')}" autocomplete="off"><div class="fx-groups">${groups.map(([h,items])=>`<section class="fx-g"><h3>${h}</h3>${items.map(([n,f])=>`<div class="fx" data-srch="${esc((h+' '+n+' '+f).toLowerCase())}"><span>${n}</span><b>${f}</b></div>`).join('')}</section>`).join('')}</div>`}
function physView(){return srchList([['Постоянные величины',PHYS_C.map(c=>[c[0]+' ('+c[1]+')',c[2]])],...PHYS_F],'pfQ','Поиск формулы: «сила», «давление», «Ом»…')}
function mathView(){return srchList(MATH_F,'mfQ','Поиск: «дискриминант», «площадь», «Пифагор»…')}
function multView(){let h='<div class="mult"><b></b>';for(let j=1;j<=10;j++)h+=`<b>${j}</b>`;for(let i=1;i<=10;i++){h+=`<b>${i}</b>`;for(let j=1;j<=10;j++)h+=`<span class="${i===j?'d':''}">${i*j}</span>`}return h+'</div>'}
function irrView(){return `<input class="in tl-search" id="ivQ" placeholder="Поиск: go, went, писать…" value="${esc(T.iv)}" autocomplete="off"><div class="scroll"><table class="tbl irr"><thead><tr><th>Infinitive</th><th>Past Simple</th><th>Past Participle</th><th>Перевод</th></tr></thead><tbody>${IRR.map(v=>`<tr data-srch="${esc(v.join(' ').toLowerCase())}"><td><b>${v[0]}</b></td><td>${v[1]}</td><td>${v[2]}</td><td class="muted">${v[3]}</td></tr>`).join('')}</tbody></table></div>`}
/* --- калькулятор --- */
const CK=[['C','(',')','⌫'],['sin','cos','tan','√'],['7','8','9','÷'],['4','5','6','×'],['1','2','3','−'],['0',',','^','+'],['π','x²','%','=']];
function calcView(){return `<div class="calc"><div class="calc-scr"><small id="clExpr">${esc(T.calcPrev||'')}</small><div id="clOut">${esc(T.calc||'0')}</div></div><div class="calc-mode"><button class="btn small${T.deg?' pri':''}" data-a="cl-deg" data-v="1">Градусы</button><button class="btn small${!T.deg?' pri':''}" data-a="cl-deg" data-v="0">Радианы</button></div><div class="calc-keys">${CK.flat().map(k=>`<button class="ck${'÷×−+=^'.includes(k)?' op':''}${k==='='?' eq':''}${k==='C'?' cl':''}" data-a="cl-k" data-k="${k}">${k}</button>`).join('')}</div></div>`}
A['cl-deg']=d=>{T.deg=d.v==='1';render()};
function calcEval(s){let e=s.replace(/,/g,'.').replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/π/g,'(PI)').replace(/\^/g,'**').replace(/√\(/g,'sqrt(').replace(/(\d+(?:\.\d+)?)%/g,'($1/100)');
  if(!/^[0-9+\-*/().\s]*(?:(?:sin|cos|tan|sqrt|PI)[0-9+\-*/().\s]*)*$/.test(e.replace(/sin|cos|tan|sqrt|PI/g,'')))throw 0;
  const k=T.deg?Math.PI/180:1;const f=new Function('sin','cos','tan','sqrt','PI','return ('+e+')');const v=f(x=>Math.sin(x*k),x=>Math.cos(x*k),x=>Math.tan(x*k),Math.sqrt,Math.PI);if(typeof v!=='number'||!isFinite(v))throw 0;return +v.toPrecision(12)}
A['cl-k']=d=>{const k=d.k;let s=T.calc||'';
  if(k==='C'){T.calc='';T.calcPrev=''}else if(k==='⌫')T.calc=s.slice(0,-1);
  else if(k==='='){try{const v=calcEval(s);T.calcPrev=s+' =';T.calc=String(v).replace('.',',')}catch(e){T.calcPrev='Ошибка в выражении';}}
  else if(['sin','cos','tan'].includes(k))T.calc=s+k+'(';else if(k==='√')T.calc=s+'√(';else if(k==='x²')T.calc=s+'^2';else T.calc=s+k;
  const o=$('#clOut'),p=$('#clExpr');if(o){o.textContent=T.calc||'0';p.textContent=T.calcPrev||''}};
document.addEventListener('keydown',e=>{if(T.tool!=='calc'||!$('#clOut')||e.target.closest('input,textarea,select'))return;const m={'Enter':'=','Backspace':'⌫','Escape':'C','*':'×','/':'÷','-':'−','.':','};const k=m[e.key]||(/^[0-9+()^%,]$/.test(e.key)?e.key:null);if(k){e.preventDefault();A['cl-k']({k})}});
/* --- таймер --- */
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function timerView(){const left=T.tmEnd?T.tmEnd-Date.now():T.tmPaused*1000;return `<div class="grid g2"><div class="tm-box"><h3>Таймер</h3><div class="tm-big${left<=0&&T.tmEnd?' end':''}" id="tmOut">${mmss(left)}</div><div class="row" style="justify-content:center;flex-wrap:wrap;gap:6px">${[1,3,5,10,15,20].map(m=>`<button class="btn small" data-a="tm-set" data-m="${m}">${m} мин</button>`).join('')}</div><div class="row" style="justify-content:center;gap:8px;margin-top:12px"><button class="btn pri big" data-a="tm-go">${T.tmEnd?'Пауза':'Старт'}</button><button class="btn big" data-a="tm-set" data-m="${T.tmBase||5}">Сброс</button></div></div>
  <div class="tm-box"><h3>Секундомер</h3><div class="tm-big" id="swOut">${swText()}</div><div class="row" style="justify-content:center;gap:8px;margin-top:52px"><button class="btn pri big" data-a="sw-go">${T.swStart?'Стоп':'Старт'}</button><button class="btn big" data-a="sw-rs">Сброс</button></div></div></div>`}
function swText(){const ms=T.sw+(T.swStart?Date.now()-T.swStart:0);const s=Math.floor(ms/1000);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')+'.'+Math.floor(ms%1000/100)}
A['tm-set']=d=>{T.tmBase=+d.m;T.tmPaused=+d.m*60;T.tmEnd=0;render()};
A['tm-go']=()=>{if(T.tmEnd){T.tmPaused=Math.max(0,(T.tmEnd-Date.now())/1000);T.tmEnd=0}else{if(T.tmPaused<=0)T.tmPaused=(T.tmBase||5)*60;T.tmEnd=Date.now()+T.tmPaused*1000}render()};
A['sw-go']=()=>{if(T.swStart){T.sw+=Date.now()-T.swStart;T.swStart=0}else T.swStart=Date.now();render()};
A['sw-rs']=()=>{T.sw=0;T.swStart=0;render()};
setInterval(()=>{const o=$('#tmOut');if(o&&T.tmEnd){const l=T.tmEnd-Date.now();o.textContent=mmss(l);if(l<=0&&!o.classList.contains('end')){o.classList.add('end');beep()}}const s=$('#swOut');if(s&&T.swStart)s.textContent=swText()},100);
function beep(){try{const c=new (W.AudioContext||W.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=c.createOscillator(),g=c.createGain();o.frequency.value=880;o.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.25,c.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+t+.3);o.start(c.currentTime+t);o.stop(c.currentTime+t+.3)})}catch(e){}}
/* --- кто к доске --- */
function pickView(){const P=T.pick;return `<div class="pk"><label class="field" style="max-width:260px;margin:0 auto">Учеников в классе<input class="in" id="pkN" type="number" min="2" max="60" value="${P.n}"></label><div class="pk-num${P.spin?' spin':''}" id="pkOut">${P.v??'?'}</div><div class="row" style="justify-content:center;gap:8px"><button class="btn pri big" data-a="pk-go">Выбрать</button><button class="btn big" data-a="pk-rs">Начать заново</button></div><div class="muted small" style="margin-top:14px">${P.hist.length?'Уже отвечали: '+P.hist.join(', '):'Номера не повторяются, пока не ответит весь класс.'}</div></div>`}
A['pk-go']=()=>{const P=T.pick;const free=[];for(let i=1;i<=P.n;i++)if(!P.hist.includes(i))free.push(i);if(!free.length){P.hist=[];return A['pk-go']()}
  const fin=free[Math.floor(Math.random()*free.length)];let n=0;const o=()=>$('#pkOut');const tick=()=>{const el=o();if(!el)return;if(n<18){el.textContent=1+Math.floor(Math.random()*P.n);el.classList.add('spin');n++;setTimeout(tick,40+n*9)}else{el.textContent=fin;el.classList.remove('spin');P.v=fin;P.hist.push(fin);render()}};tick()};
A['pk-rs']=()=>{T.pick.hist=[];T.pick.v=null;render()};
/* --- доска --- */
function boardView(){setTimeout(initBoard,30);return `<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">${['#0F1531','#E5484D','#1F7AE0','#28A951','#F2B422'].map(c=>`<button class="bd-c${(T.bc||'#0F1531')===c?' on':''}" style="background:${c}" data-a="bd-c" data-c="${c}" aria-label="Цвет"></button>`).join('')}<span class="sp"></span><button class="btn small" data-a="bd-w" data-w="4">Тонкая</button><button class="btn small" data-a="bd-w" data-w="10">Толстая</button><button class="btn small" data-a="bd-c" data-c="eraser">Ластик</button><button class="btn small danger" data-a="bd-clr">Очистить</button></div><canvas id="bd" class="bd"></canvas>`}
let BD=null;function initBoard(){const c=$('#bd');if(!c)return;const r=c.getBoundingClientRect();const dpr=W.devicePixelRatio||1;const old=BD&&BD.img;c.width=r.width*dpr;c.height=r.height*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);x.lineCap='round';x.lineJoin='round';if(old){const im=new Image();im.onload=()=>x.drawImage(im,0,0,r.width,r.height);im.src=old}
  BD={c,x,img:old};let dn=false,lx=0,ly=0;const pt=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
  c.onpointerdown=e=>{dn=true;[lx,ly]=pt(e);c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!dn)return;const[nx,ny]=pt(e);const er=T.bc==='eraser';x.globalCompositeOperation=er?'destination-out':'source-over';x.strokeStyle=T.bc||'#0F1531';x.lineWidth=er?30:(T.bw||4);x.beginPath();x.moveTo(lx,ly);x.lineTo(nx,ny);x.stroke();lx=nx;ly=ny};
  c.onpointerup=()=>{dn=false;BD.img=c.toDataURL()}}
A['bd-c']=d=>{T.bc=d.c;render()};A['bd-w']=d=>{T.bw=+d.w;if(T.bc==='eraser')T.bc='#0F1531';render()};A['bd-clr']=()=>{if(BD){BD.img=null;BD.x.clearRect(0,0,BD.c.width,BD.c.height)}};

/* ================= ГЕНЕРАТОР ПРЕЗЕНТАЦИЙ ================= */
const PR={st:'form',g:0,sk:'',topic:'',q:'',n:10,err:'',slides:null,i:0,title:'',src:''};W.PRES_STATE=PR;
const presList=()=>S.app.filter(x=>x.kind==='pres').sort((a,b)=>b.ts-a.ts);
function curTopics(g,sk){try{const s=curSubjects(g).find(x=>x.k===sk);if(!s)return[];const out=[];(s.c||[]).forEach(ch=>ch.t.forEach(t=>{if(goodTopic(t))out.push(t)}));return [...new Set(out)]}catch(e){return[]}}
function presView(r){const sub=r.split('-')[1];
  if(sub==='show'&&PR.slides)return slideShow();
  const grades=[1,2,3,4,5,6,7,8,9,10,11];const subs=PR.g?(curSubjects(PR.g)||[]):[];const tops=PR.g&&PR.sk?curTopics(PR.g,PR.sk):[];
  const form=`<div class="card pr-form">${stepH(1,'О чём презентация?','Выберите класс, предмет и тему из учебника или напишите свою тему')}<div class="grid g3" style="gap:12px"><label class="field">Класс<select class="in" id="prG"><option value="">—</option>${grades.map(g=>`<option value="${g}" ${PR.g===g?'selected':''}>${g} класс</option>`).join('')}</select></label>
   <label class="field">Предмет<select class="in" id="prS" ${subs.length?'':'disabled'}><option value="">${subs.length?'Выберите предмет':PR.g?'Темы учебников не загружены':'Сначала класс'}</option>${subs.map(s=>`<option value="${esc(s.k)}" ${PR.sk===s.k?'selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
   <label class="field">Слайдов<select class="in" id="prN">${[5,6,7,8,10,12,15].map(n=>`<option ${PR.n===n?'selected':''}>${n}</option>`).join('')}</select></label></div>
   ${tops.length?`<label class="field" style="margin-top:12px">Тема из учебника<select class="in" id="prT"><option value="">Выберите тему (${tops.length})</option>${tops.map(t=>`<option ${PR.topic===t?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`:''}
   <label class="field" style="margin-top:12px">Тема презентации<input class="in" id="prQ" value="${esc(PR.q)}" placeholder="Например: Нахождение процентов от числа"></label>
   <div class="pr-x">Например: ${['Проценты','Дополнение','Закон Ома','Мир грибов','Теорема Пифагора'].map(x=>`<button class="cp" data-a="pr-ex" data-q="${x}">${x}</button>`).join('')}</div><div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap"><button class="btn pri big" data-a="pr-gen" ${PR.st==='busy'?'disabled':''}>${PR.st==='busy'?'Собираю презентацию…':'Создать презентацию'}</button><span class="muted small">Если готового урока по теме нет, сайт возьмёт материал из Википедии. Проверьте слайды перед уроком.</span></div>${PR.err?`<div class="pr-err">${esc(PR.err)}</div>`:''}</div>`;
  const prev=PR.slides&&PR.st==='done'?`<div class="card"><div class="row" style="flex-wrap:wrap;gap:8px"><div><div class="tiny muted">Готово · ${PR.slides.length} слайдов</div><h2>${esc(PR.title)}</h2></div><span class="sp"></span><button class="btn pri" data-a="pr-show" data-i="0">Показать на доске</button><button class="btn" data-a="pr-edit">${PR.edit?'Готово':'Редактировать'}</button><button class="btn" data-a="pr-print">Печать / PDF</button>${PR.saved?'<span class="chip green">Сохранено</span>':`<button class="btn" data-a="pr-save">Сохранить</button>`}</div>${PR.edit?`<div class="pr-ed">${PR.slides.map((s,i)=>`<div class="pr-es"><div class="pr-en">${i+1}</div><div style="flex:1;display:flex;flex-direction:column;gap:6px"><input class="in" data-pe="h" data-i="${i}" value="${esc(s.h)}">${s.t==='title'?`<input class="in" data-pe="sub" data-i="${i}" value="${esc(s.sub||'')}">`:`<textarea class="in" rows="${Math.max(2,(s.b||[]).length+1)}" data-pe="b" data-i="${i}" placeholder="Каждый пункт с новой строки">${esc((s.b||[]).join('\n'))}</textarea>`}</div>${s.img?`<img src="${esc(s.img)}" alt="" referrerpolicy="no-referrer"><button class="btn small" data-a="pr-noimg" data-i="${i}" title="Убрать картинку">Без картинки</button>`:''}<button class="btn small danger" data-a="pr-delsl" data-i="${i}" title="Удалить слайд" ${PR.slides.length<3?'disabled':''}>${ic('trash')}</button></div>`).join('')}</div>`:`<div class="pr-thumbs">${PR.slides.map((s,i)=>`<button class="pr-th" data-a="pr-show" data-i="${i}">${slideHTML(s,i,true)}</button>`).join('')}</div>`}</div>`:'';
  const saved=presList();
  return `<div class="head"><div><h1>Презентации</h1><div class="muted">Выберите тему — сайт объяснит её по слайдам: правило, как решать, примеры и задачи с ответами.</div></div></div>${form}${prev}
   ${saved.length?`<div class="card"><h2 style="margin-bottom:10px">Мои презентации</h2><div class="list">${saved.map(p=>`<div class="row"><b style="flex:1">${esc(p.title)}</b><span class="muted small">${p.slides.length} слайдов · ${fdate(p.ts)}</span><button class="btn small" data-a="pr-open" data-id="${p.id}">Открыть</button><button class="btn small" data-a="pr-del" data-id="${p.id}" aria-label="Удалить">${ic('trash')}</button></div>`).join('')}</div></div>`:''}`}
W.presView=presView;A['pr-ex']=d=>{PR.q=d.q;PR.topic='';render()};
document.addEventListener('change',e=>{const id=e.target.id;if(id==='prG'){PR.g=+e.target.value||0;PR.sk='';PR.topic='';render()}if(id==='prS'){PR.sk=e.target.value;PR.topic='';render()}if(id==='prN')PR.n=+e.target.value;if(id==='prT'){PR.topic=e.target.value;PR.q=cleanTopic(e.target.value);render()}});
document.addEventListener('input',e=>{if(e.target.id==='prQ')PR.q=e.target.value});
function cleanTopic(t){return String(t||'').replace(/^\s*((тема|урок|глава|параграф|раздел|часть|статья|§)\s*\d+[\s.:–-]*)+/i,'').replace(/^[\d§.\s\-–:]+/,'').replace(/\s*\(.*?\)\s*/g,' ').replace(/[«»"]/g,'').replace(/[.:;]+$/,'').replace(/\s+/g,' ').trim()}
/* темы-задания, а не темы для презентации */
const JUNK=/^(введение$|глава [ivx\d]|важные выводы|толковый словарь|глоссарий|приложени|объяснение (некоторых )?терминов|объяснение некоторых|как работать с учебником|для самостоятельного|обобщающ|развивающие игры|перевторные|видео ?уроки|я повторяю|повторить|веб-сайты|список использ|вы исследователь|анализ данных учебника|инструкция по|обучение проектной|содержание$|предисловие|использованн|список литерат|литература$|решение проблем|решение задач|ответы$|словарь$|наиболее важн|основные понятия, правила|историческ[а-я]* (информац|справк|сведен)|просто это|интересн[а-я]* факт|практическ|контрольн|повторени|итогов|обобщени|проверь|упражнен|ответ|отвеч|выполн|задани|вопрос|тест|самостоят|лаборатор|резерв|диктант|сочинени|изложени|экскурси|проект|работа над|анализ ошиб|развитие речи|внеклассн|чтение и|выучи|решение задач)/i;
function goodTopic(t){const c=cleanTopic(t);return c.length>=3&&c.length<=110&&!JUNK.test(c)&&!/^[a-zа-яё]/.test(c)}
W.goodTopic=goodTopic;
const STOPW=new Set('и в во на по с со к ко о об от до из за для при под над про как что это его ее их а но или же ли не ни у тема урок глава часть параграф вопросы задания виды основные понятие понятия значение роль свойства общая общие характеристика особенности наиболее важные изучаемые просто состоящее состоящий различные разных'.split(' '));
function kws(q){return [...new Set((q.toLowerCase().replace(/ё/g,'е').match(/[а-яa-z0-9]+/g)||[]))].filter(w=>w.length>=4&&!STOPW.has(w)).map(w=>w.slice(0,Math.max(4,Math.min(6,w.length-2))))}
const UNSAFE=/эрекц|сексуал|\bсекс|порн|проститу|наркоман|наркотик|суицид|самоубий|изнасил|эротик|оргазм|половой акт|мастурб|казино|террор|убийств|педофил/i;
function topicQueries(q){const c=cleanTopic(q);const seg=c.split(/[.;:!?]\s+/).map(x=>cleanTopic(x)).filter(x=>x.length>=3&&!JUNK.test(x));const out=[];if(c.length<=70)out.push(c);for(let i=seg.length-1;i>=0;i--)out.push(seg[i]);if(c.length>70&&!seg.length)out.push(c.split(' ').slice(0,5).join(' '));return [...new Set(out)]}
const WK='https://ru.wikipedia.org/w/api.php?format=json&origin=*&';
async function wj(q){const r=await fetch(WK+q);if(!r.ok)throw new Error('net');return r.json()}
async function wikiFind(q,subj){const SUBJW={'Физика':'физика','Химия':'химия','Биология':'биология','География':'география','Алгебра':'алгебра','Геометрия':'геометрия','Математика':'математика','Русский язык':'русский язык','Литература':'литература','История':'история','Всемирная история':'история','Информатика':'информатика','Естествознание':'природа'};
  const sw=SUBJW[subj]||(/истори/i.test(subj||'')?'история':'');let best=null;
  for(const t of topicQueries(q)){const K=kws(t);if(!K.length)continue;
    for(const sq of (sw?[t+' '+sw,t]:[t])){let h=[];try{const j=await wj('action=query&list=search&srlimit=8&srprop=snippet&srsearch='+encodeURIComponent(sq));h=(j.query&&j.query.search)||[]}catch(e){continue}
      for(const x of h){if(/\(значения\)|^Список|^Категория/.test(x.title))continue;const ti=x.title.toLowerCase().replace(/ё/g,'е'),sn=(x.snippet||'').replace(/<[^>]+>/g,'').toLowerCase().replace(/ё/g,'е');
        if(UNSAFE.test(ti+' '+sn))continue;const th=K.filter(k=>ti.includes(k)).length,ah=K.filter(k=>(ti+' '+sn).includes(k)).length;
        if(!fitsField(subj,ti+' '+sn))continue;if(th<1||ah<Math.max(Math.min(2,K.length),Math.ceil(K.length*.5)))continue;const sc=th*3+ah-(h.indexOf(x)*.3);if(!best||sc>best.sc)best={sc,title:x.title}}
      if(best&&best.sc>=4)return best.title}}
  return best?best.title:null}
async function wikiPage(title){const j=await wj('action=query&redirects=1&prop=extracts|pageimages&explaintext=1&exsectionformat=wiki&piprop=original&titles='+encodeURIComponent(title));const p=Object.values(j.query.pages)[0];
  let imgs=[];try{const k=await wj('action=query&redirects=1&generator=images&gimlimit=50&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=1000&titles='+encodeURIComponent(title));imgs=Object.values((k.query||{}).pages||{}).filter(x=>x.imageinfo&&/jpeg|png/.test(x.imageinfo[0].mime)&&x.imageinfo[0].width>=320&&x.imageinfo[0].height>=200&&!/flag|icon|logo|commons|wiki|symbol|edit|map_of|locator|disambig|question|padlock|stub|ambox|button|arrow|blank/i.test(x.title)).map(x=>x.imageinfo[0].thumburl||x.imageinfo[0].url)}catch(e){}
  if(UNSAFE.test((p.title||'')+' '+String(p.extract||'').slice(0,600)))throw new Error('none');
  const lead=p.original&&p.original.source;if(lead){imgs=imgs.filter(u=>u.split('/').pop().replace(/^\d+px-/,'')!==lead.split('/').pop());imgs.unshift(lead)}
  return{title:p.title,text:p.extract||'',imgs}}
const SKIP=/^(См\. также|Примечания|Литература|Ссылки|Источники|Комментарии|Галерея|Библиография|Фильмография|Дискография|Награды|Сноски)$/i;
function sents(t){const raw=String(t||'').replace(/\u0301/g,'').replace(/\s*\([^()]{0,160}\)/g,'').replace(/\[\d+\]/g,'').replace(/\s+/g,' ').split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z0-9«])/);const out=[];
  for(const p of raw){const prev=out[out.length-1];if(prev&&/(^|[\s(])([А-ЯЁA-Z]|т\.\s?е|т\.\s?д|т\.\s?п|др|г|гг|в|вв|ок|см|им|ст|н\.\s?э|до н\.\s?э|тыс|млн|млрд|км|руб|пр)\.$/.test(prev))out[out.length-1]=prev+' '+p;else out.push(p)}
  return out.map(s=>s.trim()).filter(s=>s.length>25&&s.length<300&&!/^[=]/.test(s)&&!/[→⇄⟶{}\\]|displaystyle/.test(s))}
function shortS(x,max=170){x=x.replace(/\.\.$/,'.').trim();if(x.length<=max)return x;const c=x.slice(0,max);const k=Math.max(c.lastIndexOf(', '),c.lastIndexOf(' — '),c.lastIndexOf('; '));return (k>60?c.slice(0,k):c.slice(0,c.lastIndexOf(' '))).replace(/[,;:—\s]+$/,'')+'…'}
/* происхождение слова и история термина — не объяснение темы */
const ETYM=/этимолог|(^|[\s(])(от|из|с) (др\.|древне|лат|греч|англ|фр\.|франц|нем|араб|перс|тюрк|итал|исп\.|санскр|праслав|старослав)|происходит от|происхождени\S+ (слова|термина|названия)|(слово|термин|название) «?[^.]{0,60}(происх|впервые|ввёл|введ[её]н|заимств|означа|восход|появил)|заимствован|буквально\b|переводится как|устаревш/i;
const SECBAD=/этимолог|терминолог|происхождение (слова|названия|термина)|^названи|^термин|в культур|в искусств|в литератур|в кино|кинематограф|геральд|символ|мифолог|фольклор|в религи|праздник|филател|нумизмат|интересн|факты|критик|упоминани|хронолог|^история$|история (изучен|исслед|термин|понят|вопроса|развития|открыт|обозначен)|исследовател|обозначени|организаци|персоналии|в других язык|в разных стран/i;
const SECGOOD=/вид|класс|типы|строени|устройств|свойств|формул|правил|способ|метод|вычислен|решени|пример|применен|использован|значени|роль|функци|размнож|питани|развити|жизнен|особенност|признак|причин|ход|итог|последств|характерист|состав|распростран|образовани|определени|закон/i;
const HUM=/истори|литератур|музык|искусств|воспитан|узбек/i;
/* статья должна быть из выбранного предмета */
const FIELD=[[/русск|узбекс|английск/i,/язык|граммат|лингвист|предложен|синтакс|морфолог|орфограф|пунктуац|част\S+ речи|глагол|фонетик|лексик|слов[аоу]?\b/i],[/матем|алгебр|геометр/i,/матем|числ|алгебр|геометр|уравнен|функци|величин|фигур|угл|прям|вычисл|множеств/i],[/физик(?!ульт|о)/i,/физи|сил|энерг|движен|тел|электр|свет|волн|тепл|газ|ток|частиц|давлен|магнит|звук|температур/i],[/хими/i,/хими|веществ|элемент|реакц|кислот|соедин|атом|молекул|металл|газ|раствор/i],[/биолог/i,/биолог|организм|клет|растен|животн|орган|вид|ткан|ген|челове|заболев|эволюц/i],[/географ/i,/географ|земл|матери|океан|климат|рек|гор|стран|природ|остров|атмосфер|населен|хозяйств|вод/i]];
const fitsField=(subj,text)=>{const f=FIELD.find(x=>x[0].test(subj||''));return !f||f[1].test(text)};
const okS=x=>!ETYM.test(x)&&!(/=/.test(x)&&x.length>70)&&!/[A-Za-z]\d?[−-]\d[A-Z]/.test(x)&&!/\b[A-Z]{2,}[−-]/.test(x);
function pick(arr,k){const good=arr.filter(okS);const sh=good.filter(x=>x.length<=170),lg=good.filter(x=>x.length>170);return [...sh,...lg].slice(0,k).sort((x,y)=>arr.indexOf(x)-arr.indexOf(y)).map(x=>shortS(x))}
function cloze(sn){const m=sn.match(/(\d[\d\s,.]*\d|\d)(?:\s*(?:%|°C|мм|км|кг|млн|млрд|тыс\.?|лет|год[а-я]*|век[а-я]*|м|г)(?![а-яё]))?/i);if(!m||sn.length>200)return null;const ans=m[0].trim();if(/^1[0-9]{3}$/.test(ans.replace(/\s/g,''))&&!/год/.test(sn))return null;return {q:shortS(sn.replace(m[0],'_____'),190),a:ans}}
function listLines(t){const l=String(t||'').split('\n').map(x=>x.replace(/\u0301/g,'').replace(/\[\d+\]/g,'').trim()).filter(x=>x&&x[0]!=='=');const s=l.filter(x=>x.length>=4&&x.length<=130&&!/[:.]$/.test(x.replace(/[;.]$/,''))&&!/displaystyle|[{}\\]|ISBN|https?:/.test(x));return s.length>=3&&s.length>=l.length*.6?s.map(x=>x.replace(/[;.]$/,'')).slice(0,6):null}
/* вопросы из базы тестов, в которых встречаются слова темы */
function bankFor(q,subj,g){try{const s=lSubjects(+g||0).find(x=>x.n===subj)||lSubjects(+g||0).find(x=>subj&&x.n.toLowerCase().slice(0,5)===subj.toLowerCase().slice(0,5));if(!s)return[];const w=cleanTopic(q).toLowerCase().replace(/ё/g,'е').split(/[^a-zа-я]+/).filter(x=>x.length>4&&!STOPW.has(x)).map(x=>x.slice(0,Math.min(7,Math.max(5,x.length-2))));if(!w.length)return[];const seen=new Set();
  return shuf([1,2,3].flatMap(l=>lQuestions(+g,s,l)).filter(x=>{const t=(x.q+' '+x.o[x.c]).toLowerCase().replace(/ё/g,'е');if(seen.has(x.q)||!w.some(z=>t.includes(z)))return false;seen.add(x.q);return true})).slice(0,12).map(x=>[/^(как(ой|ая|ое|ие)|что из|где из|найди)/i.test(x.q)&&x.o.join('').length<90?`${x.q} (${shuf(x.o).join(' / ')})`:x.q,x.o[x.c]])}catch(e){return[]}}
const qSlide=(h,a,x)=>({t:'q',h,b:a.map(y=>y[0]),a:a.map(y=>y[1]),img:'',...x});
async function cardImgs(sl){const T=[...new Set(sl.flatMap(s=>s.w||[]).filter(Boolean))].slice(0,50);if(!T.length)return;try{const j=await wj('action=query&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=640&pilimit=50&titles='+encodeURIComponent(T.join('|')));const M={},P={};Object.values(j.query.pages||{}).forEach(p=>{if(p.thumbnail)P[p.title]=p.thumbnail.source});const R={};[...(j.query.normalized||[]),...(j.query.redirects||[])].forEach(r=>{R[r.from]=r.to});T.forEach(t=>{let x=t,k=0;while(R[x]&&k++<4)x=R[x];M[t]=P[x]||''});sl.forEach(s=>{if(s.w)s.imgs=s.w.map(t=>M[t]||'')})}catch(e){}}
async function lessonSlides(L,q,subj,g,n){let body=L.b.map(b=>({...b,b:[...b.b],img:'',src:'own'}));const h=q.charAt(0).toUpperCase()+q.slice(1);const room=Math.max(2,n-3);
  const drop=()=>{const last=t=>{for(let i=body.length-1;i>=0;i--)if(body[i].t===t)return i;return -1},cnt=t=>body.filter(x=>x.t===t).length;let i=-1;if(cnt('ex')>1)i=last('ex');else if(cnt('text')>2)i=last('text');else if(cnt('cards')>1)i=last('cards');else if(cnt('vis'))i=last('vis');else if(cnt('warn'))i=last('warn');else if(cnt('text')>1)i=last('text');else i=body.length-1;body.splice(i,1)};
  while(body.length>room)drop();
  await cardImgs(body);const extra=[];if(n<90&&body.length<room){const B=bankFor(q,subj,g);while(body.length+extra.length<room&&B.length>=3)extra.push(qSlide('Решаем вместе',B.splice(0,3),{src:'own'}))}
  const TT=L.b.filter(x=>x.t==='text'&&!/^когда/i.test(x.h)).flatMap(x=>x.b.slice(0,L.b.some(y=>y.t==='steps')?1:2)),SS=(L.b.find(x=>x.t==='steps')||{b:[]}).b;const sum=[...new Set([...TT.slice(0,SS.length?2:4),...SS])].slice(0,4);
  const pic=(body.flatMap(s=>s.imgs||[]).find(Boolean))||'';
  return[{t:'title',h,sub:[subj,+g?g+' класс':''].filter(Boolean).join(' · ')||'Урок',img:pic,src:'own'},...body,qSlide('Реши сам',L.q.slice(0,4),{src:'own'}),...extra,{t:'end',h:'Запомните',b:sum,img:'',src:'own'}]}
function buildSlides(pg,n,meta){const parts=pg.text.split(/\n(?===+\s)/);const lead=parts.shift()||'';const secs=[];const hum=HUM.test(meta.subject||'')||/\(\s*\d{1,2}\s+[а-я]+\s+\d{3,4}|\d{3,4}\s*год\S*\s*[—-]/.test(lead.slice(0,300));let bad=false;
  for(const p of parts){const m=p.match(/^(=+)\s*(.+?)\s*=+\s*\n?([\s\S]*)$/);if(!m)continue;const lvl=m[1].length,h=m[2].trim(),body=sents(m[3]),li=listLines(m[3]);if(lvl===2)bad=SKIP.test(h)||(!hum&&SECBAD.test(h));if(bad||SKIP.test(h)||(!hum&&SECBAD.test(h)))continue;if(lvl===2||li||!secs.length)secs.push({h,s:body,li});else secs[secs.length-1].s.push(...body)}
  if(!hum)secs.sort((a,b)=>(SECGOOD.test(b.h)||!!b.li)-(SECGOOD.test(a.h)||!!a.li));
  let L=sents(lead);{const z=L.filter(x=>!ETYM.test(x));if(z.length)L=z}let im=0;const img=()=>pg.imgs.length?pg.imgs[(im++)%pg.imgs.length]:'';
  const sl=[{t:'title',h:meta.topic,sub:[meta.subject,meta.grade?meta.grade+' класс':''].filter(Boolean).join(' · '),img:img()}];
  sl.push({t:'text',h:'Главное',b:[shortS(L[0]||'',200),...pick(L.slice(1),2)].filter(Boolean),img:img()});
  const body=Math.max(1,n-4);const pool=secs.filter(s=>s.li||s.s.filter(okS).length);let used=0;
  for(const s of pool){if(used>=body)break;sl.push({t:'text',h:s.h,b:s.li||pick(s.s,3),img:img()});used++}
  let k=3;while(used<body&&L.length>k){sl.push({t:'text',h:'Подробнее',b:pick(L.slice(k,k+3),3),img:img()});k+=3;used++}
  const BK=bankFor(meta.topic,meta.subject,meta.grade);if(BK.length>=3)sl.push(qSlide('Проверь себя',BK.slice(0,4)));else{const all=[...L,...pool.flatMap(s=>s.s)].filter(okS);
  const qs=[];for(const x of all){if(qs.length>=3)break;const c=cloze(x);if(c&&!qs.some(y=>y.a===c.a))qs.push(c)}
  qs.unshift({q:`Что такое «${meta.topic}»? Объясните своими словами.`,a:shortS(L[0]||'',200)});
  sl.push({t:'q',h:'Проверь себя',b:qs.slice(0,4).map(x=>x.q),a:qs.slice(0,4).map(x=>x.a),img:''})}
  sl.push({t:'end',h:'Итоги урока',b:[shortS(L[0]||meta.topic,150),...sl.filter(x=>x.t==='text').slice(1,4).map(x=>x.h)].slice(0,4),img:''});
  return sl}
async function makeSlides(q,subj,g,n){const Ls=W.findLesson&&findLesson(q,subj);if(Ls)return{slides:await lessonSlides(Ls,q,subj,g,n),src:'own'};n=n>90?8:n;const title=await wikiFind(q,subj);if(!title)throw new Error('none');const pg=await wikiPage(title);if(pg.text.length<300)throw new Error('short');return{slides:buildSlides(pg,n,{topic:q.charAt(0).toUpperCase()+q.slice(1),subject:subj,grade:g}),src:pg.title}}
W.makeSlides=makeSlides;W.slideHTML=(s,i,th)=>slideHTML(s,i,th);W.cleanTopic=cleanTopic;
A['pr-gen']=async()=>{const q=(PR.q||cleanTopic(PR.topic)).trim();if(!q){PR.err='Выберите тему из учебника или напишите тему.';return render()}
  const subj=PR.g&&PR.sk?((curSubjects(PR.g).find(s=>s.k===PR.sk)||{}).n||''):'';PR.st='busy';PR.err='';render();
  try{const mk=await makeSlides(q,subj,PR.g,PR.n);const pg={title:mk.src};
    PR.slides=mk.slides;PR.title=q.charAt(0).toUpperCase()+q.slice(1);PR.src=pg.title;PR.st='done';PR.saved=false;PR.id='pres_'+uid()}
  catch(e){PR.st='form';PR.err=e.message==='none'||e.message==='short'?'По этой теме мало материала. Попробуйте написать тему короче или иначе, например: «Кислород» вместо «§12. Кислород, его получение и свойства».':'Не удалось загрузить материалы. Проверьте интернет и попробуйте ещё раз.'}render()};
A['pr-edit']=()=>{PR.edit=!PR.edit;if(!PR.edit&&PR.saved)A['pr-save'](true);render()};
A['pr-noimg']=d=>{PR.slides[+d.i].img='';PR.saved=false;render()};
A['pr-delsl']=d=>{PR.slides.splice(+d.i,1);PR.saved=false;render()};
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.pe;if(!k||!PR.slides)return;const s=PR.slides[+e.target.dataset.i];if(k==='b')s.b=e.target.value.split('\n').map(x=>x.trim()).filter(Boolean);else s[k]=e.target.value;PR.saved=false});
A['pr-save']=(quiet)=>{put('app',PR.id,{kind:'pres',title:PR.title,src:PR.src,ts:Date.now(),slides:PR.slides});PR.saved=true;if(quiet!==true)toast('Презентация сохранена');render()};
A['pr-open']=d=>{const p=S.app.find(x=>x.id===d.id);if(!p)return;Object.assign(PR,{slides:p.slides,title:p.title,src:p.src,st:'done',saved:true,id:p.id});render();scrollTo({top:0,behavior:'smooth'})};
A['pr-del']=d=>{const p=S.app.find(x=>x.id===d.id);confirmBox(`Удалить презентацию «${p.title}»?`,()=>{del('app',p.id);if(PR.id===p.id){PR.slides=null;PR.st='form'}toast('Удалено')},'Удалить')};
A['pr-show']=d=>{PR.i=+d.i||0;go('pres-show');setTimeout(()=>{const s=$('.sh');if(s&&s.requestFullscreen)s.requestFullscreen().catch(()=>{})},50)};
A['pr-ans']=()=>{PR.ans=!PR.ans;render()};
A['pr-nav']=d=>{PR.ans=false;PR.i=Math.max(0,Math.min(PR.slides.length-1,PR.i+(+d.d)));render()};
A['pr-exit']=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});go('pres')};
document.addEventListener('keydown',e=>{if(!$('.sh'))return;if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();A['pr-nav']({d:1})}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();A['pr-nav']({d:-1})}if(e.key==='Escape')A['pr-exit']()});
W.fitSlides=()=>document.querySelectorAll('.sh .sl-body,.lr-sl .sl-body,.pr-th .sl-body').forEach(b=>{b.style.zoom=1;let z=1;while(z>.5&&b.scrollHeight>b.clientHeight+2){z-=.05;b.style.zoom=z}});
W.addEventListener('resize',()=>fitSlides());
new MutationObserver(()=>{if($('.sl-body'))requestAnimationFrame(fitSlides)}).observe($('#app'),{childList:true});
const isAns=x=>/^=\s/.test(x);
function blockHTML(s){const b=s.b||[];
  if(s.t==='steps')return `<ol class="sl-st">${b.map((x,j)=>`<li style="--i:${j}"><b>${j+1}</b><span>${esc(x)}</span></li>`).join('')}</ol>`;
  if(s.t==='ex')return `<p class="sl-task">${esc(b[0]||'')}</p><div class="sl-sol">${b.slice(1).map((x,j)=>isAns(x)?`<p class="an" style="--i:${j}"><i>Ответ</i>${esc(x.replace(/^=\s*/,''))}</p>`:`<p style="--i:${j}">${esc(x)}</p>`).join('')}</div>`;
  if(s.t==='cards')return `<div class="sl-cards n${Math.min(6,b.length)}">${b.map((x,j)=>{const k=x.indexOf(' — '),u=(s.imgs||[])[j];return `<figure style="--i:${j}">${u?`<img src="${esc(u)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<figcaption><b>${esc(k>0?x.slice(0,k):x)}</b>${k>0?`<span>${esc(x.slice(k+3))}</span>`:''}</figcaption></figure>`}).join('')}</div>`;
  if(s.t==='vis')return `<div class="sl-vis">${W.lessonVis?lessonVis(s.v||''):''}<p>${esc(b.join(' '))}</p></div>`;
  return `<ul${s.src==='own'&&s.t==='text'?' class="lead1"':''}>${b.map((x,j)=>`<li style="--i:${j}">${esc(x)}</li>`).join('')}</ul>`}
function slideHTML(s,i,th){const imgT=s.img?`<div class="sl-img${/\.(svg|png|gif)/i.test(s.img)?' fit':''}"><img src="${esc(s.img)}" alt="" referrerpolicy="no-referrer" onerror="const x=this.closest('.sl');x.classList.remove('has-img');this.parentNode.remove();window.fitSlides&&fitSlides()"></div>`:'';
  if(s.t==='title')return `<div class="sl sl-title">${s.img?`<img class="sl-bg" src="${esc(s.img)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<div class="sl-tw"><span class="sl-tag">Diplomat Класс</span><h1>${esc(s.h)}</h1><p>${esc(s.sub||'')}</p></div></div>`;
  const cls={facts:'sl-facts',q:'sl-q',end:'sl-end',steps:'sl-steps',ex:'sl-ex',cards:'sl-crd',warn:'sl-warn',vis:'sl-v'}[s.t]||'';
  return `<div class="sl ${cls}${s.img?' has-img':''}"><div class="sl-body"><span class="sl-n">${i+1}</span><h2>${esc(s.h)}</h2>${s.t==='q'?`<ol>${s.b.map((x,j)=>`<li>${esc(x)}${s.a&&s.a[j]&&!th?`<span class="sl-a${PR.ans?' on':''}">${esc(s.a[j])}</span>`:''}</li>`).join('')}</ol>${s.a&&!th?`<button class="sl-ab" data-a="pr-ans">${PR.ans?'Скрыть ответы':'Показать ответы'}</button>`:''}`:blockHTML(s)}</div>${imgT}<div class="sl-src">${s.src==='own'?(s.imgs&&s.imgs.some(Boolean)?'Фото: Википедия · CC BY-SA':'Diplomat Класс'):'Источник: Википедия · CC BY-SA'}</div></div>`}
function slideShow(){const s=PR.slides[PR.i];return `<div class="sh">${slideHTML(s,PR.i)}<div class="sh-bar"><button data-a="pr-nav" data-d="-1" ${PR.i?'':'disabled'} aria-label="Назад">‹</button><span>${PR.i+1} / ${PR.slides.length}</span><button data-a="pr-nav" data-d="1" ${PR.i<PR.slides.length-1?'':'disabled'} aria-label="Вперёд">›</button><button data-a="pr-exit">Выйти</button></div><button class="sh-hit l" data-a="pr-nav" data-d="-1" aria-label="Назад"></button><button class="sh-hit r" data-a="pr-nav" data-d="1" aria-label="Вперёд"></button></div>`}
A['pr-print']=()=>printHTML(`<div class="pp">${PR.slides.map((s,i)=>`<div class="pp-sl">${slideHTML(s,i)}</div>`).join('')}</div>`);
function printHTML(h){let p=$('#printArea');if(!p){p=document.createElement('div');p.id='printArea';document.body.appendChild(p)}p.innerHTML=h;document.body.classList.add('printing');const done=()=>{document.body.classList.remove('printing');p.innerHTML='';W.removeEventListener('afterprint',done)};W.addEventListener('afterprint',done);setTimeout(()=>{try{W.print()}catch(e){done()}},400)}
W.printHTML=printHTML;

/* ================= КОНТРОЛЬНАЯ РАБОТА ================= */
const EX={sec:'',subj:'',n:20,min:40};W.EXAM_STATE=EX;
function examPool(num,subj){const seen=new Set(),out=[];allTests().filter(t=>t.gradeNum===num&&!t.exam&&(t.subject||subjectFor(t.gradeNum))===subj).forEach(t=>(t.questions||[]).forEach(q=>{if(!q||!q.o||q.c==null)return;const k=q.q;if(seen.has(k))return;seen.add(k);out.push({q:q.q,o:q.o,c:q.c})}));return out}
function examSubjects(num){const m={};allTests().filter(t=>t.gradeNum===num&&!t.exam&&mySubj().includes(t.subject||subjectFor(num))).forEach(t=>{const s=t.subject||subjectFor(t.gradeNum);m[s]=(m[s]||0)+(t.questions||[]).length});return Object.keys(m).sort((a,b)=>a.localeCompare(b,'ru'))}
const shuf=(a,rnd=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function seeded(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
W.examPerm=(pid,qs)=>{const r=seeded(String(pid));const order=shuf(qs.map((_,i)=>i),r);return{order,opts:order.map(i=>shuf(qs[i].o.map((_,k)=>k),r))}};
const exMark=p=>Math.max(2,markOf(p));W.exMark=exMark;
function examView(){const sec=secById(EX.sec);if(EX.sec&&!sec)EX.sec='';const nums=S.sections.map(x=>(gradeById(x.gradeId)||{}).num).filter(Boolean).sort((a,b)=>a-b);const num=sec?(gradeById(sec.gradeId)||{}).num:(EX.num||nums[0]||0);const subs=num?examSubjects(num):[];if(EX.subj&&!subs.includes(EX.subj))EX.subj='';
  const pool=sec&&EX.subj?examPool(num,EX.subj):[];const live=!!(typeof db!=='undefined'&&db&&room);
  const past=S.runs.filter(r=>r.exam).sort((a,b)=>b.ts-a.ts).slice(0,12);const need=!sec?'Выберите класс':!EX.subj?'Выберите предмет':'';
  const opt=(a,v,cur,u)=>`<div class="opts">${v.map(n=>`<button class="${n===cur?'on':''}" data-a="${a}" data-n="${n}"><b>${n}</b>${u?`<small>${u}</small>`:''}</button>`).join('')}</div>`;
  return `<div class="head"><div><h1>Контрольная работа</h1><div class="muted">Сайт сам составит работу из готовых вопросов, проверит её и поставит оценки 2–5.</div></div></div>
  <div class="exg"><div class="exl">
  <section class="card stp">${stepH(1,'Кто пишет?','Сначала номер, потом буква класса')}${numRow(num,'ex-num')}${num?`<div class="exs"><b>${sec?'Пишет класс':'Какой именно '+num+' класс?'}</b>${secChips(num,EX.sec,'ex-sec')}</div>`:''}</section>
  ${num?`<section class="card stp">${stepH(2,'Какой предмет?','')}${subs.length?`<div class="sbks">${subs.map(x=>sbCard(x,EX.subj===x,'ex-subj',examPool(num,x).length+' вопросов в базе')).join('')}</div>`:'<div class="muted">Для этого класса по вашим предметам вопросов нет.</div>'}</section>`:''}
  <section class="card stp">${stepH(3,'Сколько вопросов и времени?','Обычно на урок: 20 вопросов и 40 минут')}<h3>Вопросов</h3>${opt('ex-n',[10,15,20,25,30],EX.n)}<h3>Минут</h3>${opt('ex-m',[15,20,30,40,45,60],EX.min)}</section>
  </div><aside class="exr"><section class="card exsum"><h2>Ваша контрольная</h2><dl><div><dt>Класс</dt><dd>${sec?esc(sec.name):'не выбран'}</dd></div><div><dt>Предмет</dt><dd>${EX.subj?esc(EX.subj):'не выбран'}</dd></div><div><dt>Вопросов</dt><dd>${EX.n}</dd></div><div><dt>Время</dt><dd>${EX.min} мин</dd></div></dl>
   <button class="btn gold big" data-a="ex-start" ${pool.length&&live?'':'disabled'}>Начать на телефонах</button><button class="btn glass big" data-a="ex-print" ${pool.length?'':'disabled'}>Распечатать 2 варианта и ключ</button>
   <div class="hint">${need?need+', и кнопки включатся.':!live?(W.DEMO?'В демо работает только печать. Чтобы начать на телефонах, войдите в свой кабинет.':'Нет связи с сервером, сейчас работает только печать.'):`Всё готово. Из ${pool.length} вопросов сайт выберет ${Math.min(EX.n,pool.length)}.`}</div></section>
  <section class="card"><h2>Как это проходит</h2><ol class="exh"><li>Ученики сканируют QR-код с доски и пишут имя и фамилию.</li><li>У каждого свой порядок вопросов и ответов, списать у соседа не получится.</li><li>Если ученик вышел со страницы, вы видите это сразу.</li><li>Время вышло, и работы сдаются сами.</li><li>Оценки готовы сразу, их можно скачать в Excel.</li></ol></section></aside></div>
  ${past.length?`<div class="card"><h2 style="margin-bottom:10px">Проведённые контрольные</h2><div class="list">${past.map(r=>{const rs=r.rows||[];const a=rs.length?rs.reduce((x,w)=>x+(w.total?w.correct/w.total*100:0),0)/rs.length:0;return `<div class="row"><b style="flex:1">${esc((secById(r.sectionId)||{}).name||'')} · ${esc(r.subject||'')}</b><span class="muted small">${fdt(r.ts)} · ${rs.length} уч.</span>${rs.length?pctChip(a):''}<button class="btn small" data-a="ex-res" data-id="${r.id}">Результаты</button></div>`}).join('')}</div></div>`:''}`}
W.examView=examView;
A['ex-n']=d=>{EX.n=+d.n;render()};A['ex-m']=d=>{EX.min=+d.n;render()};
A['ex-num']=d=>{EX.num=+d.n;EX.sec='';const z=secsNum(EX.num);if(z.length===1)EX.sec=z[0].id;render()};A['ex-sec']=d=>{EX.sec=d.id;EX.num=(gradeById(secById(d.id).gradeId)||{}).num;render()};A['ex-subj']=d=>{EX.subj=d.s;render()};
document.addEventListener('change',e=>{const id=e.target.id;if(id==='exSec'){EX.sec=e.target.value;EX.subj='';render()}if(id==='exSubj'){EX.subj=e.target.value;render()}if(id==='exN'){EX.n=+e.target.value;render()}if(id==='exMin')EX.min=+e.target.value});
function makeExam(){const sec=secById(EX.sec);const num=(gradeById(sec.gradeId)||{}).num;const pool=examPool(num,EX.subj);return{sec,num,qs:shuf(pool).slice(0,Math.min(EX.n,pool.length)),pool}}
A['ex-start']=()=>{const {sec,num,qs}=makeExam();if(!qs.length)return toast('Нет вопросов',true);const tid='x'+uid(),code=genCode(),title=`Контрольная: ${EX.subj}, ${sec.name}`;
  put('tests',tid,{exam:true,title,subject:EX.subj,topic:'Контрольная работа',gradeNum:num,level:3,minutes:EX.min,status:'ready',questions:qs},true);
  put('sessions',code,{exam:true,testId:tid,title,subject:EX.subj,topic:'Контрольная работа',level:3,minutes:EX.min,sectionId:sec.id,sectionName:sec.name,questions:qs.map(q=>({q:q.q,o:q.o})),status:'lobby',created:Date.now(),runId:'r'+uid(),scores:{}},true);
  log(`${sec.name}: контрольная по предмету «${EX.subj}», код ${code}`);go('s-'+code)};
A['ex-print']=()=>{const {sec,qs,pool}=makeExam();const n=qs.length;const v2=shuf(pool.filter(q=>!qs.includes(q))).slice(0,n);const V2=v2.length>=n?v2:shuf(qs);
  const mix=qs=>qs.map(q=>{const o=shuf(q.o.map((t,k)=>({t,k})));return{q:q.q,o:o.map(x=>x.t),c:o.findIndex(x=>x.k===q.c)}});const A1=mix(qs),A2=mix(V2);const L='АБВГДЕ';
  const sheet=(vs,v)=>`<section class="ex-p"><div class="ex-ph"><b>Diplomat International School</b><span>Контрольная работа · ${esc(EX.subj)} · ${esc(sec.name)}</span><span class="ex-v">Вариант ${v}</span></div><div class="ex-pn">Фамилия, имя: ____________________________ &nbsp; Дата: __________</div><ol>${vs.map(q=>`<li><b>${esc(q.q)}</b><div class="ex-po">${q.o.map((o,k)=>`<span>${L[k]}) ${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol></section>`;
  const key=`<section class="ex-p"><div class="ex-ph"><b>Ключ ответов (для учителя)</b><span>${esc(EX.subj)} · ${esc(sec.name)}</span></div><div class="ex-key">${[[A1,'I'],[A2,'II']].map(([vs,v])=>`<div><h3>Вариант ${v}</h3><div class="ex-kg">${vs.map((q,i)=>`<span>${i+1}. <b>${L[q.c]}</b></span>`).join('')}</div></div>`).join('')}</div><div class="ex-scale">Оценки: «5» — от ${(meta().th||[85])[0]}%, «4» — от ${(meta().th||[85,70])[1]}%, «3» — от ${(meta().th||[85,70,50])[2]}%, ниже — «2».</div></section>`;
  printHTML(sheet(A1,'I')+sheet(A2,'II')+key)};
function examResults(run,sess){const rs=(run&&run.rows||[]).map(w=>({...w,p:w.total?w.correct/w.total*100:0})).sort((a,b)=>String(a.name||'').localeCompare(String(b.name||''),'ru'));
  if(!rs.length)return empty('Никто не сдал работу.');const marks=[5,4,3,2].map(m=>({m,n:rs.filter(w=>exMark(w.p)===m).length}));const avgP=rs.reduce((a,w)=>a+w.p,0)/rs.length,avgM=rs.reduce((a,w)=>a+exMark(w.p),0)/rs.length,q=rs.filter(w=>exMark(w.p)>=4).length;
  return `<div class="grid g4">${kpi('Сдали работу',rs.length)}${kpi('Средний результат',r0(avgP)+'%')}${kpi('Средняя оценка',r1(avgM))}${kpi('Качество знаний',r0(q/rs.length*100)+'%')}</div>
   <div class="card"><div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:12px"><h2 style="flex:1">Оценки</h2>${marks.map(x=>`<span class="ex-mk m${x.m}">«${x.m}» — ${x.n}</span>`).join('')}<button class="btn small" data-a="ex-csv" data-id="${run.id}">Скачать Excel</button></div>
   <div class="scroll"><table class="tbl"><thead><tr><th>Ученик</th><th>Верно</th><th>%</th><th>Оценка</th><th>Выходил со страницы</th></tr></thead><tbody>${rs.map(w=>`<tr><td><b>${esc(w.name||pLabel(w.pid))}</b></td><td class="num">${w.correct}/${w.total}</td><td>${pctChip(w.p)}</td><td>${markBadge(exMark(w.p))}</td><td>${w.leaves?`<span class="chip red">${w.leaves} раз</span>`:'<span class="chip green">нет</span>'}</td></tr>`).join('')}</tbody></table></div></div>`}
W.examResults=examResults;
A['ex-res']=d=>{const r=S.runs.find(x=>x.id===d.id);if(!r)return;openModal(`<div class="row"><div><h2>${esc(r.title)}</h2><div class="muted small">${fdt(r.ts)}</div></div><span class="sp"></span><button class="btn sq" data-a="close" aria-label="Закрыть">${ic('x')}</button></div><div style="margin-top:14px;display:flex;flex-direction:column;gap:14px">${examResults(r)}</div>`)};
A['ex-csv']=d=>{const r=S.runs.find(x=>x.id===d.id);const qq=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';const rows=[['Ученик','Верно','Всего','%','Оценка','Выходил со страницы']].concat((r.rows||[]).map(w=>{const p=w.total?w.correct/w.total*100:0;return[w.name||pLabel(w.pid),w.correct,w.total,Math.round(p),exMark(p),w.leaves||0]}));
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+rows.map(x=>x.map(qq).join(';')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='kontrolnaya-'+new Date(r.ts).toISOString().slice(0,10)+'.csv';document.body.appendChild(a);a.click();a.remove()};
/* выход со страницы во время контрольной */
document.addEventListener('visibilitychange',()=>{try{if(document.hidden&&J&&J.exam&&J.st==='started'&&Q){J.leaves=(J.leaves||0)+1;J.rm&&J.rm.presence({leaves:J.leaves}).catch(()=>{});try{const sv=JSON.parse(sessionStorage.getItem('kl-j')||'{}');sv.leaves=J.leaves;sessionStorage.setItem('kl-j',JSON.stringify(sv))}catch(e){}}}catch(e){}});

/* ================= УЧЕНИК: УЧИТЬСЯ САМОСТОЯТЕЛЬНО ================= */
const LS={g:0,k:'',tab:'book',topic:'',rd:null,rdErr:'',rdBusy:false,lvl:1,qs:null,i:0,pick:-1,ok:0,err:[],all:false,f:'',rep:false};W.LEARN_STATE=LS;try{LS.g=(ls('kl-learn')||{}).g||0}catch(e){}
const lSubjects=g=>{const out=[];const B=W.BANK||{};(W.SUBJECTS||[]).forEach(s=>{if(['law','tech','pe','nvp'].includes(s.k))return;if(g>=s.g[0]&&g<=s.g[1])out.push(s)});if(B[g]&&!out.some(s=>s.n===B[g].subject))out.unshift({k:'bank',n:B[g].subject,g:[g,g]});return out};
function lQuestions(g,s,l){try{if(s.k==='bank'||((W.BANK||{})[g]&&W.BANK[g].subject===s.n)){const lv=W.BANK[g].levels[l-1];return lv?lv.map(parseQ):[]}const q=W.subjectQuestions?subjectQuestions(s.k,g,l):null;return(q||[]).map(x=>typeof x==='string'?parseQ(x):x).filter(x=>x&&x.o&&x.c!=null)}catch(e){return[]}}
function lBooks(g,name){const L=(W.TEXTBOOKS||{})[g]||[];const w=name.toLowerCase().split(/[\s(]/)[0].slice(0,6);return L.filter(b=>b[0].toLowerCase().includes(w))}
function lTopics(g,name){try{const s=curSubjects(g).find(x=>x.n===name)||curSubjects(g).find(x=>x.n.toLowerCase().startsWith(name.toLowerCase().slice(0,5)));if(!s)return[];const out=[];(s.c||[]).forEach(ch=>ch.t.forEach(t=>{if(goodTopic(t))out.push(t)}));return [...new Set(out)]}catch(e){return[]}}
const LTOOLS={'Химия':['mendeleev','molar'],'Физика':['phys','calc'],'Математика':['math','mult','calc'],'Алгебра':['math','calc'],'Геометрия':['math','calc'],'Английский язык':['irr'],'Естествознание':['mendeleev']};
const plu=(n,a,b,c)=>{const m=n%100,k=n%10;return n+' '+(m>10&&m<20?c:k===1?a:k>1&&k<5?b:c)};
function uWrap(h,sec){if(typeof me!=='undefined'&&me&&me.role==='student'&&W.stuWrap)return W.stuWrap(h,sec);const L=[['sub','Предметы','learn'],['help','Домашка','learn-help'],['tools','Инструменты','learn-tools']];return `<div class="u"><header class="u-top"><button class="u-logo" data-a="lr-home" aria-label="На главную"><img src="logo.png" alt=""><b>Diplomat</b></button><nav>${L.map(x=>`<button class="${sec===x[0]?'on':''}" data-a="${x[0]==='sub'?'lr-home':'go'}" data-h="${x[2]}">${x[1]}</button>`).join('')}</nav><button class="u-code" data-a="go" data-h="join">Код теста</button></header><main class="u-main">${h}</main><footer class="u-foot"><span>Diplomat International School</span><span class="by">By Mirtemirov Ozodbek</span></footer></div>`}
function learnView(r){if(!Object.keys(CUR()).length&&!LS.currAsked){LS.currAsked=true;try{loadCurr()}catch(e){}}
  const p=r.split('-');
  if(p[1]==='tool'&&p[2])return uWrap(toolsView('tools-'+p[2]).replace(/data-h="tools"/g,'data-h="learn-tools"'),'tools');
  if(p[1]==='help')return uWrap(helpView(),'help');
  if(p[1]==='tools')return uWrap(`<h1>Инструменты</h1><div class="u-list">${TOOL_LIST.filter(t=>t.k!=='pick'&&t.k!=='board').map(t=>`<button data-a="go" data-h="learn-tool-${t.k}"><b>${t.n}</b><span>${t.d}</span></button>`).join('')}</div>`,'tools');
  const g=LS.g,subs=g?lSubjects(g):[],s=subs.find(x=>x.k===LS.k),pr=lProg();
  if(!g)return uWrap(`<h1>В каком ты классе?</h1><div class="u-gr">${[1,2,3,4,5,6,7,8,9,10,11].map(n=>`<button data-a="lr-g" data-g="${n}">${n}<small>класс</small></button>`).join('')}</div>`,'sub');
  if(!s){const last=pr.last&&pr.last.g===g?subs.find(x=>x.k===pr.last.k):null;const srt=[...subs].sort((a,b)=>a.n.localeCompare(b.n,'ru'));
    return uWrap(`<div class="u-h"><h1>${g} класс</h1><button class="u-a" data-a="lr-g" data-g="0">Сменить класс</button></div>${pr.solved?`<p class="u-pr">${lStreak(pr)>1?plu(lStreak(pr),'день','дня','дней')+' подряд, ':''}${plu(pr.solved,'задача решена','задачи решены','задач решено')}, верно ${Math.round((pr.right||0)/pr.solved*100)}%</p>`:''}
    ${last?`<button class="u-next" data-a="lr-s" data-k="${last.k}"><span>Продолжить</span><b>${esc(last.n)}</b></button>`:''}
    <div class="u-sub">${srt.map(x=>`<button data-a="lr-s" data-k="${x.k}">${sbIc(x.n)}<b>${esc(x.n)}</b></button>`).join('')}</div>`,'sub')}
  const back=(t,a)=>`<button class="u-a u-back" data-a="${a||'lr-s'}" data-k="">${ic('back')}${t}</button>`;
  if(LS.rdBusy)return uWrap(`${back(esc(s.n),'lr-rdx')}<h1>${esc(LS.topic)}</h1><p class="u-pr">Собираю материал…</p>`,'sub');
  if(LS.rd)return uWrap(back(esc(s.n),'lr-rdx')+lReader(),'sub');
  if(LS.qs)return uWrap(lPractice(g,s),'sub');
  const books=lBooks(g,s.n),tl=LTOOLS[s.n]||[],all=lTopics(g,s.n),f=LS.f.trim().toLowerCase();
  return uWrap(`${back(g+' класс')}<h1>${esc(s.n)}</h1>
   <section><h2>Решать задачи</h2><div class="u-lv">${[1,2,3,4,5].map(l=>{const n=lQuestions(g,s,l).length,b=(pr.best||{})[g+'|'+s.n+'|'+l];return `<button data-a="lr-lv" data-l="${l}" ${n?'':'disabled'}><b>${l}</b><span>${LVN[l-1]}</span><small>${b!=null?'лучший '+b+' из 10':n?'10 задач':'пока нет'}</small></button>`}).join('')}</div></section>
   <section><h2>Повторить тему</h2>${LS.rdErr?`<p class="u-err">${esc(LS.rdErr)}</p>`:''}<form class="u-q"><input id="lrQ" placeholder="Найти или написать свою тему" value="${esc(LS.f)}" autocomplete="off" aria-label="Тема"><button data-a="lr-read" data-submit>Открыть</button></form><div id="lrTops">${topList(all,f)}</div></section>
   ${books.length?`<section><h2>Учебник</h2><div class="u-list">${books.map(([n,u,y])=>`<a href="${u}" target="_blank" rel="noopener"><b>${esc(n)}</b><span>${y||''}</span></a>`).join('')}</div></section>`:''}
   ${tl.length?`<section><h2>Пригодится</h2><div class="u-list">${tl.map(k=>{const t=TOOL_LIST.find(x=>x.k===k);return `<button data-a="go" data-h="learn-tool-${k}"><b>${t.n}</b><span>${t.d}</span></button>`}).join('')}</div></section>`:''}`,'sub')}
W.learnView=learnView;
function topList(all,f){const L=all.map((t,i)=>[cleanTopic(t),i]).filter(x=>!f||x[0].toLowerCase().includes(f)),cut=!LS.all&&!f&&L.length>8;return L.length?`<ol class="u-tp">${(cut?L.slice(0,8):L).map(([t,i])=>`<li><button data-a="lr-read" data-i="${i}">${esc(t)}</button></li>`).join('')}</ol>${cut?`<button class="u-a" data-a="lr-all">Показать все ${L.length}</button>`:''}`:f?'<p class="u-pr">В списке такой темы нет. Нажми «Открыть», и я поищу.</p>':''}
document.addEventListener('input',e=>{if(e.target.id==='lrQ'){LS.f=e.target.value;const s=lSubjects(LS.g).find(x=>x.k===LS.k),b=$('#lrTops');if(s&&b)b.innerHTML=topList(lTopics(LS.g,s.n),LS.f.trim().toLowerCase())}});
A['lr-all']=()=>{LS.all=true;render()};
const lReset=()=>{LS.rd=null;LS.qs=null;LS.rdErr='';LS.f='';LS.all=false};
A['lr-home']=()=>{LS.k='';LS.lesson=null;lReset();go('learn')};
A['lr-g']=d=>{LS.g=+d.g;LS.k='';lReset();const p=lProg();p.g=LS.g;lSave(p);go('learn')};
A['lr-s']=d=>{LS.k=d.k;LS.lesson=null;lReset();if(d.k){const p=lProg();p.last={g:LS.g,k:d.k};lSave(p)}go('learn')};
A['lr-read']=async d=>{const g=LS.g,s=lSubjects(g).find(x=>x.k===LS.k);let q=d.i!=null?cleanTopic(lTopics(g,s.n)[+d.i]):(($('#lrQ')||{}).value||'').trim();if(!q){LS.rdErr='Выбери тему из списка или напиши свою.';return render()}
  LS.topic=q;LS.rdBusy=true;LS.rdErr='';render();scrollTo(0,0);try{const mk=await makeSlides(q,s.n,g,99);LS.rd={t:q,slides:mk.slides,src:mk.src}}catch(e){LS.rdErr=`По теме «${q}» материала не нашлось. Попробуй одним-двумя словами или открой учебник ниже.`}LS.rdBusy=false;render()};
function lReader(){const R=LS.rd,q=R.slides.find(x=>x.t==='q');return `<article class="u-art"><h1>${esc(R.t)}</h1>${R.slides.filter(x=>!['title','q','end'].includes(x.t)).map((x,i)=>`<section class="u-${x.t}">${i||x.src==='own'?`<h2>${esc(x.h)}</h2>`:''}${x.t==='text'?(x.b||[]).map(b=>`<p>${esc(b)}</p>`).join(''):blockHTML(x)}${x.img&&i<3&&R.slides.findIndex(z=>z.img===x.img)===R.slides.indexOf(x)?`<img src="${esc(x.img)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}</section>`).join('')}
  ${q?`<section><h2>Проверь себя</h2>${q.b.map((x,i)=>`<details><summary>${esc(x)}</summary><p>${esc((q.a||[])[i]||'')}</p></details>`).join('')}</section>`:''}
  ${R.slides.length?'':'<p>Статьи по этой теме в Википедии не нашлось. Открой учебник или спроси учителя.</p>'}${LS.lesson&&LS.lesson.homework?`<section class="u-hw"><h2>Домашнее задание</h2><p>${esc(LS.lesson.homework)}</p></section>`:''}
  <div class="u-act"><button class="u-b" data-a="${LS.lesson?'lr-topic':'lr-lv'}" data-l="1">Решить 10 задач</button>${LS.lesson&&LS.lesson.teacherId?`<button class="u-b sec" data-a="sc-ask" data-id="${LS.lesson.teacherId}" data-t="${esc(R.t)}">Спросить учителя</button>`:''}</div>${R.slides.length?'':'<!--'}<p class="u-src" ${R.src==='own'?'hidden':''}>По материалам Википедии: <a href="https://ru.wikipedia.org/wiki/${encodeURIComponent(R.src||R.t)}" target="_blank" rel="noopener">${esc(R.src||R.t)}</a></p>${R.slides.length?'':'-->'}</article>`}
A['lr-rdx']=()=>{LS.rd=null;LS.rdBusy=false;if(LS.lesson){LS.lesson=null;LS.k='';return go('home')}render()};
/* тема урока из кабинета ученика */
W.openTopic=async(g,name,topic,lesson)=>{const s=lSubjects(g).find(x=>x.n===name)||lSubjects(g).find(x=>x.n.toLowerCase().startsWith(name.toLowerCase().slice(0,5)));if(!s)return toast('По этому предмету материалов на сайте пока нет',true);
  LS.g=g;LS.k=s.k;lReset();LS.lesson=lesson;LS.topic=topic;LS.rdBusy=true;go('learn');try{const mk=await makeSlides(topic,s.n,g,99);LS.rd={t:topic,slides:mk.slides,src:mk.src}}catch(e){LS.rd={t:topic,slides:[],src:''}}LS.rdBusy=false;render()};
/* сначала задачи, в которых встречаются слова темы */
function byTopic(g,s){const w=cleanTopic(LS.topic).toLowerCase().split(/[^a-zа-яё]+/).filter(x=>x.length>4).map(x=>x.slice(0,5));const all=[2,1,3].flatMap(l=>lQuestions(g,s,l)),hit=q=>{const t=(q.q+' '+q.o.join(' ')).toLowerCase();return w.some(x=>t.includes(x))};const a=shuf(all.filter(hit)),b=shuf(all.filter(q=>!hit(q)));LS.hits=Math.min(10,a.length);return [...a,...b].slice(0,10)}
A['lr-topic']=()=>{const g=LS.g,s=lSubjects(g).find(x=>x.k===LS.k),q=byTopic(g,s);if(!q.length)return toast('Задач по этому предмету пока нет',true);LS.lvl=2;LS.rd=null;LS.qs=q.map(x=>({...x,r:undefined}));LS.rep=false;LS.i=0;LS.pick=-1;LS.ok=0;LS.err=[];render();scrollTo(0,0)};
const LVN=['Очень лёгкий','Лёгкий','Средний','Сложный','Очень сложный'];
function lPractice(g,s){const qs=LS.qs,x=`<button class="u-a u-back" data-a="lr-stop">${ic('back')}${esc(s.n)}</button>`;
  if(LS.i>=qs.length){const p=LS.ok/qs.length*100;return `${x}<div class="u-res"><div class="u-big">${LS.ok}<i>из ${qs.length}</i></div><h1>${p===100?'Без единой ошибки':p>=80?'Очень хорошо':p>=50?'Неплохо, но есть что повторить':'Стоит повторить тему'}</h1>
   <div class="u-act">${LS.err.length?`<button class="u-b" data-a="lr-again">Исправить ${plu(LS.err.length,'ошибку','ошибки','ошибок')}</button>`:LS.lvl<5?`<button class="u-b" data-a="lr-lv" data-l="${LS.lvl+1}">Дальше: ${LVN[LS.lvl].toLowerCase()} уровень</button>`:''}<button class="u-b sec" data-a="lr-lv" data-l="${LS.lvl}">Другие 10 задач</button></div>
   ${LS.err.length?`<h2>Где ошибся</h2><ol class="u-er">${LS.err.map(q=>`<li><p>${esc(q.q)}</p><b>${esc(q.o[q.c])}</b></li>`).join('')}</ol>`:''}</div>`}
  const q=qs[LS.i],done=LS.pick>=0;return `${x}<div class="u-pq"><div class="u-dots" role="img" aria-label="Задача ${LS.i+1} из ${qs.length}">${qs.map((z,i)=>`<i class="${i<LS.i||(i===LS.i&&done)?(z.r?'ok':'no'):i===LS.i?'cur':''}"></i>`).join('')}</div><h1>${esc(q.q)}</h1><div class="u-op">${q.o.map((o,k)=>`<button class="${done?(k===q.c?'ok':k===LS.pick?'no':'dim'):''}" data-a="lr-pick" data-k="${k}" ${done?'disabled':''}>${esc(o)}</button>`).join('')}</div><div class="u-fb" aria-live="polite">${done?`<span class="${q.r?'ok':'no'}">${q.r?'Верно':'Неверно. Правильный ответ: '+esc(q.o[q.c])}</span><button class="u-b" data-a="lr-next">${LS.i<qs.length-1?'Дальше':'Результат'}</button>`:''}</div></div>`}
A['lr-stop']=()=>{LS.qs=null;render()};
A['lr-again']=()=>{LS.qs=LS.err.map(q=>({...q,r:undefined}));LS.rep=true;LS.i=0;LS.pick=-1;LS.ok=0;LS.err=[];render()};
document.addEventListener('keydown',e=>{if(!$('.u-pq')||e.target.closest('input,textarea'))return;const n=+e.key;if(LS.pick<0&&n>=1&&n<=6&&LS.qs[LS.i].o[n-1]!=null){e.preventDefault();A['lr-pick']({k:n-1})}else if(LS.pick>=0&&e.key==='Enter'){e.preventDefault();A['lr-next']()}});
/* ---------- Помощь по ДЗ ---------- */
const HP={q:'',res:null,busy:false};
function helpView(){return `<h1>Домашка</h1><p class="u-pr">Уравнение решу по шагам, формулу посчитаю, непонятное слово объясню.</p>
  <form class="u-q big"><input id="hpQ" placeholder="x² − 7x + 12 = 0" value="${esc(HP.q)}" autocomplete="off" aria-label="Задание или вопрос"><button data-a="hp-go" data-submit ${HP.busy?'disabled':''}>${HP.busy?'Ищу…':'Разобрать'}</button></form>
  <p class="u-ex">Например: ${['5x + 3 = 2x − 9','25% от 360','Ca(OH)2','Фотосинтез'].map(x=>`<button class="u-a" data-a="hp-ex" data-v="${esc(x)}">${esc(x)}</button>`).join(' ')}</p>
  ${HP.res?`<div class="hp-res">${HP.res}</div>`:''}`}
A['hp-ex']=d=>{HP.q=d.v;const e=$('#hpQ');if(e)e.value=d.v;A['hp-go']()};
A['hp-go']=async()=>{const el=$('#hpQ');if(el)HP.q=el.value.trim();const q=HP.q;if(!q){HP.res='<div class="pr-err">Напиши задание в поле выше.</div>';return render()}
  let r=null;try{r=mathHelp(q)}catch(e){r=null}
  if(!r&&/^[A-Z][A-Za-z0-9()\[\]·.*]*$/.test(q.replace(/\s/g,''))&&/[A-Z]/.test(q)){try{T.f=q.replace(/\s/g,'');molar(T.f);r=`<h3>Молярная масса</h3>${molarOut()}<p class="muted small">M = сумма (Ar × число атомов). Массовая доля элемента = его масса ÷ M × 100%.</p>`}catch(e){}}
  if(r){HP.res=r;return render()}
  HP.busy=true;HP.res=null;render();
  try{const t=await wikiFind(q.replace(/[?¿!.]+$/,'').replace(/^(что такое|кто такой|кто такая|что значит|объясни|расскажи про|расскажи о)\s+/i,''),'');if(!t)throw 0;const pg=await wikiPage(t);const L=sents(pg.text.split(/\n==/)[0]).slice(0,5);if(!L.length)throw 0;
    HP.res=`<div class="hp-wiki">${pg.imgs[0]?`<img src="${esc(pg.imgs[0])}" alt="" referrerpolicy="no-referrer">`:''}<div><h3>${esc(pg.title)}</h3>${L.map(x=>`<p>${esc(x)}</p>`).join('')}<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><a class="btn small" href="https://ru.wikipedia.org/wiki/${encodeURIComponent(pg.title)}" target="_blank" rel="noopener">Читать подробнее ↗</a></div><div class="tiny muted" style="margin-top:8px">Источник: Википедия. Перескажи своими словами — так лучше запомнится.</div></div></div>`}
  catch(e){HP.res='<div class="pr-err">Не нашёл объяснение. Попробуй написать короче: одно-два ключевых слова, например «Фотосинтез».</div>'}HP.busy=false;render()};
/* решатель: выражения, проценты, линейные и квадратные уравнения */
function polyParse(src){let s=src.replace(/\s+/g,'').replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/[÷:]/g,'/').replace(/,/g,'.').replace(/²/g,'^2').replace(/³/g,'^3').replace(/[хХX]/g,'x');let i=0;
  const add=(a,b,k=1)=>{const r=[];for(let j=0;j<Math.max(a.length,b.length);j++)r[j]=(a[j]||0)+k*(b[j]||0);return r};
  const mul=(a,b)=>{const r=[];a.forEach((x,p)=>b.forEach((y,q)=>r[p+q]=(r[p+q]||0)+x*y));for(let j=0;j<r.length;j++)r[j]=r[j]||0;return r};
  const E=()=>{let v=Tm();while(s[i]==='+'||s[i]==='-'){const o=s[i++];v=add(v,Tm(),o==='+'?1:-1)}return v};
  const Tm=()=>{let v=F();for(;;){if(s[i]==='*'){i++;v=mul(v,F())}else if(s[i]==='/'){i++;const d=F();if(d.length>1&&d.slice(1).some(x=>x))throw 'div';if(!d[0])throw 'zero';v=v.map(x=>x/d[0])}else if(i<s.length&&/[0-9x(√]/.test(s[i]))v=mul(v,F());else break}return v};
  const F=()=>{if(s[i]==='-'){i++;return F().map(x=>-x)}if(s[i]==='+'){i++;return F()}let b=P();if(s[i]==='^'){i++;const e=P();if(e.length>1&&e.slice(1).some(x=>x))throw 'pow';const n=e[0];if(b.length===1)return[Math.pow(b[0],n)];if(!Number.isInteger(n)||n<0||n>4)throw 'pow';let r=[1];for(let k=0;k<n;k++)r=mul(r,b);return r}return b};
  const P=()=>{if(s[i]==='('){i++;const v=E();if(s[i]!==')')throw 'paren';i++;return v}if(s[i]==='√'){i++;const v=P();if(v.length>1&&v.slice(1).some(x=>x))throw 'sqrt';return[Math.sqrt(v[0])]}if(s[i]==='x'){i++;return[0,1]}const m=s.slice(i).match(/^\d+(\.\d+)?/);if(!m)throw 'tok';i+=m[0].length;return[+m[0]]};
  const v=E();if(i<s.length)throw 'rest';return v}
const nf=x=>{if(Math.abs(x-Math.round(x))<1e-9)return String(Math.round(x)).replace('-','−');for(let d=2;d<=12;d++){const n=x*d;if(Math.abs(n-Math.round(n))<1e-9)return (Math.round(n)<0?'−':'')+Math.abs(Math.round(n))+'/'+d}return String(+x.toFixed(4)).replace('.',',').replace('-','−')};
const pn=x=>x<0?'('+nf(x)+')':nf(x);
const sg=x=>x<0?' − '+nf(-x):' + '+nf(x);
function polyStr(c){const t=[];for(let k=c.length-1;k>=0;k--){const a=c[k]||0;if(Math.abs(a)<1e-12)continue;const ab=Math.abs(a),co=(ab===1&&k>0)?'':nf(ab),xs=k===0?'':k===1?'x':'x²';t.push((a<0?'−':'+')+' '+co+xs)}if(!t.length)return '0';let r=t.join(' ');return r.startsWith('+ ')?r.slice(2):r.replace(/^− /,'−')}
function mathHelp(q){let s=q.trim().replace(/[?]+$/,'');
  const pc=s.match(/^(\d+(?:[.,]\d+)?)\s*%\s*(?:от|of)\s*(\d+(?:[.,]\d+)?)$/i);if(pc){const a=+pc[1].replace(',','.'),b=+pc[2].replace(',','.');const r=a*b/100;return step('Проценты',[`${nf(a)}% от ${nf(b)} — это ${nf(b)} × ${nf(a)} ÷ 100`,`= ${nf(b*a)} ÷ 100`],'Ответ: '+nf(r))}
  if(!/[0-9x хХX]/.test(s)||/[а-яё]{3,}/i.test(s.replace(/от/g,'')))return null;
  if(s.includes('=')){const [L,R]=s.split('=');if(!L.trim()||R===undefined||!R.trim())return null;const a=polyParse(L),b=polyParse(R);const c=[];for(let k=0;k<Math.max(a.length,b.length);k++)c[k]=(a[k]||0)-(b[k]||0);while(c.length>1&&Math.abs(c[c.length-1])<1e-12)c.pop();
    const st=[`Переносим всё в левую часть: ${polyStr(c)} = 0`];
    if(c.length>3)return step('Уравнение',[...st,'Это уравнение степени выше второй — такие пока не решаю. Попробуй разложить на множители.'],'');
    if(c.length===3){const [C,B,A]=c;st.push(`Это квадратное уравнение: a = ${nf(A)}, b = ${nf(B)}, c = ${nf(C)}`);const D=B*B-4*A*C;st.push(`Дискриминант: D = b² − 4ac = ${pn(B)}² − 4·${pn(A)}·${pn(C)} = ${nf(D)}`);
      if(D<0)return step('Квадратное уравнение',[...st,'D < 0, поэтому действительных корней нет.'],'Ответ: корней нет');
      if(Math.abs(D)<1e-12){const x=-B/(2*A);st.push(`D = 0, корень один: x = −b / 2a = ${nf(-B)} / ${nf(2*A)} = ${nf(x)}`);return step('Квадратное уравнение',st,'Ответ: x = '+nf(x))}
      const sq=Math.sqrt(D),x1=(-B+sq)/(2*A),x2=(-B-sq)/(2*A);st.push(`√D = ${Number.isInteger(sq)?sq:'√'+nf(D)+' ≈ '+nf(+sq.toFixed(4))}`);st.push(`x₁ = (−b + √D) / 2a = (${nf(-B)} + ${Number.isInteger(sq)?sq:nf(+sq.toFixed(4))}) / ${nf(2*A)} = ${nf(+x1.toFixed(6))}`);st.push(`x₂ = (−b − √D) / 2a = (${nf(-B)} − ${Number.isInteger(sq)?sq:nf(+sq.toFixed(4))}) / ${nf(2*A)} = ${nf(+x2.toFixed(6))}`);
      st.push(`Проверка по Виета: x₁ + x₂ = ${nf(+(x1+x2).toFixed(6))} = −b/a, x₁·x₂ = ${nf(+(x1*x2).toFixed(6))} = c/a`);return step('Квадратное уравнение',st,`Ответ: x₁ = ${nf(+x1.toFixed(6))}, x₂ = ${nf(+x2.toFixed(6))}`)}
    if(c.length===2){const [B,A]=c;st.push(`Это линейное уравнение: ${nf(A)}x = ${nf(-B)}`);const x=-B/A;st.push(`Делим обе части на ${nf(A)}: x = ${nf(-B)} / ${pn(A)} = ${nf(x)}`);return step('Линейное уравнение',st,'Ответ: x = '+nf(x))}
    return step('Уравнение',st,Math.abs(c[0])<1e-12?'Верно при любом x':'Решений нет')}
  if(/x/i.test(s)){const p=polyParse(s);return step('Упрощение выражения',[`${esc(q)} = ${polyStr(p)}`],'Ответ: '+polyStr(p))}
  const v=polyParse(s);if(v.length!==1||!isFinite(v[0]))return null;return step('Вычисление',[`${esc(q)} = ${nf(+v[0].toFixed(8))}`],'Ответ: '+nf(+v[0].toFixed(8)))}
function step(t,st,ans){return `<h3>${t}</h3><ol class="hp-steps">${st.map(x=>`<li>${x}</li>`).join('')}</ol>${ans?`<div class="hp-ans">${ans}</div>`:''}<div class="tiny muted" style="margin-top:8px">Перепиши решение в тетрадь своими словами и проверь каждый шаг.</div>`}
W.mathHelp=mathHelp;
A['lr-lv']=d=>{const g=LS.g,s=lSubjects(g).find(x=>x.k===LS.k);LS.lvl=+d.l;LS.rd=null;LS.qs=shuf(lQuestions(g,s,LS.lvl)).slice(0,10).map(q=>({...q,r:undefined}));LS.rep=false;LS.i=0;LS.pick=-1;LS.ok=0;LS.err=[];render();scrollTo(0,0)};
A['lr-pick']=d=>{if(LS.pick>=0)return;LS.pick=+d.k;const q=LS.qs[LS.i],ok=LS.pick===q.c;q.r=ok;if(ok)LS.ok++;else LS.err.push(q);const pr=lProg();pr.solved=(pr.solved||0)+1;if(ok)pr.right=(pr.right||0)+1;pr.days=[...new Set([...(pr.days||[]),dayK(0)])].slice(-60);
  if(LS.i===LS.qs.length-1&&!LS.rep&&LS.qs.length===10){const s=lSubjects(LS.g).find(x=>x.k===LS.k),k=LS.g+'|'+s.n+'|'+LS.lvl;pr.best=pr.best||{};pr.best[k]=Math.max(pr.best[k]||0,LS.ok)}
  lSave(pr);render()};
const dayK=n=>{const d=new Date(Date.now()-n*864e5);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function lProg(){return ls('kl-learn')||{}}function lSave(p){ls('kl-learn',p)}
function lStreak(pr){const d=new Set(pr.days||[]);let n=0,k=d.has(dayK(0))?0:1;while(d.has(dayK(k))){n++;k++}return n}
A['lr-next']=()=>{LS.i++;LS.pick=-1;if(LS.i===LS.qs.length&&!LS.rep&&W.onPractice)W.onPractice(LS.lesson,LS.ok,LS.qs.length);render()};

render();
})();
