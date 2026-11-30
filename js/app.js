/* Sistema BOOST · Arranque y eventos: clics, ayuda emergente, navegación, render y animaciones globales. */
function hideTip(){$('#tip').hidden=true;tipFor=null}
function showTip(b){if(tipFor===b){hideTip();return}const t=$('#tip');t.textContent=TIPS[b.dataset.tip]||'';t.hidden=false;tipFor=b;const r=b.getBoundingClientRect(),w=t.offsetWidth,hh=t.offsetHeight;
let x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+8;if(y+hh>innerHeight-8)y=Math.max(8,r.top-hh-8);t.style.left=x+'px';t.style.top=y+'px'}
function setView(v){if(!['hexagonos','hoy','balance'].includes(v))v='hexagonos';V=v;try{if(location.hash!=='#'+v)history.replaceState(null,'','#'+v)}catch(e){}}
function addTask(t,hex){t=String(t||'').trim();if(!t)return false;S.tasks.push({id:'t'+Date.now()+Math.floor(Math.random()*99),t,hex:hex||null});delete S.dayok[today()];return true}
document.addEventListener('click',e=>{const tb=e.target.closest('[data-tip]');if(tb){e.preventDefault();showTip(tb);return}hideTip();
if(e.target.id==='win'){if(hasProfile()&&!FORMS.includes(W))closeWin();return}
const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act,h=hexById(S.sel),val=id=>($('#'+id)?.value||'').trim();
switch(a){
case'view':setView(b.dataset.v);scrollTo(0,0);break;
case'sel':S.sel=b.dataset.id;S.pi=0;break;
case'win':{const w=b.dataset.w;if(w==='new'&&!hasProfile()){openWin('profile');return}openWin(w);return}
case'close':closeWin();return;
case'tmode':TM=b.dataset.m;renderWin(true);return;
case'warm':{const m=busy(h);if(m||S.jd.on){toast(m||'El Juggernaut Drive está activo.');return}const n=Date.now();S.boost={hex:h.id,start:n,until:n+20*6e4};burst('BOOST!','g');say(h,'Ddraig','¡Boost! Calentamiento hecho. 20 minutos: tu trabajo en vivo de este hexágono vale ×2.');break}
case'bend':{const bh=hexById(S.boost?.hex);if(!bh)return;S.boost=null;say(bh,'Ddraig',praise());toast('Ventana Boost cerrada');break}
case'lstart':{const t=parseFloat(val('lv-t'));if(!(t>0)){toast('Escribe los minutos previstos.');return}S.pi=+val('ac-pair')||0;const r=startLive(h,S.pi,Math.min(240,t));if(r){toast(r);return}break}
case'lend':endLive(false);break;
case'sess':{const m=parseFloat(val('ac-min'));if(!(m>0)){toast('Escribe los minutos.');return}S.pi=+val('ac-pair')||0;manual(h,S.pi,Math.min(240,m));break}
case'test':{const pi=+b.dataset.pi,v=parseFloat(val('mk-v'+pi).replace(',','.'));if(isNaN(v)){toast('Escribe el valor que mediste.');return}test(h,pi,v);break}
case'mkedit':{const p=h.pairs[+b.dataset.p],m=p.marks[+b.dataset.m],r=prompt(`Corregir marca de «${p.s}» (${p.u}):`,String(m.v));if(r===null)return;const v=parseFloat(r.replace(',','.'));if(isNaN(v)){toast('Valor no válido.');return}editMark(h,+b.dataset.p,+b.dataset.m,v);break}
case'mkdel':{const p=h.pairs[+b.dataset.p],m=p.marks[+b.dataset.m];if(!confirm(`¿Borrar la marca ${fv(m.v)} ${p.u}? Se revierte su XP.`))return;delMark(h,+b.dataset.p,+b.dataset.m);break}
case'trans':if(!val('tr-t')){toast('Cuenta qué enseñaste y a quién.');return}transfer(h,+val('tr-p')||0);break;
case'jdgo':{if(!$('#jd-ok').checked){$('#jd-err').textContent='Necesitas aceptar el costo para entrar.';return}const r=startJD(h,+val('jd-p')||0);if(r){$('#jd-err').textContent=r;return}closeWin();burst('JUGGERNAUT DRIVE','r');break}
case'jdend':endJD(false);break;
case'task':toggleTask(h,+b.dataset.i);syncDay();break;
case'otask':toggleOrder(b.dataset.id);syncDay();break;
case'odel':{const i=S.tasks.findIndex(t=>t.id===b.dataset.id);if(i>=0)S.tasks.splice(i,1);syncDay();break}
case'oadd':if(!addTask(val('ot-t'),val('ot-h'))){toast('Escribe la tarea.');return}toast('Tarea añadida a tu Orden del día');break;
case'osug':addTask(b.dataset.t,null);break;
case'rtopen':S.sel=b.dataset.id;openWin('routine');render();return;
case'rsave':{const p=parseRoutine(val('rt-text'));if(!Object.keys(p.days).length){$('#rt-err').textContent='No reconocí ningún día. Empieza cada línea con el día, por ejemplo "Lunes: Sentadilla 4x10".';return}h.routine={text:val('rt-text'),days:p.days,dur:p.dur,pi:+val('rt-pi')||0};h.kind='fisico';const n=Object.keys(p.days).length;say(h,'Ddraig',`Rutina acoplada: ${n} día${n>1?'s':''} de entrenamiento y ${7-n} de descanso. Cada día aparecerá en tu Orden del día.${p.bad.length?` No entendí ${p.bad.length} línea${p.bad.length>1?'s':''}: revisa el formato.`:''}`);syncDay();toast('Rutina acoplada');break}
case'fis':h.kind=b.checked?'fisico':'';break;
case'm-yes':{const p=h.pairs[h.prompt.pi];p.diff++;p.asked=false;h.prompt=null;say(h,'Ddraig',`Así me gusta. «${p.s}» sube a dificultad ${p.diff}: el siguiente nivel pide más.`);break}
case'm-other':h.prompt.form=true;break;
case'np-save':{const s=val('np-s'),p=val('np-p'),m=val('np-m'),bs=parseFloat(val('np-b').replace(',','.'));if(!s||!p||!m||isNaN(bs)){$('#np-err').textContent='Completa habilidad, potencial, métrica y valor inicial.';return}h.pairs[h.prompt.pi]=newPair(s,p,m,val('np-u'),+val('np-d')||1,bs);h.prompt=null;say(h,'Ddraig',`Nueva habilidad: «${s}». Empieza otra cacería.`);break}
case's-yes':h.prompt=null;say(h,'Ddraig','Bien. Entonces demuéstralo hoy: un calentamiento y un trabajo en vivo bastan para retomar.');break;
case's-no':h.status='min';h.prompt=null;say(h,'Ddraig','Está bien. Este hexágono se minimiza y perderá avance poco a poco. Cuando vuelvas, lo que retuviste seguirá aquí.');break;
case'hit':{const x=h[b.dataset.k][+b.dataset.i],ok=!!String(x.plan||'').trim();scaleHex(h,ok?.95:.85);say(h,'Albion',ok?`«${x.t}» apareció, pero tenías plan. Solo pierdes 5%.`:`«${x.t}» apareció sin plan. Los humanos no ven sus límites: pierdes 15%.`);toast(ok?'−5% en este hexágono':'−15% en este hexágono');break}
case'rm':h[b.dataset.k].splice(+b.dataset.i,1);break;
case'addthr':{const t=val('th-t');if(!t){toast('Escribe la debilidad o amenaza.');return}const was=divided(h);h[val('th-k')].push({t,plan:val('th-p')});say(h,'Ddraig','Reconocerlo es el primer paso para vencerlo.');if(was&&!divided(h))say(h,'Albion','Ves tus límites. Tu XP vuelve a contar completo.');break}
case'minimize':h.status='min';say(h,'Ddraig','Minimizado. Perderá avance poco a poco hasta que vuelvas.');break;
case'react':if(actives().length>=3)toast('Ya tienes 3 activos: el que mucho abarca poco aprieta.');h.status='on';h.last=today();h.checked=today();say(h,'Ddraig','Este hexágono vuelve a la batalla.');break;
case'pf-save':{const nm=val('pf-name'),nk=val('pf-nick'),q=[0,1,2].map(i=>val('pf-q'+i)),d=parseFloat(val('pf-day')),w=parseFloat(val('pf-week'));if(!nm){$('#pf-err').textContent='Escribe tu nombre.';return}if(q.some(x=>!x)){$('#pf-err').textContent='Escribe tus 3 cualidades innatas.';return}if(!(d>0)||!(w>0)||d>w){$('#pf-err').textContent='Las horas deben ser mayores que 0, y las de 7 días no pueden ser menos que las de un día.';return}const first=!hasProfile();S.profile=Object.assign(S.profile,{name:nm,nick:nk,q,day:Math.round(d*60),week:Math.round(w*60)});if(!S.profile.since)S.profile.since=today();closeWin();if(first)toast(`Bienvenido, ${nm}. Tu Sacred Gear despertó.`);break}
case'reset':if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Confirmar: borrar todo';return}S=blank();V='hexagonos';render();openWin('profile');return;
case'nh-sug':fillSug(true);return;
case'sync-connect':syncConnect(val('sy-tok'));return;case'sync-now':syncPull(true);return;case'sync-off':syncOff();renderWin(true);return;case'export':exportData();return;case'import':$('#sy-file')?.click();return;case'nh-save':saveNew();return;}
render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(tipFor)hideTip();else if(W&&hasProfile())closeWin()}if(e.key==='Enter'&&e.target.id==='ot-t'){e.preventDefault();$('[data-act="oadd"]')?.click()}});
document.addEventListener('input',e=>{if(/^nh-([spmubd]\d|fis)$/.test(e.target.id||''))e.target.dataset.user=1});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.wait!==undefined){const h=hexById(S.sel);if(h){setNeed(h,+t.dataset.p,+t.value);save();render()}return}if(t.id==='sy-file'&&t.files[0])importData(t.files[0]);if(t.id==='nh-goal')fillSug(false);if(t.id==='nh-core'){t.dataset.t=1;fillSug(false)}if(/^nh-(d\d|fis)$/.test(t.id||''))t.dataset.user=1;if(t.id==='ac-pair')S.pi=+t.value;if(t.id==='rt-pi'){const h=hexById(S.sel);if(h&&h.routine){h.routine.pi=+t.value;save()}}});
addEventListener('scroll',hideTip,true);
addEventListener('hashchange',()=>{setView(location.hash.slice(1));render()});
function render(){decay();checkPrompts();syncDay();bbCheck();['hexagonos','hoy','balance'].forEach(v=>$('#v-'+v).hidden=v!==V);
if(V!==lastV){if(lastV!==null&&!RM()){const s=$('#v-'+V);s.classList.remove('enter');void s.offsetWidth;s.classList.add('enter');clearTimeout(enterT);enterT=setTimeout(()=>s.classList.remove('enter'),900)}lastDrawn.id=null;lastScore=0;lastSideId=null;lastV=V}
header();
if(V==='hexagonos'){tabs();drawHex();side()}else if(V==='hoy')viewHoy();else viewBal();renderWin(false);save();updLive();justDone=null}
const boot=d=>{S=d&&d.v===4?d:load();S.profile=Object.assign({name:'',nick:'',since:today()},S.profile);if(S.boost&&S.boost.until<=Date.now())S.boost=null;if(S.cool&&S.cool.end<=Date.now())S.cool=null;if(!S.sel||!hexById(S.sel))S.sel=(actives()[0]||S.hexes[0]||{}).id||null;setView(location.hash.slice(1));render();const ro=new ResizeObserver(()=>drawHex());ro.observe($('#fig'));setInterval(tick,1000);if(!hasProfile())openWin('profile');syncPull();addEventListener('focus',()=>syncPull());document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncPull()})};
if(typeof window.claude?.hot?.snapshot==='function')window.claude.hot.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
