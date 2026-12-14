/* Bigo$ · Tarefas, Agenda e Notas
   Carregado ANTES do script principal: só define funções. Usa S, api, $, esc, today, openForm, closeForm,
   refreshAll, calItems, alertsList, dueLabel, dayDiff, brl e ymNow do script principal, na hora de rodar. */

const VT={tarefas:'Tarefas',agenda:'Agenda',notas:'Notas e ideias'};
const VK=Object.keys(VT);
const KIND={live:['Live','#d98e55'],video:['Vídeo','#7fa7c9'],casa:['Casa','#a98bd6'],pessoal:['Pessoal','#9aa86f'],outro:['Outro','#7d8590']};
const PER={manha:'Manhã',tarde:'Tarde',noite:'Noite'};
const PERO={manha:0,tarde:1,noite:2};
const WDN=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'];

(function(){const s=document.createElement('style');s.textContent=`
textarea{width:100%;background:var(--s2);border:1px solid var(--line);border-radius:11px;padding:10px 12px;outline:none;font:inherit;color:inherit;resize:vertical;min-height:90px}
textarea:focus{border-color:var(--ember)}
.zrow{display:flex;align-items:center;gap:12px;padding:9px 4px;border-bottom:1px solid var(--line)}
.zrow:hover{background:var(--s2)}
.zck{width:22px;height:22px;border-radius:7px;border:1.5px solid var(--line2);flex:none;display:grid;place-items:center;color:transparent;font-size:13px;line-height:1}
.zck:hover{border-color:var(--ember)}
.zrow.dn .zck{background:var(--pos);border-color:var(--pos);color:#15171a}
.zrow.dn .zt{text-decoration:line-through;color:var(--tx3)}
.zt{flex:1;min-width:0;font-size:14px}.zt small{display:block;color:var(--tx3);font-size:12px;margin-top:1px}
.zbar{display:flex;gap:10px;align-items:center;margin-bottom:12px;flex-wrap:wrap}
.zbar .btn{margin-left:auto}
.zgh{font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:var(--tx3);margin:16px 0 4px;display:flex;gap:8px;align-items:center}
.zgh b{font-weight:600;color:var(--tx2)}
.zgh.od b{color:var(--neg)}
.zper{font-size:10.5px;padding:1px 8px;border-radius:20px;background:var(--s3);color:var(--tx2);margin-left:6px;white-space:nowrap}
.zdot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px;flex:none}
.zev{display:flex;gap:10px;align-items:center;padding:8px 6px;border-bottom:1px solid var(--line);cursor:pointer;border-radius:8px}
.zev:hover{background:var(--s2)}
.zev .hm{font-size:12px;color:var(--tx3);width:44px;flex:none}
.zev.ro{cursor:default}.zev.ro:hover{background:none}
.zgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.znote{background:var(--s2);border:1px solid var(--line);border-radius:14px;padding:12px 14px;cursor:pointer;min-height:96px;display:flex;flex-direction:column;gap:6px;text-align:left}
.znote:hover{border-color:var(--line2)}
.znote b{font-size:14px;font-weight:600}
.znote p{color:var(--tx2);font-size:12.5px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;white-space:pre-wrap}
.znote .tg{display:flex;gap:5px;flex-wrap:wrap;margin-top:auto}
.zhoje .li{align-items:center}
.zsql{background:var(--s2);border:1px dashed var(--line2);border-radius:14px;padding:18px;line-height:1.55}
.zcalw{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:18px;align-items:start}
aside{padding-bottom:82px!important}
#app.sbw{grid-template-columns:208px minmax(0,1fr)}
.sbw aside{align-items:stretch;padding:16px 12px}
.sbw .nav{justify-content:flex-start;padding:0 12px;gap:12px}
.sbw .nav .lb{display:block;white-space:nowrap}
.sbw .nav[data-tip]:hover::after{display:none}
.sbw .brand{justify-content:flex-start;padding:2px 6px 16px}.sbw .brand div:last-child{display:block}
.zpage{grid-row:2/4;display:flex;flex-direction:column;min-height:0;background:var(--s1);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
.zph{display:flex;align-items:baseline;gap:12px;padding:18px 24px 6px;flex:none}
.zph h2{font-size:22px;font-weight:600;letter-spacing:-.01em}
.zpb{padding:8px 24px 24px;overflow:auto;min-height:0;flex:1}
.zpage.tarefas .zpb,.zpage.notas .zpb{width:100%;max-width:1040px}
.zpage .cal .dy{aspect-ratio:auto;min-height:74px;justify-content:flex-start;padding-top:8px}
@media(max-width:760px){.zcalw,.zgrid{grid-template-columns:1fr}}
`;document.head.appendChild(s)})();

