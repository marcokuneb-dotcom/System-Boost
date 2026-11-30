/* Sistema BOOST · Sincronización PC ↔ celular vía Gist privado de GitHub + Exportar/Importar.
   El token vive solo en localStorage 'boost-sync' de cada dispositivo; nunca entra en S ni en el Gist. */
const SYNC_KEY='boost-sync',GIST_FILE='boost-data.json';
let syncBusy=false,syncTimer=null;
function syncCfg(){try{return JSON.parse(localStorage.getItem(SYNC_KEY))||{}}catch(e){return{}}}
function setCfg(c){try{localStorage.setItem(SYNC_KEY,JSON.stringify(c))}catch(e){}}
function syncStatus(m){const el=$('#sy-st');if(el)el.textContent=m}
async function gh(path,opt={}){const c=syncCfg();
const r=await fetch('https://api.github.com'+path,{...opt,headers:{Authorization:'Bearer '+c.tok,Accept:'application/vnd.github+json','Content-Type':'application/json'}});
if(r.status===401)throw new Error('token');if(!r.ok)throw new Error('http '+r.status);return r.json()}
function syncErr(e){syncStatus(e.message==='token'?'Token inválido o sin permiso "gist".':navigator.onLine?'No se pudo sincronizar ('+e.message+').':'Sin conexión: se sincroniza al volver.')}
function applyRemote(rem){const {upd,...r}=rem;S=rem;lastJ=JSON.stringify(r);render()}
async function syncConnect(tok){tok=(tok||'').trim();if(!tok){syncStatus('Pega tu token primero.');return}
setCfg({tok});const i=$('#sy-tok');if(i)i.value='';await syncPull(true);renderWin(true)}
async function syncPull(manual){const c=syncCfg();if(!c.tok||syncBusy)return;syncBusy=true;if(manual)syncStatus('Sincronizando…');
try{if(!c.gist){const list=await gh('/gists?per_page=100'),f=list.find(g=>g.files&&g.files[GIST_FILE]);
if(f){c.gist=f.id;setCfg(c)}else{const g=await gh('/gists',{method:'POST',body:JSON.stringify({description:'Sistema BOOST · datos',public:false,files:{[GIST_FILE]:{content:JSON.stringify(S)}}})});
c.gist=g.id;setCfg(c);syncStatus('Conectado. Datos subidos.');return}}
const g=await gh('/gists/'+c.gist),file=g.files&&g.files[GIST_FILE];if(!file){c.gist=null;setCfg(c);throw new Error('gist sin archivo')}
let txt=file.content;if(file.truncated)txt=await (await fetch(file.raw_url)).text();
let rem=null;try{rem=JSON.parse(txt)}catch(e){}
if(rem&&rem.v===4&&(rem.upd||0)>(S.upd||0)){applyRemote(rem);syncStatus('Actualizado desde la nube.');if(manual)toast('Datos actualizados')}
else if(rem&&(rem.upd||0)<(S.upd||0)){syncBusy=false;await pushNow();return}
else syncStatus('Al día · '+new Date().toLocaleTimeString().slice(0,5))}
catch(e){syncErr(e)}finally{syncBusy=false}}
async function pushNow(){const c=syncCfg();if(!c.tok||!c.gist)return;
try{await gh('/gists/'+c.gist,{method:'PATCH',body:JSON.stringify({files:{[GIST_FILE]:{content:JSON.stringify(S)}}})});syncStatus('Guardado en la nube · '+new Date().toLocaleTimeString().slice(0,5))}catch(e){syncErr(e)}}
function syncPush(){if(!syncCfg().tok||syncBusy)return;clearTimeout(syncTimer);syncTimer=setTimeout(pushNow,2000)}
function syncOff(){try{localStorage.removeItem(SYNC_KEY)}catch(e){}clearTimeout(syncTimer);toast('Sincronización desconectada')}
function exportData(){const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');
a.href=URL.createObjectURL(b);a.download='boost-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function importData(file){const fr=new FileReader();fr.onload=()=>{let d=null;try{d=JSON.parse(fr.result)}catch(e){}
if(!d||d.v!==4){toast('Archivo no válido');return}S=d;S.upd=Date.now();render();renderWin(true);toast('Datos importados')};fr.readAsText(file)}
