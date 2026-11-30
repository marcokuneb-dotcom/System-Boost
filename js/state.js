/* Sistema BOOST · Estado: estructura de datos, rutina (parser), datos de ejemplo, guardado en localStorage. */
const newPair=(s,p,m,u,dir,base)=>({s,p,m,u,dir,base,best:null,marks:[],xs:0,xv:0,diff:1,asked:false,tr:null});
const blank=()=>({v:4,profile:{name:'',nick:'',since:today(),q:['','',''],day:120,week:600},hexes:[],log:[],tasks:[],tdone:{},dayok:{},jd:{on:false},jdHist:[],cool:null,boost:null,live:null,sel:null,pi:0,bbOn:false,sample:false});
function parseRoutine(text){const days={},dur={},bad=[];
String(text||'').split(/\n+/).map(l=>l.trim()).filter(Boolean).forEach(l=>{const m=l.match(/^([a-záéíóúñ]+)\s*[:\-–]\s*(.*)$/i);const wd=m?WD.findIndex(w=>norm(w)===norm(m[1])):-1;if(wd<0){bad.push(l);return}
let rest=m[2];const dm=rest.match(/\((\d+)\s*min\)\s*$/i);if(dm){dur[wd]=+dm[1];rest=rest.slice(0,dm.index)}
const items=rest.split(/[,;]+/).map(x=>x.trim()).filter(Boolean).map(x=>{const sr=x.match(/(\d+)\s*[x×]\s*(\d+\s*(?:s|seg|min)?)/i),kg=x.match(/(\d+(?:[.,]\d+)?)\s*kg/i);let n=x;if(sr)n=n.replace(sr[0],'');if(kg)n=n.replace(kg[0],'');n=n.replace(/\s+/g,' ').trim();return{n:cap(n||x),sets:sr?sr[1]+'×'+sr[2].replace(/\s+/g,''):'',kg:kg?kg[1].replace(',','.')+' kg':''}});
if(items.length)days[wd]=items;else bad.push(l)});
return{days,dur,bad}}
function sample(){
const s=blank(),t=today(),now=Date.now();s.sample=true;s.profile={name:'Alex',nick:'joven',since:ago(20),q:['Responsable','Sociable','Curioso'],day:120,week:600};
const mk=(a,b,m,u,base,best,marks,xs,xv)=>Object.assign(newPair(a,b,m,u,1,base),{best,marks,xs,xv});
const hx=o=>Object.assign({status:'on',checked:t,stallAsk:null,prompt:null,kind:'',routine:null,done:{}},o);
const msg=(who,tx)=>({who,t:tx,ts:now});
const w=n=>cap(WD[dayAt(n).getDay()]);
const rtext=`${w(0)}: Flexiones 4x12, Sentadilla 4x10 35kg, Plancha 3x40s (50 min)\n${w(2)}: Dominadas asistidas 4x6, Peso muerto 3x8 40kg, Remo con mochila 3x12 (55 min)\n${w(4)}: Flexiones 4x15, Sentadilla 4x10 37.5kg, Zancadas 3x12 (50 min)\n${w(5)}: Correr suave 1x20min (25 min)`;
const pr=parseRoutine(rtext);
s.hexes=[
hx({id:'h1',goal:'Hacer negocios',prio:'urgente',mot:'Tener ingresos propios y dejar de depender de un solo trabajo',core:'Sociable',last:ago(1),lastVer:ago(1),mult:1.2,
pairs:[mk('Pedir feedback','Publicidad persuasiva','Clientes contactados por semana','clientes',3,7,[{v:5,d:ago(12),fixed:true},{v:7,d:ago(5),fixed:true}],140,150),mk('Practicar con otros','Más contactos','Cotizaciones enviadas','cotiz.',1,3,[{v:3,d:ago(1),fixed:false}],90,70),mk('Explicar a alguien','Cerrar más ventas','Ventas cerradas','ventas',0,null,[],40,10)],
weak:[{t:'Me cuesta insistir después de un no',plan:'Pido una fecha para volver a escribir'}],thr:[{t:'Días de mucho trabajo',plan:'Mando 2 mensajes antes de dormir'}],
msgs:[msg('Ddraig','Tu marca de 3 cotizaciones es candidata. Mira su barra en Marcas: cuando se llene, mídela en frío.')]}),
hx({id:'h2',goal:'Aprender guitarra',prio:'vital',mot:'Tocar mis canciones favoritas de principio a fin',core:'Responsable',last:t,lastVer:ago(2),mult:1.1,
pairs:[mk('Rutina constante','Tocar más limpio','Pasaje limpio a tempo','BPM',70,84,[{v:78,d:ago(9),fixed:true},{v:84,d:ago(3),fixed:false}],210,120),mk('Registro de avances','Más velocidad','Cambios de acorde por minuto','cambios',18,24,[{v:24,d:ago(2),fixed:false}],120,60),mk('Planificar la semana','Repertorio propio','Canciones completas','canciones',0,1,[{v:1,d:ago(6),fixed:false}],60,40)],
weak:[],thr:[{t:'Vecinos que se quejan del ruido',plan:''}],
msgs:[msg('Albion','Los humanos no ven sus límites, así que su talento vale la mitad de lo que sueñan. Aún no reconoces tus debilidades aquí.'),msg('Ddraig','Joven, tu marca de 84 BPM ya puede fijarse. Mídela hoy en frío, sin calentar.')]}),
hx({id:'h3',goal:'Mejorar físico',prio:'basico',kind:'fisico',mot:'Tener energía para todo lo demás',core:'Responsable',last:ago(5),lastVer:ago(8),mult:1,routine:{text:rtext,days:pr.days,dur:pr.dur,pi:0},
pairs:[mk('Rutina constante','Más fuerza','Flexiones seguidas','reps',12,18,[{v:18,d:ago(8),fixed:false}],80,40),mk('Registro de avances','Progresión de carga','Carga en sentadilla','kg',30,35,[{v:35,d:ago(10),fixed:false}],60,40),mk('Planificar la semana','Mejor recuperación','Horas de sueño','h',6,6.5,[],30,10)],
weak:[{t:'Me salto el entrenamiento si duermo mal',plan:'Hago solo 15 minutos de movilidad'}],thr:[{t:'Lluvia o frío',plan:'Entreno en casa con la rutina corta'}],
msgs:[msg('Ddraig','Hoy toca rutina. Está en tu Orden del día: márcala ejercicio por ejercicio.')]})];
s.tasks=[{id:'t1',t:'Tender la cama',hex:null},{id:'t2',t:'Revisar mis metas del día',hex:null},{id:'t3',t:'Escribir a 2 clientes',hex:'h1'},{id:'t4',t:'Escalas 10 minutos',hex:'h2'},{id:'t5',t:'Dormir antes de las 11',hex:'h3'}];
s.tdone={[t]:['t1','t2']};[1,2,4,5].forEach(n=>s.dayok[ago(n)]=true);
const ts=(n,h,m)=>dayAt(-n).setHours(h,m,0,0);
s.log=[[0,'h2',30,'vivo',8,30,37],[1,'h1',45,'vivo',19,10,45],[2,'h2',40,'manual',20,0,20],[3,'h1',60,'vivo',18,40,60],[4,'h2',50,'vivo',9,0,50],[5,'h3',40,'rutina',7,30,20],[6,'h1',55,'manual',21,0,27.5]].map(([n,h,min,mode,H,M,xp])=>({d:ago(n),hex:h,min,mode,xp,ts:ts(n,H,M)}));
s.sel='h1';return s}
function load(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}return d&&d.v===4?d:sample()}
let lastJ=null;
function save(){let ch=false;try{const {upd,...r}=S,j=JSON.stringify(r);if(j!==lastJ){if(lastJ!==null){S.upd=Date.now();ch=true}lastJ=j}localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(ch&&typeof syncPush==='function')syncPush()}
const needM=p=>Math.max(15,p.need||60);