/* ---------- dados ---------- */
async function loadVida(){
  const g=p=>api(p).catch(()=>null);
  const[t,e,n]=await Promise.all([
    g('/rest/v1/tasks?select=*&order=created_at&limit=5000'),
    g('/rest/v1/events?select=*&order=ev_date,ev_time&limit=5000'),
    g('/rest/v1/notes?select=*&order=pinned.desc,updated_at.desc&limit=2000')]);
  S.vidaOk=!!(t&&e&&n);S.tasks=t||[];S.events=e||[];S.notes=n||[];
}
function vidaClear(){S.tasks=[];S.events=[];S.notes=[];S.vidaOk=false}
async function zsave(table,id,body){
  if(id)await api('/rest/v1/'+table+'?id=eq.'+id,{m:'PATCH',b:body,h:{Prefer:'return=minimal'}});
  else await api('/rest/v1/'+table,{m:'POST',b:body,h:{Prefer:'return=minimal'}});
  closeForm();await refreshAll();
}
async function zdelete(table,id,msg){
  if(!confirm(msg))return;
  await api('/rest/v1/'+table+'?id=eq.'+id,{m:'DELETE',h:{Prefer:'return=minimal'}});closeForm();await refreshAll();
}

/* ---------- datas ---------- */
const zdate=iso=>new Date(iso+'T12:00:00');
function zadd(iso,n){const d=zdate(iso);d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function zlabel(iso){
  const td=today();
  if(iso===td)return'Hoje';if(iso===zadd(td,1))return'Amanhã';if(iso===zadd(td,-1))return'Ontem';
  return WDN[zdate(iso).getDay()]+' '+iso.slice(8)+'/'+iso.slice(5,7);
}

/* ---------- corpo das telas ---------- */
function vidaBody(k){
  if(!S.vidaOk)return vidaSetup();
  return k==='tarefas'?tarefasBody():k==='agenda'?agendaBody():notasBody();
}
function vidaSetup(){
  return `<div class="zsql"><b>Falta criar as tabelas</b><p class="mut" style="margin:8px 0 14px">Tarefas, Agenda e Notas guardam os dados no mesmo Supabase do Bigo$, só que em tabelas novas. Copie o SQL, cole no SQL Editor do projeto e clique em Run. Depois volte aqui e atualize a página.</p><button class="btn" data-zsql="1">Copiar o SQL</button></div>`;
}

/* tarefas */
function taskRow(t,showDay){
  const td=today(),od=!t.done&&t.due_date&&t.due_date<td;
  const meta=[];
  if(showDay&&t.due_date)meta.push(`<span class="${od?'neg':''}">${zlabel(t.due_date)}</span>`);
  if(t.project)meta.push(esc(t.project));
  meta.push(`<span style="color:${SC[t.scope]?SC[t.scope].c:'inherit'}">${SC[t.scope]?SC[t.scope].n:''}</span>`);
  return `<div class="zrow ${t.done?'dn':''}"><button class="zck" data-ztk="${t.id}" aria-label="Concluir">✓</button><div class="zt">${esc(t.title)}${t.period?`<span class="zper">${PER[t.period]}</span>`:''}<small>${meta.join(' · ')}</small></div><span style="display:flex;gap:2px;white-space:nowrap">${t.done?'':`<button class="x" data-znx="${t.id}" title="Passar para amanhã">→</button>`}<button class="x" data-zed="tarefa:${t.id}" title="Editar">✎</button></span></div>`;
}
const tcmp=(a,b)=>(a.due_date||'9')<(b.due_date||'9')?-1:(a.due_date||'9')>(b.due_date||'9')?1:((PERO[a.period]??9)-(PERO[b.period]??9))||(a.created_at<b.created_at?-1:1);
function tarefasBody(){
  const td=today(),wk=zadd(td,7),f=S.zf||'hoje',T=S.tasks;
  const F={
    hoje:t=>!t.done&&t.due_date&&t.due_date<=td,
    prox:t=>!t.done&&t.due_date&&t.due_date>td&&t.due_date<=wk,
    sem:t=>!t.done&&!t.due_date,
    feitas:t=>t.done};
  const chip=(k,l)=>`<button class="chipb ${f===k?'on':''}" data-zf="${k}">${l} <span class="dim">${T.filter(F[k]).length}</span></button>`;
  let list=T.filter(F[f]).sort(tcmp);
  if(f==='feitas')list=list.sort((a,b)=>(b.done_at||'')<(a.done_at||'')?-1:1).slice(0,60);
  let body='';
  if(!list.length)body=`<div class="emp">${f==='hoje'?'Nada pendente para hoje. 🎉':f==='feitas'?'Nenhuma tarefa concluída ainda.':'Nada por aqui.'}</div>`;
  else if(f==='hoje'||f==='prox'){
    let last='';
    list.forEach(t=>{if(t.due_date!==last){last=t.due_date;const od=t.due_date<td;body+=`<div class="zgh ${od?'od':''}"><b>${od?'Atrasada · ':''}${zlabel(t.due_date)}</b></div>`}body+=taskRow(t,false)});
  }else body=list.map(t=>taskRow(t,true)).join('');
  return `<div class="zbar"><div class="chips" style="margin:0">${chip('hoje','Hoje')}${chip('prox','Próximos 7 dias')}${chip('sem','Sem data')}${chip('feitas','Concluídas')}</div><button class="btn sm" data-zadd="tarefa">+ Nova tarefa</button></div>${body}`;
}
function taskForm(id,pre){
  const t=id?S.tasks.find(x=>x.id===id):null,v=t||pre||{};
  const projects=[...new Set(S.tasks.map(x=>x.project).filter(Boolean))];
  openForm(`<div class="mh"><h4>${t?'Editar tarefa':'Nova tarefa'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Tarefa</label><input id="zt_t" value="${esc(v.title||'')}" placeholder="Ex.: Gravar vídeo do RDR2" autofocus>
  <div class="row2"><div><label>Dia</label><input id="zt_d" type="date" value="${v.due_date||''}"></div><div><label>Período</label><select id="zt_p"><option value="">—</option>${Object.entries(PER).map(([k,l])=>`<option value="${k}" ${v.period===k?'selected':''}>${l}</option>`).join('')}</select></div></div>
  <div class="chips" style="margin:8px 0 0"><button class="chipb" data-zq="0">Hoje</button><button class="chipb" data-zq="1">Amanhã</button><button class="chipb" data-zq="7">Em 1 semana</button><button class="chipb" data-zq="x">Sem data</button></div>
  <div class="row2"><div><label>Área</label><select id="zt_s">${Object.keys(SC).map(k=>`<option value="${k}" ${(v.scope||'marca')===k?'selected':''}>${SC[k].n}</option>`).join('')}</select></div><div><label>Projeto (opcional)</label><input id="zt_j" list="zt_pl" value="${esc(v.project||'')}" placeholder="Ex.: Arquivos do Velho Oeste"><datalist id="zt_pl">${projects.map(p=>`<option value="${esc(p)}">`).join('')}</datalist></div></div>
  <label>Observação (opcional)</label><textarea id="zt_n" style="min-height:64px">${esc(v.notes||'')}</textarea>
  <div class="err" id="zt_e"></div><div class="acts">${t?`<button class="btn danger" id="zt_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="zt_ok">Salvar</button></div></div>`);
  $('#zt_ok').onclick=async()=>{
    const title=$('#zt_t').value.trim();if(!title){$('#zt_e').textContent='Escreva a tarefa.';return}
    try{await zsave('tasks',id,{title,due_date:$('#zt_d').value||null,period:$('#zt_p').value||null,scope:$('#zt_s').value,project:$('#zt_j').value.trim()||null,notes:$('#zt_n').value.trim()||null})}catch(err){$('#zt_e').textContent=err.message}};
  if(t)$('#zt_x').onclick=()=>zdelete('tasks',id,'Apagar a tarefa "'+t.title+'"?').catch(err=>{$('#zt_e').textContent=err.message});
}

/* agenda */
function agendaBody(){
  const ym=S.ym,[Y,M]=ym.split('-').map(Number),first=new Date(Y,M-1,1).getDay(),n=new Date(Y,M,0).getDate(),td=today();
  const sel=S.zday&&S.zday.slice(0,7)===ym?S.zday:(td.slice(0,7)===ym?td:ym+'-01');
  const evBy={},fin={},tk={};
  S.events.forEach(e=>{if(e.ev_date.slice(0,7)===ym)(evBy[e.ev_date]=evBy[e.ev_date]||[]).push(e)});
  S.tasks.forEach(t=>{if(!t.done&&t.due_date&&t.due_date.slice(0,7)===ym)(tk[t.due_date]=tk[t.due_date]||[]).push(t)});
  calItems(ym).forEach(i=>{if(i.type==='saida'&&i.pend)(fin[i.date]=fin[i.date]||[]).push(i)});
  let g=WDN.map(x=>`<div class="wd">${x.toUpperCase()}</div>`).join('')+'<div class="dy z"></div>'.repeat(first);
  for(let d=1;d<=n;d++){
    const k=ym+'-'+String(d).padStart(2,'0');
    const dots=[...new Set((evBy[k]||[]).map(e=>e.kind))].slice(0,3).map(kd=>`<span class="dt" style="background:${KIND[kd][1]};color:${KIND[kd][1]}"></span>`).join('')
      +(fin[k]?`<span class="dt p" style="background:var(--neg);color:var(--neg)"></span>`:'')
      +(tk[k]?`<span class="dt" style="background:var(--tx3);color:var(--tx3)"></span>`:'');
    g+=`<button class="dy ${k===sel?'on':''} ${k===td?'td':''}" data-zday="${k}"><span>${d}</span><span class="dots">${dots}</span></button>`;
  }
  const evs=(evBy[sel]||[]).slice().sort((a,b)=>(a.ev_time||'99')<(b.ev_time||'99')?-1:1);
  const rows=evs.map(e=>`<div class="zev" data-zed="evento:${e.id}"><span class="hm">${esc(e.ev_time||'dia todo')}</span><span class="zdot" style="background:${KIND[e.kind][1]}"></span><span class="zt" style="font-size:13.5px">${esc(e.title)}<small>${KIND[e.kind][0]}${e.notes?' · '+esc(e.notes):''}</small></span></div>`).join('')
    +(tk[sel]||[]).map(t=>`<div class="zev ro"><span class="hm">tarefa</span><span class="zdot" style="background:var(--tx3)"></span><span class="zt" style="font-size:13.5px">${esc(t.title)}${t.period?`<small>${PER[t.period]}</small>`:''}</span></div>`).join('')
    +(fin[sel]||[]).map(i=>`<div class="zev ro"><span class="hm">conta</span><span class="zdot" style="background:var(--neg)"></span><span class="zt" style="font-size:13.5px">${esc(i.label)}<small>${esc(i.acc||'')}</small></span><span class="mono neg">${brl(i.amount)}</span></div>`).join('');
  const up=S.events.filter(e=>e.ev_date>td&&e.ev_date<=zadd(td,14)).slice(0,5);
  return `<div class="zbar"><div class="mon" style="width:max-content"><button data-m="-1">‹</button><span>${ymLabel(ym)}</span><button data-m="1">›</button></div><button class="btn sm" data-zadd="evento:${sel}">+ Compromisso</button></div>
  <div class="zcalw"><div><div class="cal">${g}</div><div class="cleg">${Object.values(KIND).map(k=>`<span><i style="background:${k[1]}"></i>${k[0]}</span>`).join('')}<span><i style="background:var(--neg)"></i>conta a vencer</span><span><i style="background:var(--tx3)"></i>tarefa</span></div></div>
  <div><h5 style="margin:0 0 6px;font-size:13px">${zlabel(sel)} · ${sel.slice(8)}/${sel.slice(5,7)}</h5>${rows||'<div class="emp">Nada neste dia.</div>'}
  ${up.length?`<h5 style="margin:18px 0 6px;font-size:13px">Próximos 14 dias</h5>`+up.map(e=>`<div class="zev" data-zday="${e.ev_date}"><span class="hm">${e.ev_date.slice(8)}/${e.ev_date.slice(5,7)}</span><span class="zdot" style="background:${KIND[e.kind][1]}"></span><span class="zt" style="font-size:13px">${esc(e.title)}</span></div>`).join(''):''}</div></div>`;
}
function eventForm(id,date){
  const e=id?S.events.find(x=>x.id===id):null,v=e||{ev_date:date||today(),kind:'live'};
  openForm(`<div class="mh"><h4>${e?'Editar compromisso':'Novo compromisso'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Compromisso</label><input id="ze_t" value="${esc(v.title||'')}" placeholder="Ex.: Live de RDR2, entregar vídeo" autofocus>
  <div class="row2"><div><label>Dia</label><input id="ze_d" type="date" value="${v.ev_date}"></div><div><label>Hora (opcional)</label><input id="ze_h" type="time" value="${esc(v.ev_time||'')}"></div></div>
  <label>Tipo</label><div class="chips" id="ze_k" style="margin:6px 0 0">${Object.entries(KIND).map(([k,l])=>`<button type="button" class="chipb ${v.kind===k?'on':''}" data-zk="${k}"><span class="zdot" style="background:${l[1]}"></span>${l[0]}</button>`).join('')}</div>
  <label>Observação (opcional)</label><input id="ze_n" value="${esc(v.notes||'')}">
  <div class="err" id="ze_e"></div><div class="acts">${e?`<button class="btn danger" id="ze_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="ze_ok">Salvar</button></div></div>`);
  $('#ze_ok').onclick=async()=>{
    const title=$('#ze_t').value.trim();if(!title){$('#ze_e').textContent='Escreva o compromisso.';return}
    if(!$('#ze_d').value){$('#ze_e').textContent='Escolha o dia.';return}
    const kind=(document.querySelector('#ze_k .on')||{dataset:{zk:'outro'}}).dataset.zk;
    try{await zsave('events',id,{title,ev_date:$('#ze_d').value,ev_time:$('#ze_h').value||null,kind,notes:$('#ze_n').value.trim()||null})}catch(err){$('#ze_e').textContent=err.message}};
  if(e)$('#ze_x').onclick=()=>zdelete('events',id,'Apagar o compromisso "'+e.title+'"?').catch(err=>{$('#ze_e').textContent=err.message});
}

/* notas */
function notesFiltered(){
  const q=(S.zq||'').trim().toLowerCase(),tg=S.ztag||'';
  return S.notes.filter(n=>(!tg||n.tags.includes(tg))&&(!q||(n.title+' '+(n.body||'')+' '+n.tags.join(' ')).toLowerCase().includes(q)));
}
function notesGrid(){
  const l=notesFiltered();
  return l.length?`<div class="zgrid">`+l.map(n=>`<button class="znote" data-zed="nota:${n.id}"><b>${n.pinned?'📌 ':''}${esc(n.title)}</b>${n.body?`<p>${esc(n.body)}</p>`:''}${n.tags.length?`<div class="tg">${n.tags.map(t=>`<span class="tag">#${esc(t)}</span>`).join('')}</div>`:''}</button>`).join('')+`</div>`:`<div class="emp">${S.notes.length?'Nenhuma nota com essa busca.':'Nenhuma nota ainda. Guarde ideias de vídeo, links e referências aqui.'}</div>`;
}
function notasBody(){
  const tags=[...new Set(S.notes.flatMap(n=>n.tags))].sort();
  return `<div class="zbar"><input id="zq" placeholder="Buscar nas notas…" value="${esc(S.zq||'')}" style="flex:1;min-width:160px"><button class="btn sm" data-zadd="nota">+ Nova nota</button></div>
  ${tags.length?`<div class="chips"><button class="chipb ${S.ztag?'':'on'}" data-ztag="">Todas</button>${tags.map(t=>`<button class="chipb ${S.ztag===t?'on':''}" data-ztag="${esc(t)}">#${esc(t)}</button>`).join('')}</div>`:''}
  <div id="zlist">${notesGrid()}</div>`;
}
function noteForm(id){
  const n=id?S.notes.find(x=>x.id===id):null,v=n||{tags:[]};
  openForm(`<div class="mh"><h4>${n?'Editar nota':'Nova nota'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Título</label><input id="zn_t" value="${esc(v.title||'')}" placeholder="Ex.: Ideia de vídeo, link, referência" autofocus>
  <label>Texto</label><textarea id="zn_b" style="min-height:160px">${esc(v.body||'')}</textarea>
  <div class="row2"><div><label>Tags (separe por vírgula)</label><input id="zn_g" value="${esc(v.tags.join(', '))}" placeholder="video, rdr2, link"></div><div><label>Fixar no topo</label><select id="zn_p"><option value="0">Não</option><option value="1" ${v.pinned?'selected':''}>Sim</option></select></div></div>
  <div class="err" id="zn_e"></div><div class="acts">${n?`<button class="btn danger" id="zn_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="zn_ok">Salvar</button></div></div>`);
  $('#zn_ok').onclick=async()=>{
    const title=$('#zn_t').value.trim();if(!title){$('#zn_e').textContent='Dê um título.';return}
    const tags=[...new Set($('#zn_g').value.split(',').map(x=>x.trim().replace(/^#/,'').toLowerCase()).filter(Boolean))];
    try{await zsave('notes',id,{title,body:$('#zn_b').value.trim()||null,tags,pinned:$('#zn_p').value==='1',updated_at:new Date().toISOString()})}catch(err){$('#zn_e').textContent=err.message}};
  if(n)$('#zn_x').onclick=()=>zdelete('notes',id,'Apagar a nota "'+n.title+'"?').catch(err=>{$('#zn_e').textContent=err.message});
}

/* ---------- painel "Hoje" na visão geral ---------- */
function hojePanel(){
  if(!S.vidaOk)return'';
  const td=today(),tk=S.tasks.filter(t=>!t.done&&t.due_date&&t.due_date<=td).sort(tcmp),ev=S.events.filter(e=>e.ev_date===td).sort((a,b)=>(a.ev_time||'')<(b.ev_time||'')?-1:1);
  const bills=(typeof alertsList==='function'?alertsList():[]).filter(i=>dayDiff(i.date)<=0);
  const total=tk.length+ev.length;
  const items=[
    ...ev.map(e=>`<div class="li"><span><span class="zdot" style="background:${KIND[e.kind][1]}"></span>${esc(e.title)}</span><span class="dim">${esc(e.ev_time||'')}</span></div>`),
    ...tk.map(t=>`<div class="li"><span><span class="zdot" style="background:${t.due_date<td?'var(--neg)':'var(--tx3)'}"></span>${esc(t.title)}</span><span class="dim">${t.period?PER[t.period]:t.due_date<td?'atrasada':''}</span></div>`)].slice(0,4);
  const more=total>4?`<div class="li" style="border:0"><span class="dim">+ ${total-4} no total</span></div>`:'';
  return `<div class="panel zhoje" data-zpage="tarefas" tabindex="0" role="button"><div class="ph">${pi('check','#9aa86f')}<b>Hoje</b><span class="pill ${total?'p':'n'}" style="${total?'':'visibility:hidden'}">${total}</span><span class="more">›</span></div><div class="pin"><div class="list">${items.length?items.join('')+more:'<div class="emp" style="margin:6px auto">Dia livre. Nada marcado para hoje.</div>'}${bills.length?`<div class="li" style="border:0" data-open="pagar"><span class="neg">${bills.length} conta${bills.length>1?'s':''} vence${bills.length>1?'m':''} hoje ou atrasada${bills.length>1?'s':''}</span></div>`:''}</div></div></div>`;
}

/* ---------- páginas e menu ---------- */
function vidaShell(){
  if(S.sbw===undefined){try{S.sbw=localStorage.getItem('tj_sb')!=='0'}catch(e){S.sbw=true}}
  if(S.page===undefined)S.page=null;
  $('#app').classList.toggle('sbw',!!S.sbw);
}
function vredraw(){S.page?render():drawView()}
function vidaPage(k){
  const sub={tarefas:'O que precisa ser feito, por dia e período',agenda:'Lives, vídeos e compromissos, com as contas a vencer',notas:'Ideias de vídeo, links e referências'}[k];
  return `<div class="zph"><h2>${VT[k]}</h2><span class="dim">${sub}</span></div><div class="zpb">${vidaBody(k)}</div>`;
}

/* ---------- cliques ---------- */
document.addEventListener('click',async e=>{
  const t0=e.target.closest('[data-zadd],[data-zed],[data-zpage],[data-zsb],.nav[data-open=""],[data-ztk],[data-znx],[data-zf],[data-zday],[data-ztag],[data-zq],[data-zk],[data-zsql]');
  if(!t0)return;const t=t0;const d=t.dataset;
  if(t.matches('.nav[data-open=""]')){if(S.page){S.page=null;render()}return}
  try{
    if(d.zadd){const[k,arg]=d.zadd.split(':');$('#fab').classList.remove('open');k==='tarefa'?taskForm(null):k==='evento'?eventForm(null,arg):noteForm(null)}
    else if(d.zed){const[k,id]=d.zed.split(':');k==='tarefa'?taskForm(id):k==='evento'?eventForm(id):noteForm(id)}
    else if(d.ztk){const x=S.tasks.find(y=>y.id===d.ztk);if(x){await api('/rest/v1/tasks?id=eq.'+x.id,{m:'PATCH',b:{done:!x.done,done_at:x.done?null:new Date().toISOString()},h:{Prefer:'return=minimal'}});await refreshAll()}}
    else if(d.znx){const x=S.tasks.find(y=>y.id===d.znx);if(x){await api('/rest/v1/tasks?id=eq.'+x.id,{m:'PATCH',b:{due_date:zadd((x.due_date&&x.due_date>today())?x.due_date:today(),1)},h:{Prefer:'return=minimal'}});await refreshAll()}}
    else if(d.zf){S.zf=d.zf;vredraw()}
    else if(d.zday){S.zday=d.zday;S.ym=d.zday.slice(0,7);if(S.page==='agenda')render();else{S.page='agenda';closeView();render()}}
    else if(d.zpage){S.page=d.zpage;closeView();render()}
    else if(d.zhome!==undefined){if(S.page){S.page=null;render()}}
    else if(d.zsb){S.sbw=!S.sbw;try{localStorage.setItem('tj_sb',S.sbw?'1':'0')}catch(e){}render()}
    else if(d.ztag!==undefined){S.ztag=d.ztag;vredraw()}
    else if(d.zq){const el=$('#zt_d');if(el)el.value=d.zq==='x'?'':zadd(today(),+d.zq)}
    else if(d.zk){document.querySelectorAll('#ze_k .chipb').forEach(b=>b.classList.toggle('on',b===t))}
    else if(d.zsql!==undefined){const r=await fetch('vida.sql');const sql=await r.text();await navigator.clipboard.writeText(sql);t.textContent='SQL copiado ✓'}
  }catch(err){alert(err.message)}
});
document.addEventListener('input',e=>{
  if(e.target.id==='zq'){S.zq=e.target.value;const el=$('#zlist');if(el)el.innerHTML=notesGrid()}
});
