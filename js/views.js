/* Sistema BOOST · Pantallas: barras en vivo, encabezado, hexágono animado, panel lateral, Hoy y Balance. */
function lvVal(el){const k=el.dataset.lv,now=Date.now();
if(k==='boost'&&S.boost){const r=S.boost.until-now;return[r/(S.boost.until-S.boost.start),fmtClock(r)+' restantes']}
if(k==='jd'&&S.jd.on){const e=jdEl();return[e/S.jd.room,`${fmtClock(e*6e4)} de ${fmtMin(S.jd.room)}`]}
if(k==='live'&&S.live){const e=liveEl(),t=S.live.target;return[e/t,e<=t?`${fmtClock(e*6e4)} de ${fmtMin(t)}`:`${fmtClock(e*6e4)} · +${fmtMin(e-t)} extra`]}
if(k==='cool'&&S.cool){const r=S.cool.end-now;return[r/(S.cool.end-S.cool.start),fmtClock(r)+' para volver']}
if(k==='mark'){const h=hexById(el.dataset.h),m=h?.pairs[+el.dataset.p]?.marks[+el.dataset.m];if(m){const st=new Date(m.d+'T00:00').getTime(),en=st+2*864e5;return now>=en?[1,'Lista: mídela en frío']:[(now-st)/(en-st),'Fijable en '+fmtDur(en-now)]}}
return[0,'']}
function updLive(){document.querySelectorAll('[data-lv]').forEach(el=>{const[p,t]=lvVal(el);el.firstElementChild.style.width=Math.max(0,Math.min(1,p))*100+'%';const tt=el.parentElement.querySelector('.lvt');if(tt)tt.textContent=t});header()}
function tick(){if(!S)return;const now=Date.now();let re=false;
if(S.jd.on&&jdEl()>=S.jd.room){endJD(true);re=true}
if(S.live&&liveEl()>=S.live.room){endLive(true);re=true}
if(S.boost&&S.boost.until<=now){const h=hexById(S.boost.hex);S.boost=null;if(h)say(h,'Sistema','La ventana Boost se cerró.');re=true}
if(S.cool&&S.cool.end<=now){S.cool=null;toast('Enfriamiento terminado. El poder vuelve.');re=true}
if(re)render();else updLive()}
function header(){const b=batt(),el=$('#bm'),{score}=balance();$('#bp').textContent=`${Math.round(b.pct*100)}%`;el.style.width=b.pct*100+'%';el.className=b.pct<.2?'low':'';
const bp=$('#bbp');bp.textContent=S.bbOn?'Balance Breaker':`BB ${score}%`;bp.classList.toggle('on',S.bbOn);
const av=$('#avb');if(hasProfile()){if(av.dataset.i!==initial()){av.dataset.i=initial();av.innerHTML=`<span class="avatar">${esc(initial())}</span>`}av.setAttribute('aria-label','Perfil de '+S.profile.name)}else if(av.dataset.i){delete av.dataset.i;av.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'}
$('#smp').textContent=S.sample?'Datos de ejemplo. Para empezar el tuyo: Perfil, luego Empezar de cero.':'';
document.querySelectorAll('[data-act="view"]').forEach(b=>{if(b.id!=='bbp')b.classList.toggle('on',b.dataset.v===V)})}
function tabs(){const hs=[...S.hexes].sort((a,b)=>(a.status==='min')-(b.status==='min')||PRIO[a.prio].o-PRIO[b.prio].o);
$('#tabs').innerHTML=hs.map(h=>`<button class="tab${h.id===S.sel?' on':''}" data-act="sel" data-id="${esc(h.id)}">${esc(h.goal)}${h.status==='min'?' · min':''}${h.prompt||(S.live&&S.live.hex===h.id)?'<span class="dot"></span>':''}</button>`).join('')+'<button class="tab" data-act="win" data-w="new" aria-label="Nuevo hexágono">+ Nuevo</button>'}
function drawHex(){if(V!=='hexagonos')return;const fig=$('#fig'),svg=$('#hx'),lab=$('#hxl'),h=S&&hexById(S.sel),W0=fig.clientWidth,H=fig.clientHeight;if(!W0)return;
fig.classList.toggle('armor',!!S.bbOn);$('#smk').textContent=S.bbOn?'Balance Breaker activo':'';
if(!h){svg.innerHTML='';lab.innerHTML='<div class="empty">Tu primer hexágono aparecerá aquí.</div>';lastDrawn={id:null,vals:null,jw:0};return}
const lw=W0<480?84:122,R=Math.max(60,Math.min(H/2-62,W0/2-lw-14,172)),cx=W0/2,cy=H/2-8;
const ang=i=>(-90+60*i)*Math.PI/180,pt=(i,r)=>[cx+r*Math.cos(ang(i)),cy+r*Math.sin(ang(i))],rr=l=>R*(.32+.68*l/5);
const pts=f=>[0,1,2,3,4,5].map(i=>pt(i,f(i)).map(v=>v.toFixed(1)).join(',')).join(' ');
const vals=[];h.pairs.forEach(p=>{vals.push(lvl(h,p));vals.push(vlvl(h,p))});
const switched=lastDrawn.id!==h.id,from=switched?vals.map(()=>-1.6):(lastDrawn.vals||vals),jw=h.pairs.reduce((a,p)=>a+p.marks.filter(m=>m.fixed).length,0),newJ=!switched&&jw>lastDrawn.jw;
let g='';if(S.bbOn)g+=`<polygon points="${pts(()=>R+12)}" fill="none" stroke="#35dca0" stroke-opacity=".6" stroke-width="2" stroke-dasharray="10 8" class="armorline"/>`;
for(let k=1;k<=5;k++)g+=`<polygon points="${pts(()=>rr(k))}" class="ring${k===5?' out':''}" style="--d:${k*60}ms"/>`;
for(let i=0;i<6;i++){const[x,y]=pt(i,R);g+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="spoke"/>`}
g+=`<polygon id="rd" points="${pts(i=>rr(from[i]))}" class="radar"/>`;
from.forEach((l,i)=>{const[x,y]=pt(i,rr(l));g+=`<circle id="rp${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" class="${i%2?'dp':'ds'}"/>`});
h.pairs.forEach((p,j)=>{if(p.marks.some(m=>m.fixed)){const[x,y]=pt(j*2,R);g+=`<polygon points="${x},${y-10} ${x+7},${y} ${x},${y+10} ${x-7},${y}" class="jewel${newJ||switched?' pop':''}" style="--d:${switched?400+j*90:0}ms"/>`}});
const cr=R*.3,act=boostOn(h.id)||(S.live&&S.live.hex===h.id);g+=`<circle cx="${cx}" cy="${cy}" r="${cr.toFixed(1)}" class="core${S.live&&S.live.hex===h.id?' beat':''}"/>`;
if(act)g+=`<circle cx="${cx}" cy="${cy}" r="${(cr+7).toFixed(1)}" fill="none" stroke="#35dca0" stroke-width="2" stroke-dasharray="4 5" class="spin"/>`;
svg.setAttribute('class',switched?'enter':'');svg.innerHTML=g;
lab.innerHTML=vals.map((l,i)=>{const p=h.pairs[i>>1],s=i%2===0,[x,y]=pt(i,R),c=Math.cos(ang(i));let st;
if(Math.abs(c)<.1)st=`left:${x}px;top:${y+(y<cy?-14:14)}px;width:${lw}px;text-align:center;transform:translate(-50%,${y<cy?'-100%':'0'})`;
else st=c>0?`left:${x+14}px;top:${y}px;width:${lw}px;transform:translateY(-50%)`:`left:${x-14}px;top:${y}px;width:${lw}px;text-align:right;transform:translate(-100%,-50%)`;
return`<div class="lb${switched?' in':''}" style="${st};--d:${150+i*60}ms"><b>${esc(s?p.s:p.p)}</b><span>${s?'Habilidad':'Potencial'} · </span><span class="v">nv ${l}</span></div>`}).join('')+`<button class="corel${switched?' in':''}" data-act="win" data-w="details" style="left:${cx}px;top:${cy}px;width:${cr*2}px;height:${cr*2}px" aria-label="Detalles del hexágono">${esc(h.core)}</button>`;
lastDrawn={id:h.id,vals:vals.slice(),jw};
const setRadar=cur=>{const rd=$('#rd');if(!rd)return;rd.setAttribute('points',pts(i=>rr(cur[i])));cur.forEach((l,i)=>{const c=$('#rp'+i),[x,y]=pt(i,rr(l));if(c){c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1))}})};
cancelAnimationFrame(radarAnim);if(RM()||from.every((v,i)=>v===vals[i])){setRadar(vals);return}
const t0=performance.now(),dur=switched?800:600,step=now=>{const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);setRadar(vals.map((v,i)=>from[i]+(v-from[i])*e));if(k<1)radarAnim=requestAnimationFrame(step)};radarAnim=requestAnimationFrame(step)}
function side(){const h=hexById(S.sel);if(!h){$('#side').innerHTML=`<div class="ttl"><h1>Despierta tu primer hexágono</h1>${tipBtn('nuevo')}</div><p class="small">Cada meta despierta un hexágono con una de tus cualidades innatas en el centro.</p><div><button class="pri" data-act="win" data-w="new">Nuevo hexágono</button></div>`;return}
const idle=ddiff(h.last,today()),g=grace(h),pr=h.prompt,last=h.msgs[0];
const chips=[`<span class="chip p-${h.prio}">${PRIO[h.prio].n}</span>`];if(divided(h))chips.push('<span class="chip r">XP ½</span>');if(S.bbOn)chips.push('<span class="chip g">Balance Breaker</span>');
if(h.status==='min')chips.push('<span class="chip y">Minimizado</span>');else if(idle>=g)chips.push('<span class="chip y">Decayendo</span>');else if(idle>=g-1)chips.push('<span class="chip y">Decae mañana</span>');
let strip='';
if(S.jd.on)strip+=`<div class="strip k-jd"><div class="hd">Juggernaut Drive${tipBtn('jd')}</div>${lv('jd','',esc(hexById(S.jd.hex)?.goal||''))}<div class="acts"><button data-act="jdend">Terminar</button></div></div>`;
if(S.live){const lh=hexById(S.live.hex);strip+=`<div class="strip k-live"><div class="hd">⏱ Trabajo en vivo${tipBtn('vivo')}</div>${lv('live','',esc(lh?.pairs[S.live.pi]?.s||'')+(lh&&lh.id!==h.id?' · '+esc(lh.goal):''))}<div class="acts"><button class="pri" data-act="lend">Acabé</button>${tipBtn('acabe')}</div></div>`}
if(S.cool)strip+=`<div class="strip k-cool"><div class="hd">Enfriamiento${tipBtn('cool')}</div>${lv('cool','','Práctica bloqueada','s')}</div>`;
if(boostOn(h.id))strip+=`<div class="strip k-boost"><div class="hd">Ventana Boost · ×2 en vivo${tipBtn('boost')}</div>${lv('boost','',S.live&&S.live.hex===h.id?'Tu trabajo en vivo cuenta doble':'Empieza un trabajo en vivo para aprovecharla','g')}<div class="acts">${S.live?'':'<button class="go" data-act="win" data-w="train">Trabajar en vivo</button>'}<button data-act="bend">Acabé</button>${tipBtn('acabe')}</div></div>`;
const sayb=pr?`<b class="w-Ddraig">Ddraig te pregunta</b><p>${pr.type==='m'?'Dominaste una habilidad. ¿Puedes dar más que esto?':'¿Sigue valiendo la pena esta meta?'}</p>`:last?`<b class="w-${esc(last.who)}">${esc(last.who)}</b><p>${esc(last.t)}</p>`:'<b class="w-Ddraig">Ddraig</b><p>Aún no hay mensajes en este hexágono.</p>';
const ready=h.pairs.reduce((a,p)=>a+p.marks.filter(m=>!m.fixed&&ddiff(m.d,today())>=2).length,0),fixed=h.pairs.reduce((a,p)=>a+p.marks.filter(m=>m.fixed).length,0);
const rt=h.kind==='fisico'?dayTasks(h,new Date()):[];
const T=[['train','Entrenar',S.live&&S.live.hex===h.id?'Trabajo en vivo':boostOn(h.id)?'Ventana Boost activa':rt.length?`Rutina hoy · ${routineDone(h)?'completa':doneOf(h,today()).length+'/'+rt.length}`:'En vivo o sin cronómetro',''],['marks','Marcas',`${fixed} fijada${fixed===1?'':'s'}${ready?` · ${ready} lista${ready>1?'s':''}`:''}`,ready?'g':''],['limits','Límites',divided(h)?'Tu XP vale la mitad':'Reconocidos, con plan',divided(h)?'r':''],['ddraig','Ddraig',pr?'Te hace una pregunta':'Mensajes de este hexágono',pr?'y':'']];
const sw=lastSideId!==S.sel;lastSideId=S.sel;
$('#side').innerHTML=`<div><div class="ttl"><h1>${esc(h.goal)}</h1>${tipBtn('hex')}</div><div class="chips" style="margin-top:8px">${chips.join('')}</div></div>${strip}<button class="say" data-act="win" data-w="ddraig">${sayb}</button><div class="tiles">${T.map(([w,n,s,d])=>`<button class="tile t-${w}" data-act="win" data-w="${w}"><span class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[w]}</svg></span><b>${n}</b><span>${s}</span>${d?`<i class="dot ${d==='y'?'':d}"></i>`:''}</button>`).join('')}</div>`;
if(sw&&!RM()){const el=$('#side');el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap')}}
const hexOpts=sel=>`<option value="">General (solo orden)</option>`+actives().map(h=>`<option value="${esc(h.id)}" ${h.id===sel?'selected':''}>${esc(h.goal)}</option>`).join('');
function viewHoy(){const d=new Date(),k=today(),dn=S.tdone[k]||[],o=orderStatus(),b=batt(),P=S.profile;
const rows=S.tasks.map(t=>{const ok=dn.includes(t.id),h=t.hex&&hexById(t.hex);return`<div class="trow"><button class="task${ok?' done':''}${justDone==='o:'+t.id?' pop':''}" data-act="otask" data-id="${esc(t.id)}" role="checkbox" aria-checked="${ok}"><span class="box">${ok?'✓':''}</span><span><span class="tn">${esc(t.t)}</span><span class="tx">${h?esc(h.goal)+' · +5 XP':'General · orden'}</span></span></button><button class="rm" data-act="odel" data-id="${esc(t.id)}" aria-label="Quitar tarea">×</button></div>`}).join('');
const rrows=routineHexes().map(h=>{const t=dayTasks(h,d),dd=doneOf(h,k).length,ok=routineDone(h);return`<button class="task${ok?' done':''}" data-act="rtopen" data-id="${esc(h.id)}"><span class="box">${ok?'✓':''}</span><span><span class="tn">Rutina: ${esc(h.goal)}</span><span class="tx">${ok?'Completa':`${dd}/${t.length} ejercicios`} · ${fmtMin(dayDur(h,d))}</span></span></button>`}).join('');
const logs=S.log.filter(e=>e.d===k).sort((a,b)=>b.ts-a.ts);
const sug=['Tender la cama','Leer 10 minutos','Planificar mañana','Tomar 2 litros de agua','Ordenar el escritorio'].filter(x=>!S.tasks.some(t=>norm(t.t)===norm(x)));
$('#v-hoy').innerHTML=`<div class="vh"><div><h1>${S.profile.name?'Hola, '+esc(S.profile.name):'Hoy'}</h1><p class="small" style="margin:6px 0 0">Hoy, ${WD[d.getDay()]} ${d.getDate()} de ${MO[d.getMonth()]}</p></div><div class="chips"><span class="chip ${o.all?'g':''}">Orden ${o.ok}/${o.tot}</span><span class="chip">Batería ${fmtMin(b.d)} de ${fmtMin(P.day)}</span></div></div>
<div class="two"><div class="card"><div class="hd">Orden del día${tipBtn('orden')}</div><div class="lbar g" style="margin-bottom:6px"><i style="width:${o.tot?o.ok/o.tot*100:0}%"></i></div>
<div class="tlist">${rrows}${rows}</div>${!S.tasks.length&&!rrows?'<p class="small">Aún no tienes tareas diarias. Añade las que te ordenan el día.</p>':''}
<div class="row" style="margin-top:12px"><div style="flex:2 1 180px"><label for="ot-t">Nueva tarea diaria</label><input id="ot-t" placeholder="Ej.: leer 10 minutos"></div><div><label for="ot-h">Vinculada a</label><select id="ot-h">${hexOpts('')}</select></div><button class="pri" data-act="oadd">Añadir</button></div>
${sug.length?`<div class="sugg">${sug.slice(0,4).map(x=>`<button data-act="osug" data-t="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div>`:''}</div>
<div class="card"><div class="hd">Registro de hoy${tipBtn('registro')}</div>${logs.length?logs.map(e=>{const h=hexById(e.hex);return`<div class="logr"><div><span class="tag ${e.mode}">${MODES[e.mode]||e.mode}</span> <b style="font-weight:600">${esc(h?h.goal:'General')}</b><div class="small">${hhmm(e.ts)}${e.min?' · '+fmtMin(e.min):''}${e.task?' · '+esc(e.task):''}${e.boost?` · ${e.boost} min a ×2`:''}</div></div><div class="num">${e.xp?'+'+fv(e.xp)+' XP':'—'}</div></div>`}).join(''):'<p class="small">Nada registrado hoy todavía.</p>'}
<div class="rule m" style="margin-top:12px"><span><b>En vivo</b> 1 XP/min con cronómetro y ×2 en Boost. <b>Sin cronómetro</b> 0,5 XP/min, sin Boost.</span></div></div></div>`}
function viewBal(){const{C,score}=balance(),R=120,L=2*Math.PI*R,off=L*(1-Math.min(score,100)/100),gl=L*(1-BB_GOAL/100);
const days=[6,5,4,3,2,1,0].map(n=>dayAt(-n));
$('#v-balance').innerHTML=`<div class="vh"><div><h1>Balance Breaker</h1><p class="small" style="margin:6px 0 0">El control ordenado de todo, medido en tus últimos 7 días.</p></div>${tipBtn('bb')}</div>
<div class="two"><div class="card" style="text-align:center"><div class="gauge"><svg viewBox="0 0 280 280" role="img" aria-label="Balance ${score} de 100"><circle cx="140" cy="140" r="${R}" fill="none" stroke="color-mix(in srgb,currentColor 10%,transparent)" stroke-width="18"/><circle cx="140" cy="140" r="${R}" fill="none" stroke="${S.bbOn?'var(--emer)':'var(--crim)'}" stroke-width="18" stroke-linecap="round" id="gp" stroke-dasharray="${L.toFixed(1)}" stroke-dashoffset="${(L*(1-Math.min(lastScore,100)/100)).toFixed(1)}"/><circle cx="140" cy="140" r="${R}" fill="none" stroke="var(--gold)" stroke-width="22" stroke-dasharray="3 ${(L-3).toFixed(1)}" stroke-dashoffset="${(-(L-gl)).toFixed(1)}"/></svg><div class="gc"><b>${lastScore}</b><span>de 100</span></div></div>
<p style="margin:10px 0 0;font-weight:600;color:${S.bbOn?'var(--emer)':'var(--ink)'}">${S.bbOn?'Balance Breaker activo':`Faltan ${Math.max(0,BB_GOAL-score)} puntos para activarlo`}</p><p class="small" style="margin:4px 0 0">${S.bbOn?'Trabajo en vivo en ventana Boost ×1,5 extra y armadura en tus hexágonos.':'La marca dorada en el anillo es la meta: 85.'}</p>
<div class="week7">${days.map(d=>{const k=dkey(d);return`<div class="d7${S.dayok[k]?' ok':''}${k===today()?' now':''}">${WD[d.getDay()].slice(0,2)}<b>${d.getDate()}</b></div>`}).join('')}</div><p class="small" style="margin:6px 0 0">Verde: día con todo el Orden del día completo.</p></div>
<div class="card"><div class="hd">Qué lo forma</div>${C.map(c=>`<div class="crit"><b style="font-weight:600">${c.k}</b><span class="num">${Math.round(c.w*c.f)} / ${c.w}</span><div class="lbar ${c.f>=.85?'g':c.f>=.5?'y':''}"><i style="width:${c.f*100}%"></i></div><span class="small" style="grid-column:1/-1">${c.d}</span></div>`).join('')}</div></div>`;
const gp=$('#gp');if(gp)requestAnimationFrame(()=>requestAnimationFrame(()=>{gp.style.strokeDashoffset=off.toFixed(1)}));countUp($('.gc b'),lastScore,score);lastScore=score}
