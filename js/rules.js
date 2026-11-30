/* Sistema BOOST · Reglas del sistema: batería, decaimiento, Boost, trabajo en vivo/sin cronómetro, marcas, Transfer, Juggernaut Drive, Orden del día, Balance Breaker. */
let S,W=null,V='hexagonos',TM='vivo',tipFor=null,toastT=0;
let lastV=null,lastDrawn={id:null,vals:null,jw:0},lastSideId=null,lastScore=0,justDone=null,radarAnim=0,closeT=0,enterT=0;
const hexById=id=>S.hexes.find(h=>h.id===id);
const actives=()=>S.hexes.filter(h=>h.status==='on');
const hasProfile=()=>!!String(S.profile.name||'').trim()&&S.profile.q.every(q=>String(q).trim());
const initial=()=>(String(S.profile.name||'').trim()[0]||'?').toUpperCase();
const divided=h=>!h.weak.length||!h.thr.length||[...h.weak,...h.thr].some(x=>!String(x.plan||'').trim());
const lvlOf=(x,diff)=>{let l=0;for(let i=1;i<LV.length;i++)if(x>=LV[i]*diff)l=i;return l};
const lvl=(h,p)=>lvlOf(p.xv*h.mult+p.xs,p.diff);
const vlvl=(h,p)=>lvlOf(p.xv*h.mult,p.diff);
const better=(p,a,b)=>p.dir>0?a>b:a<b;
const notWorse=(p,a,b)=>p.dir>0?a>=b:a<=b;
const jdEl=()=>S.jd.on?Math.min(S.jd.room,(Date.now()-S.jd.start)/6e4):0;
const liveEl=()=>S.live?Math.min(S.live.room,(Date.now()-S.live.start)/6e4):0;
const usedOn=k=>S.log.filter(e=>e.d===k).reduce((a,e)=>a+(e.min||0),0);
const usedWeek=()=>S.log.filter(e=>{const n=ddiff(e.d,today());return n>=0&&n<7}).reduce((a,e)=>a+(e.min||0),0);
const batt=()=>{const x=jdEl()+liveEl(),d=usedOn(today())+x,w=usedWeek()+x,P=S.profile;return{d,w,pct:Math.max(0,1-Math.max(d/P.day,w/P.week))}};
const boostOn=id=>!!(S.boost&&S.boost.hex===id&&S.boost.until>Date.now());
const coolLeft=()=>S.cool?Math.max(0,S.cool.end-Date.now()):0;
const grace=h=>h.status==='min'?0:PRIO[h.prio].g+Math.max(...h.pairs.map(p=>lvl(h,p)));
const scaleHex=(h,f)=>h.pairs.forEach(p=>{p.xs*=f;p.xv*=f});
const tipBtn=k=>`<button class="i" data-tip="${k}" aria-label="Más información">i</button>`;
const lv=(kind,attrs,label,cls)=>`<div class="lv"><div class="lvh"><span>${label}</span><span class="lvt"></span></div><div class="lbar ${cls||''}${kind==='live'||kind==='jd'?' run':''}" data-lv="${kind}" ${attrs||''}><i></i></div></div>`;
const addr=()=>cap(String(S.profile.nick||'joven').trim()||'joven');
const RM=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const praise=()=>PRAISE[Math.floor(Math.random()*PRAISE.length)];
function busy(h){if(coolLeft())return'Enfriamiento activo: la práctica está bloqueada.';if(S.jd.on&&S.jd.hex!==h.id)return`El Juggernaut Drive está activo en «${hexById(S.jd.hex)?.goal}».`;if(S.live&&S.live.hex!==h.id)return`Hay un trabajo en vivo en «${hexById(S.live.hex)?.goal}». Los demás hexágonos esperan.`;return''}
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;el.classList.remove('show');void el.offsetWidth;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,3800)}
function say(h,who,t){if(!h){toast(t);return}h.msgs.unshift({who,t,ts:Date.now()});h.msgs=h.msgs.slice(0,25)}
function decay(){const t=today();S.hexes.forEach(h=>{if(!h.checked){h.checked=t;return}if(h.checked===t)return;const g=grace(h),end=ddiff(h.last,t),start=ddiff(h.last,h.checked),k=Math.max(0,Math.min(60,end-Math.max(g,start)));h.checked=t;if(!k)return;const f=(h.status==='min'?.985:PRIO[h.prio].r)**k;scaleHex(h,f);if(h.status==='on')say(h,'Sistema',`Perdiste ${Math.round((1-f)*100)}% por ${k} día${k>1?'s':''} sin práctica. Un repaso corto detiene la caída.`)})}
function checkPrompts(){const t=today();actives().filter(x=>!x.prompt).forEach(h=>{const i=h.pairs.findIndex(p=>lvl(h,p)===5&&!p.asked);if(i>=0){h.pairs[i].asked=true;h.prompt={type:'m',pi:i};return}if(ddiff(h.last,t)>=7&&(!h.stallAsk||ddiff(h.stallAsk,t)>=7)){h.stallAsk=t;h.prompt={type:'s'}}})}
function balance(){const days=[0,1,2,3,4,5,6].map(ago),A=actives(),P=S.profile,n=A.length||1;
const orden=days.filter(k=>S.dayok[k]).length/7;
const batt7=days.filter(k=>usedOn(k)<=P.day&&!S.jdHist.includes(k)).length/7;
const care=A.filter(h=>ddiff(h.last,today())<grace(h)).length/n;
const ver=A.filter(h=>h.lastVer&&ddiff(h.lastVer,today())<7).length/n;
const lim=A.filter(h=>!divided(h)).length/n;
const C=[{k:'Orden diario',w:35,f:orden,d:`${Math.round(orden*7)} de 7 días con todo el Orden del día completo`},{k:'Respeto de tu batería',w:20,f:batt7,d:`${Math.round(batt7*7)} de 7 días dentro del límite y sin Juggernaut Drive`},{k:'Hexágonos cuidados',w:20,f:A.length?care:0,d:`${A.filter(h=>ddiff(h.last,today())<grace(h)).length} de ${A.length} activos sin decaer`},{k:'Trabajo verificado',w:15,f:A.length?ver:0,d:`${A.filter(h=>h.lastVer&&ddiff(h.lastVer,today())<7).length} de ${A.length} con prueba o Transfer esta semana`},{k:'Límites reconocidos',w:10,f:A.length?lim:0,d:`${A.filter(h=>!divided(h)).length} de ${A.length} sin XP dividido`}];
return{C,score:Math.round(C.reduce((a,c)=>a+c.w*c.f,0))}}
function bbCheck(){const{score}=balance(),on=score>=BB_GOAL;if(on&&!S.bbOn){S.bbOn=true;burst('BALANCE BREAKER','g');actives().forEach(h=>say(h,'Ddraig','¡Balance Breaker! Tienes el control ordenado de todo. Tu trabajo en vivo dentro de la ventana Boost vale ×1,5 extra.'));toast('¡Balance Breaker activado!')}
else if(!on&&S.bbOn){S.bbOn=false;actives().forEach(h=>say(h,'Ddraig','El Balance Breaker se apagó. Recupera el orden y volverá.'));toast('Balance Breaker desactivado')}}
function boostMin(h,a,b){if(!S.boost||S.boost.hex!==h.id)return 0;return Math.max(0,(Math.min(b,S.boost.until)-Math.max(a,S.boost.start))/6e4)}
function logAdd(h,mode,min,xp,extra){S.log.push(Object.assign({d:today(),hex:h?h.id:null,min,mode,xp:fv(xp),ts:Date.now()},extra||{}))}
function afterBatt(h){const nb=batt();if(nb.pct<=0)say(h,'Ddraig','Batería agotada por hoy. Lo que entrenaste necesita descanso para fijarse.');else if(nb.pct<.2)say(h,'Ddraig','Te queda poca batería. Cuida el cuerpo que lleva el poder.')}
function startLive(h,pi,target){const m=busy(h);if(m)return m;if(S.jd.on)return'El Juggernaut Drive ya cuenta tu tiempo en vivo.';if(S.live)return'Ya hay un trabajo en vivo.';const P=S.profile,b=batt(),room=Math.min(P.day-b.d,P.week-b.w);if(room<=1)return'Tu batería no da para otra sesión hoy.';
S.live={hex:h.id,pi,start:Date.now(),target:Math.min(target,room),room};say(h,'Ddraig',boostOn(h.id)?'Trabajo en vivo dentro de tu ventana Boost: esos minutos valen doble.':`Trabajo en vivo en «${h.pairs[pi].s}». Los demás hexágonos esperan.`);return''}
function endLive(auto){const L=S.live;if(!L)return;const h=hexById(L.hex),el=liveEl(),min=Math.max(1,Math.round(el)),now=Date.now();S.live=null;if(!h)return;
const p=h.pairs[L.pi]||h.pairs[0],bmin=Math.min(min,boostMin(h,L.start,now)),fl=S.bbOn?1.5:1,xp=((min-bmin)+bmin*2*fl)*XP_LIVE*(divided(h)?.5:1);
p.xs+=xp;h.last=today();logAdd(h,'vivo',min,xp,{pi:L.pi,boost:Math.round(bmin)});markWork(h,p,(min-bmin)+bmin*2);
say(h,'Ddraig',`${bmin>0?'¡Boost! ':''}Trabajo en vivo: ${fmtMin(min)}, +${fv(xp)} XP en «${p.s}»${bmin>0?` (${Math.round(bmin)} min a ×2${S.bbOn?' ×1,5':''})`:''}.`);
if(!auto&&el<L.target-1)say(h,'Ddraig',praise());if(auto)say(h,'Sistema','El trabajo en vivo se cerró al agotar tu batería.');afterBatt(h);toast(`+${fv(xp)} XP · ${fmtMin(min)} en vivo`)}
function manual(h,pi,min){const m=busy(h);if(m){toast(m);return}if(S.jd.on||S.live){toast('Ya hay un reloj en vivo contando tu tiempo.');return}
const P=S.profile,b=batt(),room=Math.min(P.day-b.d,P.week-b.w);if(room<=0){say(h,'Ddraig','Tu cuerpo llegó al límite. Descansa, o entra en Juggernaut Drive si aceptas el costo.');toast('Batería agotada');return}
if(min>room){min=Math.round(room);toast(`Solo quedaban ${min} min de batería; se registraron esos.`)}
const p=h.pairs[pi],xp=min*XP_MANUAL*(divided(h)?.5:1);p.xs+=xp;h.last=today();logAdd(h,'manual',min,xp,{pi});
say(h,'Ddraig',`Registrado sin cronómetro: ${fmtMin(min)}, +${fv(xp)} XP autodeclarado en «${p.s}». Sin Boost.`);afterBatt(h);toast(`+${fv(xp)} XP sin cronómetro`)}
function test(h,pi,val){const bz=busy(h);if(bz){toast(bz);return}
const p=h.pairs[pi],bo=boostOn(h.id),div=divided(h)?.5:1,t=today();let did=false,early=false,fixedAny=false;
p.marks.filter(m=>!m.fixed).forEach(m=>{if(!m.ready){early=true;return}if(!bo&&notWorse(p,val,m.v)){m.fixed=true;m.fxp=30*div;fixedAny=true;h.mult=Math.min(2,+(h.mult+.1).toFixed(2));p.xv+=30*div;did=true;say(h,'Ddraig',`Marca fijada en «${p.s}»: ${fv(m.v)} ${p.u}. Tu XP permanente sube a ×${h.mult.toFixed(1)}.`)}});
const ref=p.best??p.base;
if(better(p,val,ref)){p.best=val;p.marks.push({v:val,d:t,fixed:false,warm:bo,prog:0,xp:40*(bo?2:1)*div});p.xv+=40*(bo?2:1)*div;did=true;say(h,'Ddraig',`Nueva marca candidata: ${fv(val)} ${p.u}. Se llena sola con tu trabajo en vivo en este par (${needM(p)} min).${bo?' Como la mediste en caliente, al llenarse la mides en frío para fijarla.':''}`)}
if(!did){p.xv+=5*div;say(h,'Sistema',`Prueba registrada: ${fv(val)} ${p.u}. No superaste ${fv(ref)}.${bo?' Para fijar una marca hay que medir en frío, fuera de la ventana Boost.':early?' Tu candidata aún no llena su barra.':' En frío es normal: es la prueba honesta.'}`)}
if(fixedAny)burst('MARCA FIJADA','y');h.last=t;h.lastVer=t;toast(did?'Hay novedades en tus marcas':'Prueba registrada')}
function recalcBest(p){p.best=p.marks.reduce((a,m)=>a==null||better(p,m.v,a)?m.v:a,null)}
function editMark(h,pi,mi,v){const p=h.pairs[pi],m=p?.marks[mi];if(!m)return;const old=m.v;m.v=v;recalcBest(p);say(h,'Sistema',`Marca corregida en «${p.s}»: ${fv(old)} → ${fv(v)} ${p.u}. Editar no da ni quita XP.`);toast('Marca corregida')}
function delMark(h,pi,mi){const p=h.pairs[pi],m=p?.marks[mi];if(!m)return;const back=(m.xp??40)+(m.fixed?(m.fxp??30):0);p.xv=Math.max(0,p.xv-back);if(m.fixed)h.mult=Math.max(1,+(h.mult-.1).toFixed(2));p.marks.splice(mi,1);recalcBest(p);say(h,'Sistema',`Marca borrada en «${p.s}»: ${fv(m.v)} ${p.u}. Se revirtió su XP${m.fixed?' y bajó tu ×permanente':''}.`);toast('Marca borrada')}
function transfer(h,pi){const p=h.pairs[pi];if(p.tr===today()){toast('Ya registraste un Transfer hoy para este par.');return}const xp=25*(divided(h)?.5:1);p.xv+=xp;p.tr=today();h.last=today();h.lastVer=today();burst('TRANSFER','s');say(h,'Ddraig',`Transfer: enseñar es la prueba de que lo sabes. +${xp} XP verificado en «${p.s}».`);toast(`+${xp} XP verificado`)}
function startJD(h,pi){const m=busy(h);if(m)return m;if(S.live)return'Termina primero el trabajo en vivo.';const room=S.profile.day*1.5-usedOn(today());if(room<5)return'Hoy no queda margen ni para el Juggernaut Drive.';S.jd={on:true,hex:h.id,pi,start:Date.now(),room};S.jdHist.push(today());S.boost=null;say(h,'Ddraig',`Juggernaut Drive. Todo el poder en «${h.pairs[pi].s}». El reloj corre; el cuerpo paga después.`);return''}
function endJD(auto){const h=hexById(S.jd.hex),min=Math.max(1,Math.round(jdEl())),pi=S.jd.pi;S.jd={on:false};
if(h){const p=h.pairs[pi]||h.pairs[0],xp=min*XP_LIVE*(divided(h)?.5:1);p.xs+=xp;h.last=today();logAdd(h,'jd',min,xp,{pi});markWork(h,p,min);
say(h,'Ddraig',`Juggernaut Drive ${auto?'apagado al llegar al límite':'terminado'}: ${fmtMin(min)}, +${fv(xp)} XP en «${p.s}».`);
const f=.97**(min/30);actives().filter(o=>o.id!==h.id).forEach(o=>{scaleHex(o,f);say(o,'Sistema',`Daño colateral del Juggernaut Drive en «${h.goal}»: −${((1-f)*100).toFixed(1)}%.`)})}
const cm=Math.max(60,min*2),now=Date.now();S.cool={start:now,end:now+cm*6e4};
if(h){say(h,'Ddraig',`Enfriamiento de ${fmtMin(cm)}: nada de práctica, desconéctate de verdad.`);if(S.jdHist.filter(d=>ddiff(d,today())<7).length>=3)say(h,'Ddraig','Van 3 Juggernaut Drive en una semana. Toma una pausa larga: así no se llega al Balance Breaker.')}
toast('Juggernaut Drive terminado. Empieza el enfriamiento.')}
const dayTasks=(h,date)=>h.routine?.days?.[date.getDay()]||[];
const dayDur=(h,date)=>h.routine?.dur?.[date.getDay()]||dayTasks(h,date).length*12;
const doneOf=(h,k)=>((h.done&&h.done[k])||[]).filter(x=>typeof x==='number');
const routineHexes=()=>actives().filter(h=>h.kind==='fisico'&&dayTasks(h,new Date()).length);
const routineDone=h=>!!(h.done&&h.done[today()+'_log']);
function orderStatus(){const k=today(),dn=S.tdone[k]||[],tot=S.tasks.length+routineHexes().length,ok=S.tasks.filter(t=>dn.includes(t.id)).length+routineHexes().filter(routineDone).length;return{tot,ok,all:tot>0&&ok===tot}}
function syncDay(){const o=orderStatus(),k=today(),was=!!S.dayok[k];if(o.all&&!was){S.dayok[k]=true;toast('Orden del día completo');burst('ORDEN COMPLETO','g');const h=hexById(S.sel);if(h)say(h,'Ddraig','Orden del día completo. Así se forja el Balance Breaker.')}else if(!o.all&&was)delete S.dayok[k]}
function toggleOrder(id){const k=today(),arr=S.tdone[k]=S.tdone[k]||[],t=S.tasks.find(x=>x.id===id);if(!t)return;
if(arr.includes(id)){arr.splice(arr.indexOf(id),1);return}arr.push(id);justDone='o:'+id;const h=t.hex&&hexById(t.hex);
if(h&&h.status==='on'){const xp=5*(divided(h)?.5:1);h.pairs[0].xs+=xp;h.last=k;logAdd(h,'orden',0,xp,{task:t.t})}else logAdd(null,'orden',0,0,{task:t.t})}
function toggleTask(h,i){const k=today(),tasks=dayTasks(h,new Date());if(!tasks[i])return;h.done=h.done||{};const arr=h.done[k]=doneOf(h,k);
if(arr.includes(i)){if(h.done[k+'_log']){toast('El día ya se registró; queda marcado.');return}arr.splice(arr.indexOf(i),1);return}
const m=busy(h);if(m){toast(m);return}arr.push(i);justDone=`r:${h.id}:${i}`;
if(arr.length===tasks.length&&!h.done[k+'_log']){h.done[k+'_log']=1;const min=dayDur(h,new Date()),p=h.pairs[h.routine.pi||0],xp=min*XP_MANUAL*(divided(h)?.5:1);p.xs+=xp;h.last=k;logAdd(h,'rutina',min,xp,{pi:h.routine.pi||0});
say(h,'Ddraig',`Rutina del ${WD[new Date().getDay()]} completa: ${fmtMin(min)}, +${fv(xp)} XP en «${p.s}».`);if(batt().d>S.profile.day)say(h,'Ddraig','Con esta rutina pasaste tu límite de hoy. Mañana, descanso de verdad.');toast('Rutina del día completa')}}

function markWork(h,p,eq){p.marks.filter(m=>!m.fixed&&!m.ready).forEach(m=>{m.prog=(m.prog||0)+eq;if(m.prog<needM(p))return;m.prog=needM(p);
if(m.warm){m.ready=true;say(h,'Ddraig',`La marca ${fv(m.v)} ${p.u} de «${p.s}» se llenó con tu trabajo. Como se midió en caliente, mídela en frío para fijarla.`)}
else{m.fixed=true;m.ready=true;m.fxp=30*(divided(h)?.5:1);h.mult=Math.min(2,+(h.mult+.1).toFixed(2));p.xv+=m.fxp;say(h,'Ddraig',`Marca fijada en «${p.s}»: ${fv(m.v)} ${p.u}. Tu trabajo en vivo la volvió experiencia ganada: XP permanente ×${h.mult.toFixed(1)}.`);burst('MARCA FIJADA','y')}})}
function setNeed(h,pi,n){const p=h.pairs[pi];p.need=n;p.marks.filter(m=>!m.fixed&&!m.ready&&(m.prog||0)>=n).forEach(m=>{m.prog=n-1});say(h,'Sistema',`Trabajo para llenar marcas en «${p.s}»: ${n} min en vivo.`);toast('Actualizado')}
