/* Bigo$ · Tarefas, Agenda e Notas
   Carregado ANTES do script principal: só define funções. Usa S, api, $, esc, today, openForm, closeForm,
   refreshAll, calItems, alertsList, dueLabel, dayDiff, brl e ymNow do script principal, na hora de rodar. */

const VT={tarefas:'Tarefas',agenda:'Agenda',notas:'Notas e ideias',conteudo:'Conteúdo',filmes:'BigoFlix',plano:'Plano 2027'};
const VK=Object.keys(VT);
const KIND={live:['Live','#d98e55'],video:['Vídeo','#7fa7c9'],casa:['Casa','#a98bd6'],pessoal:['Pessoal','#9aa86f'],outro:['Outro','#7d8590']};
const PER={manha:'Manhã',tarde:'Tarde',noite:'Noite'};
const REP={dia:'todo dia',util:'seg a sex',semana:'toda semana',mes:'todo mês'};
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
.zpage.filmes{background:none;border:0;border-radius:0}.zpage.filmes .zpb{padding:0}
.zpage .cal .dy{aspect-ratio:auto;min-height:74px;justify-content:flex-start;padding-top:8px}
.seg{display:inline-flex;background:var(--s2);border:1px solid var(--line);border-radius:11px;padding:3px;gap:2px}
.seg button{padding:6px 14px;border-radius:8px;font-size:13px;color:var(--tx2)}
.seg button.on{background:var(--s3);color:var(--tx);font-weight:600}
.zwk{display:grid;grid-template-columns:repeat(7,minmax(158px,1fr));gap:10px;overflow-x:auto;padding-bottom:6px;align-items:start}
.zcol{background:var(--s2);border:1px solid var(--line);border-radius:14px;padding:10px 8px 12px;min-width:0}
.zcol.td{border-color:var(--ember);box-shadow:0 0 0 1px var(--ember) inset}
.zcol.we{background:color-mix(in srgb,var(--s2) 82%,var(--ember) 18%)}
.zch{display:flex;justify-content:space-between;align-items:center;padding:0 4px 4px}
.zch b{font-size:13.5px}.zch small{color:var(--tx3);font-size:12px;margin-left:3px}
.zn{font-style:normal;font-size:11px;background:var(--s3);color:var(--tx2);border-radius:20px;padding:1px 7px;margin-left:4px}
.zsec{font-size:10px;text-transform:uppercase;letter-spacing:.09em;color:var(--tx3);margin:10px 4px 4px}
.zdrop{min-height:38px;border-radius:10px;display:flex;flex-direction:column;gap:6px;padding:2px;transition:background .12s}
.zdrop:empty::before{content:'Arraste para cá';font-size:11px;color:var(--tx3);opacity:.45;text-align:center;padding:9px 0}
.zdrop.ov{background:color-mix(in srgb,var(--ember) 16%,transparent);outline:1.5px dashed var(--ember)}
.zcd{background:var(--s1);border:1px solid var(--line);border-left:3px solid var(--c,var(--line2));border-radius:10px;padding:7px 9px;cursor:pointer;display:flex;flex-direction:column;gap:2px;position:relative}
.zcd:hover{border-color:var(--line2);border-left-color:var(--c)}
.zcd[draggable=true]{cursor:grab}.zcd.drag{opacity:.4}
.zcd b{font-size:12.5px;font-weight:600;line-height:1.3}
.zcd small{font-size:11px;color:var(--tx3);line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.zcd .tm{font-size:11px;color:var(--c);font-weight:600}
.zcd.tk{flex-direction:row;flex-wrap:wrap;align-items:flex-start;gap:3px 8px}
.zcd.tk .zck{width:17px;height:17px;border-radius:5px;font-size:11px;margin-top:1px}
.zcd.tk b{flex:1;min-width:0}.zcd.tk small{flex-basis:100%;padding-left:25px}
.zcd.tk.dn{opacity:.55}.zcd.tk.dn b{text-decoration:line-through}.zcd.tk.dn .zck{background:var(--pos);border-color:var(--pos);color:#15171a}
@media(max-width:760px){.zcalw,.zgrid{grid-template-columns:1fr}}
`;document.head.appendChild(s)})();

/* ---------- dados ---------- */
async function loadVida(){
  const g=p=>api(p).catch(()=>null);
  const[t,e,n,c,b,mv,cfg,an,tw,sm]=await Promise.all([
    g('/rest/v1/tasks?select=*&order=created_at&limit=5000'),
    g('/rest/v1/events?select=*&order=ev_date,ev_time&limit=5000'),
    g('/rest/v1/notes?select=*&order=pinned.desc,updated_at.desc&limit=2000'),
    g('/rest/v1/content?select=*&order=created_at&limit=2000'),
    g('/rest/v1/scoreboard?select=*&order=week_start.desc&limit=200'),
    g('/rest/v1/movies?select=*&status=neq.catalogo&order=created_at&limit=2000'),
    g('/rest/v1/settings?select=key,value&key=in.(tmdb,payback,musica)'),
    g('/rest/v1/birthdays?select=*&order=month,day,name&limit=2000'),
    g('/rest/v1/twitch_months?select=*&order=month&limit=600'),
    g('/rest/v1/social_months?select=*&order=month&limit=1000')]);
  S.twm=tw||[];S.smm=sm||[];
  const conf=k=>((cfg||[]).find(c=>c.key===k)||{}).value||'';
  S.tmdb=conf('tmdb');
  try{S.musica=JSON.parse(conf('musica')||'null')}catch(e){S.musica=null}
  try{S.payback=JSON.parse(conf('payback')||'null')}catch(e){S.payback=null}
  S.movies=mv||[];
  S.aniv=an||[];
  S.vidaOk=!!(t&&e&&n);S.tasks=t||[];S.events=e||[];S.notes=n||[];S.content=c||[];S.board=b||[];
}
function vidaClear(){S.musica=null;S.tasks=[];S.events=[];S.notes=[];S.content=[];S.board=[];S.twm=[];S.smm=[];S.movies=[];S.aniv=[];S.vidaOk=false}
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
  return k==='filmes'?filmesBody():k==='tarefas'?tarefasBody():k==='agenda'?agendaBody():k==='conteudo'?conteudoBody():k==='plano'?planoBody():notasBody();
}
function vidaSetup(){
  return `<div class="zsql"><b>Falta criar as tabelas</b><p class="mut" style="margin:8px 0 14px">Tarefas, Agenda e Notas guardam os dados no mesmo Supabase do painel, só que em tabelas novas. Copie o SQL, cole no SQL Editor do projeto e clique em Run. Depois volte aqui e atualize a página.</p><button class="btn" data-zsql="1">Copiar o SQL</button></div>`;
}

/* tarefas */
function taskRow(t,showDay){
  const td=today(),od=!t.done&&t.due_date&&t.due_date<td;
  const meta=[];
  if(showDay&&t.due_date)meta.push(`<span class="${od?'neg':''}">${zlabel(t.due_date)}</span>`);
  if(t.repetir)meta.push('↻ '+REP[t.repetir]);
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
  <label>Repetir</label><select id="zt_r">${[['','Não repete'],['dia','Todo dia'],['util','Segunda a sexta'],['semana','Toda semana'],['mes','Todo mês']].map(([k,l])=>`<option value="${k}" ${(v.repetir||'')===k?'selected':''}>${l}</option>`).join('')}</select>
  <label>Observação (opcional)</label><textarea id="zt_n" style="min-height:64px">${esc(v.notes||'')}</textarea>
  <div class="err" id="zt_e"></div><div class="acts">${t?`<button class="btn danger" id="zt_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="zt_ok">Salvar</button></div></div>`);
  $('#zt_ok').onclick=async()=>{
    const title=$('#zt_t').value.trim();if(!title){$('#zt_e').textContent='Escreva a tarefa.';return}
    const repetir=$('#zt_r').value||null;
    try{await zsave('tasks',id,{title,repetir,due_date:$('#zt_d').value||(repetir?today():null),period:$('#zt_p').value||null,scope:$('#zt_s').value,project:$('#zt_j').value.trim()||null,notes:$('#zt_n').value.trim()||null})}catch(err){$('#zt_e').textContent=err.message}};
  if(t)$('#zt_x').onclick=()=>zdelete('tasks',id,'Apagar a tarefa "'+t.title+'"?').catch(err=>{$('#zt_e').textContent=err.message});
}

/* aniversários: repetem todo ano (29/02 cai em 28/02 nos anos comuns) */
const ANIV_COR='#d9899f';
const bolo=(t=16)=>`<svg class="bl" viewBox="0 0 30 30" width="${t}" height="${t}" aria-hidden="true">${MIMO.bolo}</svg>`;
const bissexto=y=>y%4===0&&(y%100!==0||y%400===0);
function anivData(a,y){return y+'-'+String(a.month).padStart(2,'0')+'-'+String(a.month===2&&a.day===29&&!bissexto(y)?28:a.day).padStart(2,'0')}
function anivDe(iso){const y=+iso.slice(0,4);return (S.aniv||[]).filter(a=>anivData(a,y)===iso)}
function anivProx(a){const td=today(),y=+td.slice(0,4),d=anivData(a,y);return d>=td?d:anivData(a,y+1)}
const anivIdade=(a,iso)=>a.year?+iso.slice(0,4)-a.year+' anos':'';
function anivFalta(iso){const n=Math.round((zdate(iso)-zdate(today()))/864e5);return n===0?'é hoje!':n===1?'é amanhã':'em '+n+' dias'}
function anivList(){
  const l=(S.aniv||[]).map(a=>({a,d:anivProx(a)})).sort((x,y)=>(x.d+x.a.name).localeCompare(y.d+y.a.name));
  const card=({a,d})=>{const n=Math.round((zdate(d)-zdate(today()))/864e5);return `<button class="an-c ${n===0?'hj':n<=7?'perto':''}" data-zed="aniver:${a.id}"><span class="an-d"><b>${+d.slice(8)}</b><small>${MES3[+d.slice(5,7)-1]}</small></span><span class="an-t"><b>${esc(a.name)}</b><small>${[WDL[zdate(d).getDay()],anivIdade(a,d),esc(a.notes||'')].filter(Boolean).join(' · ')}</small></span><em>${anivFalta(d)}${a.message?'<br><i class="an-ok">✉ recado pronto</i>':''}</em>${bolo(30)}</button>`};
  const grupos={};l.forEach(x=>{const k=x.d.slice(0,7);(grupos[k]=grupos[k]||[]).push(x)});
  return Object.entries(grupos).map(([k,v])=>`<div class="zgh"><b>${MESES[+k.slice(5)-1]} ${k.slice(0,4)}</b></div><div class="an-g">${v.map(card).join('')}</div>`).join('')||'<div class="emp">Nenhum aniversário ainda. Clique em "+ Aniversário".</div>';
}
function anivAbrir(id){const a=(S.aniv||[]).find(x=>x.id===id);a&&typeof anivCartao==='function'&&anivDe(today()).includes(a)?anivCartao(a):anivForm(id)}
function anivForm(id){
  const a=id?(S.aniv||[]).find(x=>x.id===id):null,v=a||{};
  openForm(`<div class="mh"><h4>${a?'Editar aniversário':'Novo aniversário'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Quem faz aniversário</label><input id="za_n" value="${esc(v.name||'')}" placeholder="Nome ou nick" autofocus>
  <div class="row2"><div><label>Dia</label><input id="za_d" type="number" min="1" max="31" value="${v.day||''}"></div><div><label>Mês</label><select id="za_m">${MESES.map((m,i)=>`<option value="${i+1}" ${(v.month||+today().slice(5,7))===i+1?'selected':''}>${m}</option>`).join('')}</select></div></div>
  <label>Ano de nascimento (opcional, mostra a idade)</label><input id="za_y" type="number" min="1900" max="2100" value="${v.year||''}">
  <label>Observação (opcional)</label><input id="za_o" value="${esc(v.notes||'')}" placeholder="Ex.: mod, amiga da live, ideia de presente">
  <label>Sua mensagem para o dia (opcional)</label><textarea id="za_m2" placeholder="Escreva quando lembrar de algo. No dia ela aparece pronta para copiar.">${esc(v.message||'')}</textarea>
  <div class="err" id="za_e"></div><div class="acts">${a?`<button class="btn danger" id="za_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="za_ok">Salvar</button></div></div>`);
  $('#za_ok').onclick=async()=>{
    const name=$('#za_n').value.trim(),day=+$('#za_d').value,month=+$('#za_m').value,year=+$('#za_y').value||null,er=$('#za_e');
    if(!name){er.textContent='Escreva o nome.';return}
    if(!Number.isInteger(day)||day<1||day>new Date(2024,month,0).getDate()){er.textContent='Esse dia não existe nesse mês.';return}
    if(year&&(year<1900||year>+today().slice(0,4))){er.textContent='Confira o ano.';return}
    try{await zsave('birthdays',id,{name,day,month,year,notes:$('#za_o').value.trim()||null,message:$('#za_m2').value.trim()||null})}catch(err){er.textContent=err.message}};
  if(a)$('#za_x').onclick=()=>zdelete('birthdays',id,'Apagar o aniversário de "'+a.name+'"?').catch(err=>{$('#za_e').textContent=err.message});
}
(function(){const s=document.createElement('style');s.textContent=`
.bl{flex:none;vertical-align:-3px}
.an-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:10px}
.an-c{display:flex;align-items:center;gap:12px;padding:10px 12px;text-align:left;background:var(--s2);border:1px solid var(--line);border-radius:14px}
.an-c:hover{border-color:#d9899f}
.an-c.perto{border-color:#d9899f88}.an-c.hj{border-color:#d9899f;background:linear-gradient(120deg,#d9899f33,var(--s2) 70%)}
.an-d{width:48px;flex:none;display:flex;flex-direction:column;align-items:center;padding:6px 0;border-radius:11px;border:1px solid #d9899f66}
.an-d b{font-size:20px;line-height:1}.an-d small{font-size:10.5px;text-transform:uppercase;color:var(--tx3)}
.an-t{flex:1;min-width:0}.an-t b{display:block;font-size:15px}.an-t small{display:block;font-size:12px;color:var(--tx3)}
.an-c em{font-style:normal;font-size:12px;color:#d9899f;white-space:nowrap}
.zcd.an{flex-direction:row;align-items:center;gap:8px;background:#d9899f1f}
.dy .bl{margin-top:2px}`;document.head.appendChild(s)})();

/* agenda */
function agendaMonth(){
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
    const an=anivDe(k);
    g+=`<button class="dy ${k===sel?'on':''} ${k===td?'td':''}" data-zday="${k}" ${an.length?`title="Aniversário: ${esc(an.map(a=>a.name).join(', '))}"`:''}><span>${d}</span>${an.length?bolo(20):''}<span class="dots">${dots}</span></button>`;
  }
  const evs=(evBy[sel]||[]).slice().sort((a,b)=>(a.ev_time||'99')<(b.ev_time||'99')?-1:1);
  const rows=anivDe(sel).map(a=>`<div class="zev" data-zed="aniver:${a.id}"><span class="hm">niver</span>${bolo()}<span class="zt" style="font-size:13.5px">${esc(a.name)}<small>${['Aniversário',anivIdade(a,sel)].filter(Boolean).join(' · ')}</small></span></div>`).join('')+evs.map(e=>`<div class="zev" data-zed="evento:${e.id}"><span class="hm">${esc(e.ev_time||'dia todo')}</span><span class="zdot" style="background:${KIND[e.kind][1]}"></span><span class="zt" style="font-size:13.5px">${esc(e.title)}<small>${KIND[e.kind][0]}${e.notes?' · '+esc(e.notes):''}</small></span></div>`).join('')
    +(tk[sel]||[]).map(t=>`<div class="zev ro"><span class="hm">tarefa</span><span class="zdot" style="background:var(--tx3)"></span><span class="zt" style="font-size:13.5px">${esc(t.title)}${t.period?`<small>${PER[t.period]}</small>`:''}</span></div>`).join('')
    +(fin[sel]||[]).map(i=>`<div class="zev ro"><span class="hm">conta</span><span class="zdot" style="background:var(--neg)"></span><span class="zt" style="font-size:13.5px">${esc(i.label)}<small>${esc(i.acc||'')}</small></span><span class="mono neg">${brl(i.amount)}</span></div>`).join('');
  const up=S.events.filter(e=>e.ev_date>td&&e.ev_date<=zadd(td,14)).slice(0,5);
  return agTop('mes',sel,`<div class="mon" style="width:max-content"><button data-m="-1">‹</button><span>${ymLabel(ym)}</span><button data-m="1">›</button></div>`)+`<div class="zcalw"><div><div class="cal">${g}</div><div class="cleg">${Object.values(KIND).map(k=>`<span><i style="background:${k[1]}"></i>${k[0]}</span>`).join('')}<span><i style="background:var(--neg)"></i>conta a vencer</span><span><i style="background:var(--tx3)"></i>tarefa</span><span>${bolo(14)} aniversário</span></div></div>
  <div><h5 style="margin:0 0 6px;font-size:13px">${zlabel(sel)}${/\d/.test(zlabel(sel))?'':' · '+sel.slice(8)+'/'+sel.slice(5,7)}</h5>${rows||'<div class="emp">Nada neste dia.</div>'}
  ${up.length?`<h5 style="margin:18px 0 6px;font-size:13px">Próximos 14 dias</h5>`+up.map(e=>`<div class="zev" data-zday="${e.ev_date}"><span class="hm">${e.ev_date.slice(8)}/${e.ev_date.slice(5,7)}</span><span class="zdot" style="background:${KIND[e.kind][1]}"></span><span class="zt" style="font-size:13px">${esc(e.title)}</span></div>`).join(''):''}</div></div>`;
}
/* agenda: visão semanal (padrão) e calendário do mês */
const MES3=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
const WDL=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
function agTop(mode,sel,mid){
  return `<div class="zbar"><div class="seg"><button class="${mode==='sem'?'on':''}" data-zvw="sem">Semana</button><button class="${mode==='mes'?'on':''}" data-zvw="mes">Calendário</button><button class="${mode==='niv'?'on':''}" data-zvw="niv">Aniversários</button></div>${mid}<button class="btn sm" data-zadd="${mode==='niv'?'aniver':'evento:'+sel}">+ ${mode==='niv'?'Aniversário':'Compromisso'}</button></div>`;
}
function perOf(t){return !t?'any':t<'12:00'?'manha':t<'18:00'?'tarde':'noite'}
function agendaBody(){return S.zview==='niv'?agTop('niv','','')+anivList():S.zview==='mes'?agendaMonth():agendaWeek()}
function agendaWeek(){
  const td=today();
  if(!S.zwk||S.zwkYm!==S.ym){let m=zmonday(S.ym===td.slice(0,7)?td:S.ym+'-01');if(S.ym!==td.slice(0,7)&&m.slice(0,7)<S.ym)m=zadd(m,7);S.zwk=m;S.zwkYm=S.ym}
  const mo=S.zwk,days=[0,1,2,3,4,5,6].map(i=>zadd(mo,i)),last=days[6];
  const lbl=(a,b)=>{const A=zdate(a),B=zdate(b);return A.getMonth()===B.getMonth()?A.getDate()+' a '+B.getDate()+' de '+MES3[B.getMonth()]:A.getDate()+' de '+MES3[A.getMonth()]+' a '+B.getDate()+' de '+MES3[B.getMonth()]};
  const fin={};
  calItems(mo.slice(0,7)).concat(last.slice(0,7)!==mo.slice(0,7)?calItems(last.slice(0,7)):[]).forEach(i=>{if(i.type==='saida'&&i.pend&&i.date>=mo&&i.date<=last)(fin[i.date]=fin[i.date]||[]).push(i)});
  const cols=days.map(d=>{
    const ev=S.events.filter(e=>e.ev_date===d).sort((a,b)=>(a.ev_time||'')<(b.ev_time||'')?-1:1);
    const tk=S.tasks.filter(t=>t.due_date===d);
    const by={any:[],manha:[],tarde:[],noite:[]};
    ev.forEach(e=>by[perOf(e.ev_time)].push(`<div class="zcd" draggable="true" data-zdrag="evento:${e.id}" data-zed="evento:${e.id}" style="--c:${KIND[e.kind][1]}">${e.ev_time?`<span class="tm">${esc(e.ev_time)}</span>`:''}<b>${esc(e.title)}</b>${e.notes?`<small>${esc(e.notes)}</small>`:''}</div>`));
    tk.forEach(t=>by[t.period||'any'].push(`<div class="zcd tk ${t.done?'dn':''}" draggable="true" data-zdrag="tarefa:${t.id}" data-zed="tarefa:${t.id}" style="--c:var(--tx3)"><button class="zck" data-ztk="${t.id}" aria-label="Concluir">✓</button><b>${esc(t.title)}</b>${t.project?`<small>${esc(t.project)}</small>`:''}</div>`));
    anivDe(d).forEach(a=>by.any.unshift(`<div class="zcd an" data-zed="aniver:${a.id}" style="--c:${ANIV_COR}">${bolo(22)}<b>${esc(a.name)}<small>${['Aniversário',anivIdade(a,d)].filter(Boolean).join(' · ')}</small></b></div>`));
    (fin[d]||[]).forEach(i=>by.any.push(`<div class="zcd" style="--c:var(--neg)"><span class="tm">conta a vencer</span><b>${esc(i.label)}</b><small class="mono neg">${brl(i.amount)}</small></div>`));
    const n=ev.length+tk.filter(t=>!t.done).length+(fin[d]||[]).length+anivDe(d).length;
    const sec=(k,l)=>`<div class="zsec">${l}</div><div class="zdrop" data-zdrop="${d}|${k}">${by[k].join('')}</div>`;
    const dt=zdate(d);
    return `<div class="zcol ${d===td?'td':''} ${dt.getDay()===0||dt.getDay()===6?'we':''}"><div class="zch"><span><b>${WDL[dt.getDay()]}</b> <small>${d.slice(8)}/${d.slice(5,7)}</small>${n?` <i class="zn">${n}</i>`:''}</span><button class="x" data-zadd="evento:${d}" title="Novo compromisso neste dia">+</button></div>${by.any.length?`<div class="zsec">Qualquer hora</div><div class="zdrop" data-zdrop="${d}|any">${by.any.join('')}</div>`:''}${sec('manha','Manhã')}${sec('tarde','Tarde')}${sec('noite','Noite')}</div>`;
  }).join('');
  const mid=`<div class="mon" style="width:max-content"><button data-zwk="-7">‹</button><span style="min-width:150px;text-align:center">${lbl(mo,last)}</span><button data-zwk="7">›</button></div><button class="chipb" data-zwk="hoje">Hoje</button>`;
  return agTop('sem',days.includes(td)?td:mo,mid)+`<div class="zwk">${cols}</div><div class="cleg" style="margin-top:12px">${Object.values(KIND).map(k=>`<span><i style="background:${k[1]}"></i>${k[0]}</span>`).join('')}<span><i style="background:var(--neg)"></i>conta a vencer</span><span><i style="background:var(--tx3)"></i>tarefa</span><span>${bolo(14)} aniversário</span><span class="dim">Arraste um cartão para outro dia para remarcar</span></div>`;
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


/* ---------- conteúdo ---------- */
const CST={ideia:'Ideia',roteiro:'Roteiro',gravando:'Gravando',editando:'Editando',pronto:'Pronto',publicado:'Publicado'};
const CSK=Object.keys(CST);
const CKD={video:'Vídeo YouTube',short:'Short / TikTok',live_especial:'Live especial',serie:'Série',widget:'Widget / Overlay',projeto:'Projeto',outro:'Outro'};
const CPL=['YouTube','Twitch','TikTok','Kick','Instagram','X','Discord'];
const CPR={alta:'Alta',media:'Média',baixa:'Baixa'};
function conteudoBody(){
  const L=S.content||[],f=S.zcf||'andamento';
  const show=c=>f==='todos'?true:f==='publicado'?c.stage==='publicado':c.stage!=='publicado';
  const list=L.filter(show);
  const chip=(k,l,n)=>`<button class="chipb ${f===k?'on':''}" data-zcf="${k}">${l} <span class="dim">${n}</span></button>`;
  let body='';
  CSK.forEach(st=>{
    const it=list.filter(c=>c.stage===st);if(!it.length)return;
    body+=`<div class="zgh"><b>${CST[st]}</b><span class="dim">${it.length}</span></div>`+it.map(c=>{
      const i=CSK.indexOf(c.stage),nx=CSK[i+1];
      return `<div class="zrow"><div class="zt" data-zed="conteudo:${c.id}" style="cursor:pointer">${esc(c.title)}<small>${CKD[c.kind]||''}${c.platforms&&c.platforms.length?' · '+esc(c.platforms.join(', ')):''}${c.priority?' · prioridade '+CPR[c.priority].toLowerCase():''}${c.due_date?' · prazo '+zlabel(c.due_date):''}</small></div>${nx?`<button class="btn sm ghost" data-zadv="${c.id}" title="Avançar para ${CST[nx]}">→ ${CST[nx]}</button>`:''}</div>`}).join('');
  });
  if(!body)body=`<div class="emp">${L.length?'Nada nesta aba.':'Nenhum item ainda. Cadastre ideias de vídeo, séries e projetos.'}</div>`;
  const n=s=>L.filter(c=>c.stage!=='publicado').length;
  return `<div class="zbar"><div class="chips" style="margin:0">${chip('andamento','Em andamento',L.filter(c=>c.stage!=='publicado').length)}${chip('publicado','Publicados',L.filter(c=>c.stage==='publicado').length)}${chip('todos','Todos',L.length)}</div><button class="btn sm" data-zadd="conteudo">+ Novo item</button></div>${body}`;
}
function contentForm(id){
  const c=id?(S.content||[]).find(x=>x.id===id):null,v=c||{kind:'video',stage:'ideia',platforms:[]};
  const opt=(o,cur)=>Object.entries(o).map(([k,l])=>`<option value="${k}" ${cur===k?'selected':''}>${l}</option>`).join('');
  openForm(`<div class="mh"><h4>${c?'Editar item':'Novo item de conteúdo'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Nome</label><input id="zc_t" value="${esc(v.title||'')}" placeholder="Ex.: Short da Moira" autofocus>
  <div class="row2"><div><label>Tipo</label><select id="zc_k">${opt(CKD,v.kind)}</select></div><div><label>Etapa</label><select id="zc_s">${opt(CST,v.stage)}</select></div></div>
  <div class="row2"><div><label>Prioridade</label><select id="zc_p"><option value="">—</option>${opt(CPR,v.priority)}</select></div><div><label>Prazo</label><input id="zc_d" type="date" value="${v.due_date||''}"></div></div>
  <label>Plataformas</label><div class="chips" id="zc_pl" style="margin:6px 0 0">${CPL.map(p=>`<button type="button" class="chipb ${(v.platforms||[]).includes(p)?'on':''}" data-zpl="${p}">${p}</button>`).join('')}</div>
  <label>Link (opcional)</label><input id="zc_l" value="${esc(v.link||'')}" placeholder="https://">
  <label>Roteiro / notas</label><textarea id="zc_n" style="min-height:130px">${esc(v.notes||'')}</textarea>
  <button type="button" class="btn ghost sm" data-tele="1" style="margin-top:8px">📜 Abrir no teleprompter</button>
  <div class="err" id="zc_e"></div><div class="acts">${c?`<button class="btn danger" id="zc_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="zc_ok">Salvar</button></div></div>`);
  $('#zc_ok').onclick=async()=>{
    const title=$('#zc_t').value.trim();if(!title){$('#zc_e').textContent='Dê um nome.';return}
    const platforms=[...document.querySelectorAll('#zc_pl .on')].map(b=>b.dataset.zpl);
    try{await zsave('content',id,{title,kind:$('#zc_k').value,stage:$('#zc_s').value,priority:$('#zc_p').value||null,due_date:$('#zc_d').value||null,platforms,link:$('#zc_l').value.trim()||null,notes:$('#zc_n').value.trim()||null})}catch(err){$('#zc_e').textContent=err.message}};
  if(c)$('#zc_x').onclick=()=>zdelete('content',id,'Apagar "'+c.title+'"?').catch(err=>{$('#zc_e').textContent=err.message});
}

/* ---------- plano 2027 (placar) ---------- */
const BASE={viewers:3.4,shorts:175};  /* linha de base de dez/2026: 3,4 viewers; shorts 100–250 views (ponto médio) */
function zmonday(iso){const d=zdate(iso),w=(d.getDay()+6)%7;return zadd(iso,-w)}
const znum=v=>v===null||v===undefined||v===''?null:Number(v);
const zfmt=(v,d)=>v===null||v===undefined?'—':Number(v).toLocaleString('pt-BR',{maximumFractionDigits:d===undefined?1:d});
/* Twitch mês a mês: histórico vindo do painel da Twitch (tabela twitch_months) */
/* Resumo por plataforma: um cartão por rede; clicar abre a tabela (twitch_months e social_months) */
let zplat='';
try{zplat=localStorage.getItem('tj_plat')||''}catch(e){}
const ZMES=m=>['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'][+m.slice(5,7)-1]+'/'+m.slice(2,4);
const ZPLAT=[['twitch','Twitch','#a970ff'],['youtube','YouTube','#ff5c5c'],['tiktok','TikTok','#3fd0d4'],['kick','Kick','#6cc24a']];
function zdados(p){return (p==='twitch'?S.twm||[]:(S.smm||[]).filter(x=>x.platform===p)).slice(-12)}
const zsoma=(M,k)=>M.reduce((a,x)=>a+Number(x[k]||0),0);
const zult=M=>{const x=M.slice().reverse().find(x=>x.total_followers!==null);return x?x.total_followers:null};
const zmedia=M=>{const L=M.filter(x=>x.stream_minutes>0&&x.avg_viewers!==null),t=zsoma(L,'stream_minutes');return t?L.reduce((a,x)=>a+Number(x.avg_viewers)*x.stream_minutes,0)/t:null};
function zresumo(p,M){
  if(!M.length)return['—','sem dados ainda',''];
  const u=M[M.length-1],seg=zult(M);
  if(p==='twitch')return[zfmt(zmedia(M)),'viewers médios',(seg===null?'':zfmt(seg,0)+' seguidores · ')+'US$ '+zfmt(zsoma(M,'revenue_usd'),2)+' no período'];
  if(p==='kick')return[zfmt(zmedia(M)),'viewers médios',(seg===null?'':zfmt(seg,0)+' seguidores · ')+zfmt(zsoma(M,'lives'),0)+' lives no período'];
  return[zfmt(u.views,0),'visualizações em '+ZMES(u.month),(seg===null?'':zfmt(seg,0)+(p==='youtube'?' inscritos · ':' seguidores · '))+zfmt(zsoma(M,'views'),0)+' no período'];
}
function ztabela(p,M){
  const h=x=>zfmt(x.stream_minutes/60,0),n=(k,d)=>x=>zfmt(x[k],d===undefined?0:d);
  const C={
    twitch:[['Horas no ar',h],['Viewers médios',n('avg_viewers',1)],['Seguidores novos',n('new_followers')],['Subs',n('subs')],['Receita (US$)',n('revenue_usd',2)]],
    kick:[['Lives',n('lives')],['Horas no ar',h],['Viewers médios',n('avg_viewers',1)],['Seguidores novos',n('new_followers')],['Mensagens no chat',n('chat_messages')]],
    tiktok:[['Visualizações',n('views')],['Seguidores',n('total_followers')],['Visitas ao perfil',n('profile_views')],['Curtidas',n('likes')],['Comentários',n('comments')],['Compart.',n('shares')]],
    youtube:[['Visualizações',n('views')],['Horas assistidas',x=>zfmt(x.watch_minutes===null?null:x.watch_minutes/60,1)],['Inscritos',n('total_followers')]]
  }[p];
  return `<div style="overflow:auto"><table class="tbl" style="width:100%"><thead><tr><th>Mês</th>${C.map(c=>`<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${M.slice().reverse().map(x=>`<tr><td>${ZMES(x.month)}</td>${C.map(c=>`<td class="mono">${c[1](x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function plataformas(){
  const cards=ZPLAT.map(([p,nome,cor])=>{const[v,l,s]=zresumo(p,zdados(p)),on=zplat===p;
    return `<button type="button" class="panel" data-plat="${p}" aria-pressed="${on}" style="padding:14px 16px;text-align:left;cursor:pointer;font:inherit;color:inherit;border-top:3px solid ${cor};${on?'outline:2px solid '+cor:''}"><b style="font-size:13px;color:${cor}">${nome}</b><div class="mono" style="font-size:24px;margin:4px 0">${v}</div><div style="font-size:12px">${l}</div><div class="dim" style="font-size:12px">${s}</div></button>`}).join('');
  const M=zplat?zdados(zplat):[];
  return `<div class="zgrid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin:4px 0 8px">${cards}</div>`+(M.length?ztabela(zplat,M):'');
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-plat]');if(!b)return;zplat=zplat===b.dataset.plat?'':b.dataset.plat;try{localStorage.setItem('tj_plat',zplat)}catch(x){}render()});
function planoBody(){
  const B=(S.board||[]).slice().sort((a,b)=>a.week_start<b.week_start?-1:1);
  const last=B.slice(-12);
  const avg=k=>{const a=last.map(x=>znum(x[k])).filter(x=>x!==null);return a.length?a.reduce((p,c)=>p+c,0)/a.length:null};
  const row=(lbl,val,base,dec)=>{
    const pct=val!==null&&base?((val/base)-1)*100:null,ok=pct!==null&&pct>=20;
    return `<div class="panel" style="padding:14px 16px"><small class="dim">${lbl}</small><div class="mono" style="font-size:22px;margin:4px 0">${zfmt(val,dec)}</div><div class="dim" style="font-size:12px">base ${zfmt(base,dec)}${pct!==null?` · <span class="${ok?'pos':pct<0?'neg':''}">${pct>=0?'+':''}${zfmt(pct,0)}%</span>${ok?' ✓ meta +20%':''}`:''}</div></div>`};
  const v=avg('avg_viewers'),sh=avg('short_views');
  const done=last.length?last.reduce((p,x)=>p+(x.lives_done||0),0):null,goal=last.reduce((p,x)=>p+(x.lives_goal||5),0);
  const inc=B.length?znum(B[B.length-1].income_brl):null;
  let ch='';
  if(B.length){
    const W=560,H=120,pad=22,vals=B.map(x=>znum(x.avg_viewers)||0),mx=Math.max(BASE.viewers*1.5,...vals,1),bw=Math.max(6,Math.min(36,(W-pad*2)/B.length-6));
    const y=a=>H-pad-(a/mx)*(H-pad*2);
    ch=`<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W}px;display:block;margin:6px 0 4px"><line x1="${pad}" x2="${W-pad}" y1="${y(BASE.viewers)}" y2="${y(BASE.viewers)}" stroke="var(--tx3)" stroke-dasharray="4 4"/><text x="${W-pad}" y="${y(BASE.viewers)-4}" text-anchor="end" font-size="10" fill="var(--tx3)">base ${zfmt(BASE.viewers)}</text>${B.map((x,i)=>{const h=(H-pad)-y(vals[i]),X=pad+i*((W-pad*2)/B.length)+3;return `<rect x="${X}" y="${y(vals[i])}" width="${bw}" height="${Math.max(h,1)}" rx="3" fill="var(--ember)"/><text x="${X+bw/2}" y="${H-6}" text-anchor="middle" font-size="9" fill="var(--tx3)">${x.week_start.slice(8)}/${x.week_start.slice(5,7)}</text>`}).join('')}</svg>`;
  }
  const tbl=B.length?`<div style="overflow:auto"><table class="tbl" style="width:100%"><thead><tr><th>Semana</th><th>Viewers médios</th><th>Views dos shorts</th><th>Seguidores novos</th><th>Lives</th><th>Renda (R$)</th><th></th></tr></thead><tbody>${B.slice().reverse().map(x=>`<tr><td>${zlabel(x.week_start)}</td><td class="mono">${zfmt(x.avg_viewers)}</td><td class="mono">${zfmt(x.short_views,0)}</td><td class="mono">${zfmt(x.new_followers,0)}</td><td class="mono">${x.lives_done===null?'—':x.lives_done}/${x.lives_goal}</td><td class="mono">${zfmt(x.income_brl,2)}</td><td><button class="btn sm ghost" data-zed="semana:${x.id}">Editar</button></td></tr>`).join('')}</tbody></table></div>`:`<div class="emp">Nenhuma semana registrada. A primeira é na sexta, 08/01/2027, em 15 minutos.</div>`;
  return plataformas()+`<h5 style="margin:18px 0 2px;font-size:13px">Placar semanal</h5>`+`<div class="zbar"><span class="dim">Preencha toda sexta. Compare em 31/03: se pelo menos 2 das 3 primeiras métricas subiram 20% ou mais, siga; se nenhuma subiu, troque uma coisa e meça por mais 8 semanas.</span><button class="btn sm" data-zadd="semana">+ Registrar semana</button></div>
  <div class="zgrid" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr));margin:10px 0 6px">${row('Viewers médios (últ. 12 sem.)',v,BASE.viewers)}${row('Views por short (últ. 12 sem.)',sh,BASE.shorts,0)}${row('Seguidores novos por semana',avg('new_followers'),null,1)}${`<div class="panel" style="padding:14px 16px"><small class="dim">Lives feitas</small><div class="mono" style="font-size:22px;margin:4px 0">${done===null?'—':done+' de '+goal}</div><div class="dim" style="font-size:12px">renda última semana: R$ ${zfmt(inc,2)}</div></div>`}</div>
  <h5 style="margin:14px 0 2px;font-size:13px">Viewers médios por semana</h5>${ch}${tbl}`;
}
function boardForm(id){
  const b=id?(S.board||[]).find(x=>x.id===id):null,v=b||{week_start:zmonday(today()),lives_goal:5};
  const nf=(i,l,val,ph)=>`<div><label>${l}</label><input id="${i}" type="number" step="any" inputmode="decimal" value="${val===null||val===undefined?'':val}" placeholder="${ph||''}"></div>`;
  openForm(`<div class="mh"><h4>${b?'Editar semana':'Registrar semana'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Semana que começa na segunda</label><input id="zb_w" type="date" value="${v.week_start}">
  <div class="row2">${nf('zb_v','Viewers médios na Twitch',v.avg_viewers,'Ex.: 3,4')}${nf('zb_s','Views por short (média)',v.short_views,'Ex.: 150')}</div>
  <div class="row2">${nf('zb_f','Seguidores novos na semana',v.new_followers)}${nf('zb_i','Renda da semana (R$)',v.income_brl)}</div>
  <div class="row2">${nf('zb_l','Lives feitas',v.lives_done,'0 a 5')}${nf('zb_g','Meta de lives',v.lives_goal)}</div>
  <label>Observação (opcional)</label><textarea id="zb_n" style="min-height:64px">${esc(v.notes||'')}</textarea>
  <div class="err" id="zb_e"></div><div class="acts">${b?`<button class="btn danger" id="zb_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button><button class="btn" id="zb_ok">Salvar</button></div></div>`);
  const nv=i=>{const x=$(i).value.trim();return x===''?null:Number(x.replace(',','.'))};
  $('#zb_ok').onclick=async()=>{
    const w=$('#zb_w').value;if(!w){$('#zb_e').textContent='Escolha a semana.';return}
    const body={week_start:zmonday(w),avg_viewers:nv('#zb_v'),short_views:nv('#zb_s'),new_followers:nv('#zb_f'),income_brl:nv('#zb_i'),lives_done:nv('#zb_l'),lives_goal:nv('#zb_g')||5,notes:$('#zb_n').value.trim()||null};
    try{
      if(!id&&(S.board||[]).some(x=>x.week_start===body.week_start)){$('#zb_e').textContent='Essa semana já foi registrada. Edite a linha dela.';return}
      await zsave('scoreboard',id,body)}catch(err){$('#zb_e').textContent=err.message}};
  if(b)$('#zb_x').onclick=()=>zdelete('scoreboard',id,'Apagar a semana de '+b.week_start+'?').catch(err=>{$('#zb_e').textContent=err.message});
}

/* ---------- painel "Hoje" na visão geral ---------- */
/* ---------- BigoFlix: as sessões vêm da Agenda (compromissos com "BIGOFLIX" no título) ---------- */
const flixDatas=()=>[...new Set(S.events.filter(e=>/bigoflix/i.test(e.title)&&e.ev_date>=today()).map(e=>e.ev_date))].sort();
const filmeDe=d=>(S.movies||[]).find(m=>m.session_date===d);
const fcor=g=>/terror/i.test(g||'')?'#8f3b3b':/fic|fantasia/i.test(g||'')?'#4a4f8f':/com[eé]dia/i.test(g||'')?'#8a6a2c':/a[cç][aã]o|aventura/i.test(g||'')?'#2f6b66':/anima/i.test(g||'')?'#6b4a86':'#4a525c';
const fdm=d=>d.slice(8)+'/'+d.slice(5,7);
/* ---------- TMDB: capa e informações. A chave fica na tabela settings (só o dono lê), nunca no código ---------- */
const TIMG='https://image.tmdb.org/t/p/';
async function tmdb(path,q,key){
  const k=key||S.tmdb,v4=k.startsWith('eyJ'),p=new URLSearchParams({language:'pt-BR',...q});
  if(!v4)p.set('api_key',k);
  const r=await fetch('https://api.themoviedb.org/3'+path+'?'+p,v4?{headers:{Authorization:'Bearer '+k}}:{});
  if(!r.ok)throw new Error(r.status===401?'O TMDB recusou a chave.':'O TMDB não respondeu ('+r.status+').');
  return r.json();
}
async function tmdbBusca(nome){
  const j=await tmdb('/search/multi',{query:nome,include_adult:'false'});
  return (j.results||[]).filter(x=>x.media_type==='movie'||x.media_type==='tv').slice(0,8);
}
async function tmdbInfo(x){
  const d=await tmdb('/'+x.media_type+'/'+x.id,{append_to_response:'watch/providers'});
  const br=((d['watch/providers']||{}).results||{}).BR||{};
  const tv=x.media_type==='tv',anime=tv&&d.original_language==='ja'&&(d.genres||[]).some(g=>g.id===16);
  return {title:d.title||d.name,kind:anime?'anime':tv?'serie':'filme',year:+(d.release_date||d.first_air_date||'').slice(0,4)||null,
    genre:(d.genres||[]).slice(0,2).map(g=>g.name).join(' / ')||null,streaming:(br.flatrate||[]).slice(0,2).map(p=>p.provider_name).join(', ')||null,
    poster:d.poster_path||null,overview:d.overview||null,runtime:d.runtime||(d.episode_run_time||[])[0]||null,tmdb_id:d.id};
}
async function tmdbSalvarChave(){
  const k=$('#tk_in').value.trim(),er=$('#tk_e');if(!k){er.textContent='Cole a chave.';return}
  try{await tmdb('/search/movie',{query:'a'},k);
    await api('/rest/v1/settings?on_conflict=owner_id,key',{m:'POST',b:{key:'tmdb',value:k},h:{Prefer:'resolution=merge-duplicates,return=minimal'}});
    await refreshAll()}catch(e){er.textContent=e.message}
}
async function tmdbCompletar(btn){
  const falta=S.movies.filter(m=>!m.poster);let ok=0;btn.disabled=true;
  for(const m of falta){
    btn.textContent='Buscando '+m.title+'…';
    const L=await tmdbBusca(m.title),x=L.find(r=>+(r.release_date||r.first_air_date||'').slice(0,4)===m.year)||(m.year?null:L[0]);
    if(!x)continue;
    const i=await tmdbInfo(x);
    await api('/rest/v1/movies?id=eq.'+m.id,{m:'PATCH',b:{poster:i.poster,overview:i.overview,runtime:i.runtime,tmdb_id:i.tmdb_id,genre:m.genre||i.genre,year:m.year||i.year,streaming:m.streaming||i.streaming},h:{Prefer:'return=minimal'}});ok++;
  }
  await refreshAll();if(ok<falta.length)alert((falta.length-ok)+' título(s) não encontrado(s). Abra cada um e use a busca.');
}
/* ---------- Oscar: filme do Oscar é o que tem "Oscar" nas anotações; cronômetro até a premiação ---------- */
const OSCAR_DIA='2027-03-14',OSCAR_HORA=new Date('2027-03-14T20:00:00-03:00').getTime();
const doOscar=m=>/oscar/i.test((m&&m.notes)||'');
function oscarTempo(){
  const s=Math.max(0,Math.floor((OSCAR_HORA-Date.now())/1000));
  return [[Math.floor(s/86400),'dias'],[Math.floor(s/3600)%24,'horas'],[Math.floor(s/60)%60,'min'],[s%60,'seg']]
    .map(([n,r])=>`<div><b>${String(n).padStart(2,'0')}</b><small>${r}</small></div>`).join('');
}
function oscarCaixa(L){
  if(today()>OSCAR_DIA)return '';
  const q=L.filter(doOscar).length;
  return `<article class="fx-osc"><h4>Noite do Oscar</h4><div class="fx-cd" role="timer">${oscarTempo()}</div><p>Domingo, 14/03 · 20h de Brasília</p><button type="button" data-zfxf="oscar">Ver os filmes do Oscar (${q})</button></article>`;
}
setInterval(()=>{const c=document.querySelector('.fx-cd');if(c)c.innerHTML=oscarTempo()},1000);
/* Saindo da HBO: a data vem da anotação "Últimos dias na HBO: até dd/mm"; some sozinho depois que vence */
const saiEm=m=>{const x=/Últimos dias na HBO: até (\d\d)\/(\d\d)/.exec(m.notes||''),d=x&&'2027-'+x[2]+'-'+x[1];return d&&d>=today()&&m.status!=='visto'?d:null};
const ordemSaida=(a,b)=>{const x=saiEm(a),y=saiEm(b);if(!x||!y)return (x?0:1)-(y?0:1);const s=m=>m.session_date>=today()?m.session_date:'9999',n=s(a).localeCompare(s(b));if(n)return n;const t=m=>/terror/i.test(m.genre||'')?0:1;return t(a)-t(b)||x.localeCompare(y)||a.title.localeCompare(b.title,'pt-BR')};
function filmeCard(m){
  const sai=saiEm(m);
  const sel=m.session_date&&m.session_date>=today()?`<em class="s">${fdm(m.session_date)}</em>`:m.status==='visto'?`<em>${m.rating?'★ '+m.rating:'✓ visto'}</em>`:'';
  return `<button class="fx-p ${m.poster?'':'nc'}" data-zed="filme:${m.id}" title="${esc(m.title+(m.year?' ('+m.year+')':''))}" style="background:${m.poster?`url('${TIMG}w342${esc(m.poster)}') center/cover`:`linear-gradient(160deg,${fcor(m.genre)},#15171a 85%)`}">${sel}${sai?`<em class="sai">⏳ Sai ${fdm(sai)}</em>`:''}<span><b>${esc(m.title)}</b><small>${[m.year,m.streaming].filter(Boolean).map(esc).join(' · ')}</small></span></button>`;
}
function fxMedalhas(L){
  const V=L.filter(m=>m.status==='visto'),g=new Set(V.map(m=>(m.genre||'').split(/[,/]/)[0].trim()).filter(Boolean)).size;
  return [['🎬','Estreia',V.length,1,'assistir o 1º título'],['🍿','Pipoqueiro',V.length,5,'assistir 5'],['🎞️','Maratonista',V.length,10,'assistir 10'],['🏆','Cinéfilo',V.length,20,'assistir 20'],['🎭','Eclético',g,4,'4 gêneros diferentes'],['⭐','Obra-prima',V.filter(m=>m.rating===5).length,1,'dar 5 estrelas'],['🤝','A pedido',V.filter(m=>m.suggested_by).length,1,'assistir uma indicação']]
    .map(([i,n,q,meta,d])=>`<div class="fx-md ${q>=meta?'ok':''}" title="${d}"><i>${i}</i><b>${n}</b><small>${q>=meta?'conquistada':q+'/'+meta+' · '+d}</small></div>`).join('');
}
/* ---------- Aba Filmes: minha fila, assistidos e catálogo dos streamings (status 'catalogo', carregado por página). Mesmos filtros nos três ---------- */
const CAT_S=[['','Todos'],['HBO Max','HBO Max'],['Prime','Prime'],['Disney+','Disney+']];
const CAT_G=['Ação','Animação','Aventura','Comédia','Crime','Documentário','Drama','Família','Fantasia','Faroeste','Ficção científica','Guerra','História','Mistério','Música','Romance','Terror','Thriller'];
const catF={v:'todos',s:'',g:'',q:'',o:'pad'};let catVez=0;
const catAchar=id=>(S.movies||[]).find(x=>x.id===id)||(S.cat||[]).find(x=>x.id===id);
/* em "Todos" com a ordem padrão, a sua lista vem primeiro (já está na memória) e o catálogo segue; em A–Z e ano vai tudo misturado */
const comMinha=()=>catF.v==='todos'&&catF.o==='pad';
const catStatus=()=>catF.v==='todos'&&!comMinha()?'':'&status=eq.catalogo';
async function catContar(){
  const r=await fetch(SB+'/rest/v1/movies?select=id'+catStatus()+catFiltro(),{method:'HEAD',headers:{apikey:KEY,Authorization:'Bearer '+S.tok,Prefer:'count=exact'}});
  return +((r.headers.get('content-range')||'').split('/')[1]||0);
}
function catFiltro(){
  const e=encodeURIComponent,q=catF.q.replace(/[*%(),]/g,' ').trim();
  return (catF.s?'&streaming=ilike.'+e('*'+catF.s+'*'):'')+(catF.g?'&genre=ilike.'+e('*'+catF.g+'*'):'')+(q?'&title=ilike.'+e('*'+q+'*'):'');
}
async function catBuscar(mais){
  if(catF.v==='fila'||catF.v==='visto'){++catVez;const g=document.getElementById('fxcat-g');if(g)g.innerHTML=minhaGrade();return}
  const vez=++catVez,ord={pad:'popularity.desc.nullslast,title',az:'title',ano:'year.desc.nullslast,title'}[catF.o];
  const de=mais?(S.cat||[]).length:0;
  const[L,n]=await Promise.all([api('/rest/v1/movies?select=*'+catStatus()+catFiltro()+'&order='+ord+',id&limit=60&offset='+de),mais?S.catN:catContar()]);
  if(vez!==catVez)return;
  S.cat=mais?S.cat.concat(L):L;S.catN=n;
  const g=document.getElementById('fxcat-g');if(!g)return;
  const meus=comMinha()?minhaLista(m=>m.status!=='catalogo'):[],T=meus.concat(S.cat);
  g.innerHTML=T.length?`<p class="fx-cat-n">${(n+meus.length).toLocaleString('pt-BR')} filmes</p><div class="fx-g">${T.map(filmeCard).join('')}</div>${S.cat.length<n?'<button class="btn ghost fx-cat-m" data-catm="1">Mostrar mais</button>':''}`:'<div class="emp">Nenhum filme com esse filtro.</div>';
}
/* minha fila e assistidos já estão na memória: filtra aqui mesmo */
const semAcento=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function minhaLista(quais){
  const q=semAcento(catF.q).trim(),tem=(campo,v)=>!v||semAcento(campo).includes(semAcento(v));
  const L=(S.movies||[]).filter(m=>quais(m)&&tem(m.streaming,catF.s)&&tem(m.genre,catF.g)&&tem(m.title,q));
  const az=(a,b)=>a.title.localeCompare(b.title,'pt-BR');
  L.sort(catF.o==='az'?az:catF.o==='ano'?(a,b)=>(b.year||0)-(a.year||0)||az(a,b):catF.v==='visto'?()=>0:ordemSaida);
  return L;
}
function minhaGrade(){
  const L=minhaLista(m=>m.status===catF.v),q=catF.q.trim();
  if(L.length)return `<p class="fx-cat-n">${L.length} ${L.length===1?'filme':'filmes'}</p><div class="fx-g">${L.map(filmeCard).join('')}</div>`;
  return `<div class="emp">${q||catF.s||catF.g?'Nenhum filme com esse filtro.':'Nada aqui ainda.'}</div>`;
}
function catBody(){
  const chip=(k,v,n)=>`<button type="button" class="${catF[k]===v?'on':''}" data-catk="${k}" data-catv="${esc(v)}">${esc(n)}</button>`;
  const nuvem=catF.v==='todos',n=v=>(S.movies||[]).filter(m=>m.status===v).length;
  if(nuvem)setTimeout(()=>catBuscar().catch(e=>{const g=document.getElementById('fxcat-g');if(g)g.textContent=e.message}));
  return `<div class="fx-cat"><div class="fx-cat-t"><input id="fxcat-q" type="search" placeholder="Buscar filme pelo nome" aria-label="Buscar filme" value="${esc(catF.q)}"><select data-cato aria-label="Ordem">${[['pad','Ordem padrão'],['ano','Mais novos'],['az','A–Z']].map(([k,n])=>`<option value="${k}" ${catF.o===k?'selected':''}>${n}</option>`).join('')}</select></div>
  <div class="fx-chips s">${CAT_S.map(([v,n])=>chip('s',v,v?n:'Todos os streamings')).join('')}<span class="fx-src">${chip('v','fila','Só minha fila · '+n('fila'))+chip('v','visto','Só assistidos · '+n('visto'))}</span></div><div class="fx-chips">${chip('g','','Todos os gêneros')+CAT_G.map(g=>chip('g',g,g)).join('')}</div><div id="fxcat-g">${nuvem?'<div class="emp">Carregando…</div>':minhaGrade()}</div></div>`;
}
let catT;
document.addEventListener('input',e=>{if(e.target.id!=='fxcat-q')return;catF.q=e.target.value;clearTimeout(catT);catT=setTimeout(()=>catBuscar().catch(()=>{}),350)});
document.addEventListener('change',e=>{if(e.target.matches('[data-cato]')){catF.o=e.target.value;catBuscar().catch(x=>alert(x.message))}});
document.addEventListener('click',e=>{
  const c=e.target.closest('[data-catk]');
  if(c){const k=c.dataset.catk,solta=k==='v'&&catF.v===c.dataset.catv;catF[k]=solta?'todos':c.dataset.catv;/* fila e assistidos: clicar de novo volta a mostrar tudo */
    c.parentNode.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===c&&!solta));catBuscar().catch(x=>alert(x.message))}
  if(e.target.closest('[data-catm]'))catBuscar(true).catch(x=>alert(x.message));
});
async function contarTudo(){
  const r=await fetch(SB+'/rest/v1/movies?select=id&status=eq.catalogo',{method:'HEAD',headers:{apikey:KEY,Authorization:'Bearer '+S.tok,Prefer:'count=exact'}});
  const n=+((r.headers.get('content-range')||'').split('/')[1]);if(!Number.isFinite(n))return;
  S.totCat=n;const el=document.getElementById('fx-tot');if(el)el.textContent=(n+(S.movies||[]).length).toLocaleString('pt-BR');
}
function filmesBody(){
  setTimeout(()=>contarTudo().catch(()=>{}));
  const L=S.movies||[],datas=flixDatas().slice(0,8),fila=L.filter(m=>m.status==='fila'),vistos=L.filter(m=>m.status==='visto'),f=S.fxf==='oscar'?'oscar':'filmes';
  const notas=vistos.filter(m=>m.rating),media=notas.length?(notas.reduce((s,m)=>s+m.rating,0)/notas.length).toFixed(1).replace('.',','):'—';
  const ses=datas.map((d,i)=>{const m=filmeDe(d),dia=WDL[zdate(d).getDay()].slice(0,3)+' · '+fdm(d);return `<div class="fx-o ${i?'':'px'}"><button class="fx-ob" ${m?`data-zed="filme:${m.id}"`:`data-zsort="${d}"`}><i style="${m&&m.poster?`background-image:url('${TIMG}w185${esc(m.poster)}')`:''}">${m&&m.poster?'':m?'🎬':'🎲'}</i><b>${m?esc(m.title):'Sortear'}</b></button><label class="fx-dt" title="Mudar o dia"><span>${dia} ✎</span><input type="date" data-flixd="${d}" value="${d}" min="${today()}" aria-label="Mudar o dia da sessão"></label><button class="fx-rm" data-flixx="${d}" title="Tirar esta sessão" aria-label="Tirar a sessão de ${fdm(d)}">×</button></div>`}).join('')
    +`<div class="fx-o fx-nova"><label class="fx-dt" title="Marcar sessão em um dia"><i>+</i><b>Nova sessão</b><small>escolha o dia</small><input type="date" data-flixd="" min="${today()}" aria-label="Dia da nova sessão"></label></div>`;
  const oscar=L.filter(doOscar).sort((a,b)=>(a.session_date||'9')<(b.session_date||'9')?-1:1);
  return `<div class="fx">
  <header class="fx-bn"><img class="fx-lg" src="bigoflix.webp" alt="BigoFlix" width="489" height="420"><div class="fx-in"><span>Próximas sessões, fila e o que já foi assistido</span><div class="fx-st"><div><b id="fx-tot">${S.totCat==null?'…':(S.totCat+L.length).toLocaleString('pt-BR')}</b><small>títulos</small></div><div><b>${fila.length}</b><small>na fila</small></div><div><b>${vistos.length}</b><small>assistidos</small></div><div><b>${media}</b><small>nota média</small></div></div><div class="zbar">${S.tmdb&&L.some(m=>!m.poster)?'<button class="btn sm ghost" data-ztmdb="completar">🖼️ Buscar capas que faltam</button>':''}<button class="btn sm" data-zadd="filme">+ Filme / série / anime</button></div></div></header>
  ${S.tmdb?'':`<div class="fx-k"><b>Ligar a busca automática de capas</b><span>Crie uma chave gratuita em <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener">themoviedb.org</a> (uso “Developer”) e cole aqui. Só precisa fazer isso uma vez.</span><input id="tk_in" type="password" autocomplete="off" placeholder="Chave da API"><button class="btn sm" data-ztmdb="chave">Salvar chave</button><div class="err" id="tk_e"></div></div>`}
  <div class="fx-top"><div class="fx-os">${ses}</div>${oscarCaixa(L)}</div>
  ${fxExtras(L,datas)}
  <div class="fx-tb">${[['filmes','Filmes',''],['oscar','🏆 Oscar',oscar.length]].map(([k,n,q])=>`<button class="${f===k?'on':''}" data-zfxf="${k}">${n} <span>${q}</span></button>`).join('')}<button class="fx-bm ${S.fxm?'ab':''}" data-zfxm="1" aria-expanded="${!!S.fxm}">🏅 Medalhas <span>${(fxMedalhas(L).match(/fx-md ok/g)||[]).length}/7</span></button></div>
  ${S.fxm?`<div class="fx-ms">${fxMedalhas(L)}</div>`:''}
  ${f==='filmes'?catBody():oscar.length?`<div class="fx-g">${oscar.map(filmeCard).join('')}</div>`:'<div class="emp">Nada aqui ainda.</div>'}
  <p class="fx-c">Capas e informações: <a href="https://www.themoviedb.org" target="_blank" rel="noopener">TMDB</a> (este app usa a API do TMDB, mas não é endossado nem certificado por ele). Onde assistir: JustWatch.</p></div>`;
}
const flixEventos=d=>S.events.filter(e=>/bigoflix/i.test(e.title)&&e.ev_date===d);
async function mudarSessao(de,para){
  if(!para||para===de||para<today())return;
  if(flixDatas().includes(para)){alert('Já existe uma sessão em '+fdm(para)+'.');return vredraw()}
  const h={Prefer:'return=minimal'};
  if(de){
    for(const e of flixEventos(de))await api('/rest/v1/events?id=eq.'+e.id,{m:'PATCH',b:{ev_date:para},h});
    await api('/rest/v1/movies?session_date=eq.'+de,{m:'PATCH',b:{session_date:para},h});
  }else await api('/rest/v1/events',{m:'POST',b:{title:'BIGOFLIX (noite de filme)',ev_date:para,ev_time:'20:00',kind:'live'},h});
  await refreshAll();
}
async function tirarSessao(d){
  if(!confirm('Tirar a sessão de '+fdm(d)+'? O filme volta para a fila.'))return;
  const h={Prefer:'return=minimal'};
  for(const e of flixEventos(d))await api('/rest/v1/events?id=eq.'+e.id,{m:'DELETE',h});
  await api('/rest/v1/movies?session_date=eq.'+d,{m:'PATCH',b:{session_date:null},h});
  await devolverAoCatalogo();
  await refreshAll();
}
document.addEventListener('click',e=>{
  const i=e.target.closest('[data-flixd]');if(i){try{i.showPicker()}catch(x){}return}
  const x=e.target.closest('[data-flixx]');if(x)tirarSessao(x.dataset.flixx).catch(err=>alert(err.message));
});
document.addEventListener('change',e=>{const i=e.target.closest('[data-flixd]');if(i)mudarSessao(i.dataset.flixd,i.value).catch(err=>alert(err.message))});
const so3=()=>{try{return localStorage.getItem('tj_so3')!=='0'}catch(e){return true}};
const CLIMAS=[['terror','👻 Terror',m=>/terror/i.test(m.genre||'')],['suspense','🔪 Suspense',m=>/thriller|mist[eé]rio|suspense|crime/i.test(m.genre||'')],['fim','☄️ Fim do mundo',m=>/fic|a[cç][aã]o|aventura/i.test(m.genre||'')],['jogo','🎮 De jogo',m=>/jogo/i.test(m.notes||'')],['','🎲 Surpresa',()=>true]];
/* O sorteio também puxa do catálogo, só filme bem avaliado (nota 6,5+ com 300+ votos). O que sair da sessão volta para o catálogo */
const DO_CAT='Sorteado do catálogo';
const comCat=()=>{try{return localStorage.getItem('tj_cat')!=='0'}catch(e){return true}};
const GEN_CLIMA={terror:['Terror'],suspense:['Thriller','Mistério','Crime'],fim:['Ficção','Ação','Aventura'],'':[]};
async function sortearCatalogo(clima){
  const g=GEN_CLIMA[clima||''];if(!g||!comCat())return null;
  const q='&status=eq.catalogo&vote=gte.6.5&votes=gte.300&genre=not.ilike.'+encodeURIComponent('*Document*')+(g.length?'&or=('+g.map(x=>'genre.ilike.'+encodeURIComponent('*'+x+'*')).join(',')+')':'');
  const r=await fetch(SB+'/rest/v1/movies?select=id'+q,{method:'HEAD',headers:{apikey:KEY,Authorization:'Bearer '+S.tok,Prefer:'count=exact'}});
  const n=+((r.headers.get('content-range')||'').split('/')[1]||0);if(!n)return null;
  return (await api('/rest/v1/movies?select=*'+q+'&order=id&limit=1&offset='+Math.floor(Math.random()*n)))[0]||null;
}
const devolverAoCatalogo=()=>api('/rest/v1/movies?status=eq.fila&session_date=is.null&notes=eq.'+encodeURIComponent(DO_CAT),{m:'PATCH',b:{status:'catalogo',notes:null},h:{Prefer:'return=minimal'}});
async function sortearSessao(d,clima){
  if(!d){alert('Todas as sessões já têm filme. Crie uma nova sessão.');return}
  const c=CLIMAS.find(x=>x[0]===(clima||''))||CLIMAS[4];
  const f=S.movies.filter(m=>m.status==='fila'&&!(m.session_date>=today())&&c[2](m)&&(!so3()||/prime|hbo|disney/i.test(m.streaming||'')));
  /* metade das vezes vem da sua fila, metade do catálogo */
  const doCat=!f.length||Math.random()<.5?await sortearCatalogo(clima):null;
  if(!doCat&&!f.length){alert(so3()?'Nenhum título desse clima no Prime, HBO ou Disney. Desmarque o filtro ou busque as capas.':'Nenhum título desse clima na fila.');return}
  const m=doCat||f[Math.floor(Math.random()*f.length)],h={Prefer:'return=minimal'};
  await api('/rest/v1/movies?session_date=eq.'+d,{m:'PATCH',b:{session_date:null},h});
  await api('/rest/v1/movies?id=eq.'+m.id,{m:'PATCH',b:doCat?{session_date:d,status:'fila',notes:DO_CAT}:{session_date:d},h});
  await devolverAoCatalogo();
  await refreshAll();
}
function fxExtras(L,datas){
  const d=datas[0],m=d?filmeDe(d):null,n=d?dayDiff(d):0,livre=datas.find(x=>!filmeDe(x));
  const vistos=L.filter(x=>x.status==='visto').slice(-8).reverse();
  const ingresso=`<article class="fx-c3 fx-ing"><h4>Próximo ingresso</h4>${d?`<div class="fx-tk">${m&&m.poster?`<img src="${TIMG}w185${esc(m.poster)}" alt="">`:'<i>🎟️</i>'}<div><b>${m?esc(m.title):'Filme a sortear'}</b><small>${fdm(d)} · ${n===0?'é hoje':n===1?'amanhã':'em '+n+' dias'}</small>${m?`<small>${[m.runtime?m.runtime+' min':'',m.streaming].filter(Boolean).map(esc).join(' · ')}</small><p>${esc(m.overview||'')}</p><button class="btn sm fx-capa" data-capa="${m.id}">🖼️ Capa do Discord</button>`:''}</div></div>`:'<p>Nenhuma sessão marcada.</p>'}</article>`;
  const clima=`<article class="fx-c3"><h4>Qual o clima?</h4><p>${livre?'Sorteia o filme da sessão de '+fdm(livre)+'.':d?'Troca o filme da sessão de '+fdm(d)+'.':'Crie uma sessão primeiro.'}</p><div class="fx-cl">${CLIMAS.map(([k,r])=>`<button data-clima="${k}" data-dia="${livre||d||''}">${r}</button>`).join('')}</div><label class="fx-so"><input type="checkbox" data-so3 ${so3()?'checked':''}> Só Prime, HBO e Disney</label><label class="fx-so"><input type="checkbox" data-comcat ${comCat()?'checked':''}> Surpresas do catálogo</label></article>`;
  const canhotos=`<article class="fx-c3"><h4>Canhotos guardados</h4>${vistos.length?`<div class="fx-cn">${vistos.map(x=>`<button data-zed="filme:${x.id}"><b>${esc(x.title)}</b><small>${x.rating?'★'.repeat(x.rating):'sem nota'}</small></button>`).join('')}</div>`:'<p>Cada filme assistido vira um canhoto aqui, com a sua nota. O primeiro sai depois da próxima sessão.</p>'}</article>`;
  return `<div class="fx-3">${ingresso}${clima}${canhotos}</div>`;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-clima]');if(b)sortearSessao(b.dataset.dia,b.dataset.clima).catch(err=>alert(err.message))});
document.addEventListener('change',e=>{const c=e.target.closest('[data-comcat]');if(c)try{localStorage.setItem('tj_cat',c.checked?'1':'0')}catch(x){}});
document.addEventListener('change',e=>{const c=e.target.closest('[data-so3]');if(c)try{localStorage.setItem('tj_so3',c.checked?'1':'0')}catch(x){}});
async function marcarSessao(d,id){
  if(d)await api('/rest/v1/movies?session_date=eq.'+d+(id?'&id=neq.'+id:''),{m:'PATCH',b:{session_date:null},h:{Prefer:'return=minimal'}});
}
function filmeForm(id){
  const m=id?catAchar(id):null,v=m||{kind:'filme',status:'fila'};
  const datas=[...new Set([v.session_date,...flixDatas()].filter(Boolean))].sort();
  const op=(o,c)=>Object.entries(o).map(([k,l])=>`<option value="${k}" ${String(c??'')===k?'selected':''}>${l}</option>`).join('');
  openForm(`<div class="mh"><h4>${m?'Editar título':'Novo título'}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <label>Nome</label><div class="fx-n"><input id="fm_t" value="${esc(v.title||'')}" autofocus>${S.tmdb?'<button class="btn sm" id="fm_b" type="button">🔎 Buscar</button>':''}</div>
  <div id="fm_r"></div><div class="fx-i" id="fm_i"></div>
  <div class="row2"><div><label>Tipo</label><select id="fm_k">${op({filme:'Filme',serie:'Série',anime:'Anime'},v.kind)}</select></div><div><label>Ano</label><input id="fm_y" inputmode="numeric" value="${v.year||''}"></div></div>
  <div class="row2"><div><label>Gênero</label><input id="fm_g" value="${esc(v.genre||'')}" placeholder="Terror, comédia, ação…"></div><div><label>Onde assistir</label><input id="fm_s" value="${esc(v.streaming||'')}" placeholder="Prime, Max, Disney+"></div></div>
  <div class="row2"><div><label>Sessão do BIGOFLIX</label><select id="fm_d"><option value="">Sem data</option>${datas.map(d=>`<option value="${d}" ${v.session_date===d?'selected':''}>${fdm(d)}/${d.slice(0,4)}</option>`).join('')}</select></div><div><label>Quem indicou</label><input id="fm_q" value="${esc(v.suggested_by||'')}" placeholder="@ do bigodinho"></div></div>
  <div class="row2"><div><label>Situação</label><select id="fm_st">${op(v.status==='catalogo'?{catalogo:'Só no catálogo',fila:'Na fila',visto:'Já assistido'}:{fila:'Na fila',visto:'Já assistido'},v.status)}</select></div><div><label>Nota</label><select id="fm_n">${op({'':'—',1:'★',2:'★★',3:'★★★',4:'★★★★',5:'★★★★★'},v.rating||'')}</select></div></div>
  <label class="fx-so"><input type="checkbox" id="fm_o" ${doOscar(v)?'checked':''}> Filme do Oscar 2027</label>
  <div class="err" id="fm_e"></div><div class="acts">${m?`<button class="btn danger" id="fm_x" style="margin-right:auto">Apagar</button>`:''}<button class="btn ghost" data-close="1">Cancelar</button>${m?`<button class="btn ghost" type="button" data-capa="${m.id}">🖼️ Capa do Discord</button>`:''}<button class="btn" id="fm_ok">Salvar</button></div></div>`);
  const ex={poster:v.poster||null,overview:v.overview||null,runtime:v.runtime||null,tmdb_id:v.tmdb_id||null};
  const info=()=>{$('#fm_i').innerHTML=ex.poster||ex.overview?`${ex.poster?`<img src="${TIMG}w154${esc(ex.poster)}" alt="">`:''}<p>${ex.runtime?`<b>${ex.runtime} min</b><br>`:''}${esc(ex.overview||'')}</p>`:''};info();
  if(S.tmdb&&ex.tmdb_id&&!ex.runtime&&v.status==='catalogo')tmdbInfo({id:ex.tmdb_id,media_type:'movie'}).then(i=>{ex.runtime=i.runtime;if($('#fm_i'))info()}).catch(()=>{});
  if(S.tmdb){
    let achados=[];
    const buscar=async()=>{const q=$('#fm_t').value.trim(),r=$('#fm_r');if(!q)return;r.textContent='Buscando…';
      try{achados=await tmdbBusca(q);r.innerHTML=achados.length?`<div class="fx-r">${achados.map((x,i)=>`<button type="button" data-i="${i}">${x.poster_path?`<img src="${TIMG}w92${esc(x.poster_path)}" alt="">`:'<i></i>'}<span>${esc(x.title||x.name)}<small>${(x.release_date||x.first_air_date||'').slice(0,4)} · ${x.media_type==='tv'?'série':'filme'}</small></span></button>`).join('')}</div>`:'Nada encontrado.'}catch(e){r.textContent=e.message}};
    $('#fm_b').onclick=buscar;
    $('#fm_t').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();buscar()}};
    $('#fm_r').onclick=async e=>{const b=e.target.closest('[data-i]');if(!b)return;e.stopPropagation();
      try{const i=await tmdbInfo(achados[+b.dataset.i]);$('#fm_t').value=i.title;$('#fm_k').value=i.kind;$('#fm_y').value=i.year||'';$('#fm_g').value=i.genre||'';$('#fm_s').value=i.streaming||'';
        Object.assign(ex,{poster:i.poster,overview:i.overview,runtime:i.runtime,tmdb_id:i.tmdb_id});$('#fm_r').innerHTML='';info()}catch(err){$('#fm_r').textContent=err.message}};
  }
  $('#fm_ok').onclick=async()=>{
    const t=$('#fm_t').value.trim(),y=parseInt($('#fm_y').value,10),txt=i=>$(i).value.trim()||null,d=$('#fm_d').value||null;
    if(!t){$('#fm_e').textContent='Escreva o nome.';return}
    const osc=$('#fm_o').checked,notes=osc?(doOscar(v)?v.notes:[v.notes,'Oscar 2027'].filter(Boolean).join('\n')):(v.notes||'').replace(/^.*oscar.*$/gim,'').trim()||null;
    try{await marcarSessao(d,id);await zsave('movies',id,{title:t,kind:$('#fm_k').value,year:y||null,genre:txt('#fm_g'),streaming:txt('#fm_s'),session_date:d,suggested_by:txt('#fm_q'),status:d&&$('#fm_st').value==='catalogo'?'fila':$('#fm_st').value,rating:+$('#fm_n').value||null,notes,...ex})}catch(e){$('#fm_e').textContent=e.message}
  };
  if(m)$('#fm_x').onclick=()=>zdelete('movies',id,'Apagar "'+m.title+'"?');
}
(function(){const s=document.createElement('style');s.textContent=`
.fx-n{display:flex;gap:8px}.fx-n input{flex:1}
.fx-r{display:grid;gap:4px;max-height:260px;overflow:auto;margin:8px 0}.fx-r button{display:flex;gap:10px;align-items:center;text-align:left;padding:6px;border:1px solid var(--line);border-radius:10px}.fx-r button:hover{border-color:var(--ember)}.fx-r img,.fx-r i{width:36px;height:54px;object-fit:cover;border-radius:5px;background:var(--s2);flex:none}.fx-r small{display:block;color:var(--tx3);font-size:12px}
.fx-i:not(:empty){display:flex;gap:12px;margin:8px 0}.fx-i img{width:80px;height:120px;object-fit:cover;border-radius:8px}.fx-i p{margin:0;font-size:12.5px;color:var(--tx3);max-height:120px;overflow:auto}
.fx-k{display:grid;gap:8px;max-width:520px;background:var(--s2);border:1px dashed var(--ember);border-radius:14px;padding:14px 16px;margin-bottom:12px}.fx-k span{font-size:13px;color:var(--tx3)}.fx-k .btn{justify-self:start}
.fx-c{font-size:11px;color:var(--tx3);margin:18px 0 0}.fx-k a,.fx-c a{color:inherit}
.fx-s{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.fx-t{background:var(--s2);border:1px solid var(--line);border-top:3px solid var(--ember);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;align-items:flex-start;min-height:104px}
.fx-t small{font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:var(--tx3)}.fx-t b{font-size:16px}.fx-t b[data-zed]{cursor:pointer}.fx-t span{font-size:12px;color:var(--tx3)}
.fx{width:100%}
.fx-bn{display:flex;align-items:center;gap:28px;min-height:250px;padding:20px 28px;margin-bottom:16px;border-radius:18px;border:1px solid var(--line);background:#150e0a url('fundo/cinema-forja.webp?v=2') right center/cover no-repeat;color:#f1ece2}
.fx-lg{display:block;height:200px;width:auto;flex:none;filter:drop-shadow(0 10px 20px #000a)}
.fx-in{display:grid;gap:14px;justify-items:start}.fx-in>span{font-size:13px;color:#c9c3b8}.fx-in .fx-st small{color:#aba596}.fx-in .zbar{margin:0}
@media(max-width:720px){.fx-bn{flex-direction:column;align-items:flex-start;gap:12px;padding:16px}.fx-lg{height:130px}}
.fx-h{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:16px}
.fx-st{display:flex;gap:30px}.fx-st b{display:block;font-size:26px;font-weight:600;line-height:1.1}.fx-st small{font-size:12px;color:var(--tx3)}
.fx-top{display:flex;gap:12px;margin-bottom:12px;align-items:stretch}.fx-os{display:flex;gap:18px;overflow-x:auto;padding:16px 16px 12px;flex:1;min-width:0;align-items:center;background:var(--s1);border:1px solid var(--line);border-radius:16px}.fx-os>.fx-o{margin:0}
.fx-osc{width:340px;flex:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:14px 16px;border-radius:16px;border:1px solid #cfae7866;background:radial-gradient(120% 90% at 50% 0,#cfae7824,#0000 70%),var(--s1)}.fx-osc h4{font-size:12px;text-transform:uppercase;letter-spacing:.2em;color:#cfae78}
.fx-cd{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}.fx-cd div{display:grid;justify-items:center;padding:8px 0 6px;border-radius:10px;background:var(--s2);border:1px solid var(--line)}.fx-cd b{font-size:28px;line-height:1.1;font-weight:600;font-variant-numeric:tabular-nums}.fx-cd small{font-size:10px;text-transform:uppercase;letter-spacing:.12em;color:var(--tx3)}
.fx-osc p{margin:0;font-size:12px;color:var(--tx3)}.fx-osc button{font-size:12px;color:#cfae78;padding:2px 8px}.fx-osc button:hover{text-decoration:underline}
@media(max-width:1100px){.fx-top{flex-direction:column}.fx-osc{width:auto}}
.fx-o{width:96px;flex:none;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px}.fx-o{position:relative}.fx-ob{display:flex;flex-direction:column;align-items:center;gap:3px;width:100%;text-align:center}
.fx-dt{position:relative;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;margin:0;text-transform:none;letter-spacing:0}.fx-dt span{white-space:nowrap;font-size:11px;color:var(--tx3);padding:2px 6px;border-radius:6px}.fx-dt:hover span{background:var(--s2);color:var(--ember)}
.fx-dt input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;padding:0;border:0}
.fx-rm{position:absolute;top:0;right:4px;width:20px;height:20px;border-radius:50%;background:var(--s2);border:1px solid var(--line2);color:var(--tx2);font-size:13px;line-height:1;opacity:0}.fx-o:hover .fx-rm,.fx-rm:focus-visible{opacity:1}@media(hover:none){.fx-rm{opacity:1}}
.fx-nova i{border-style:dashed}.fx-nova b{color:var(--tx)}.fx-nova small{white-space:nowrap}
.fx-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:4px 0 14px}@media(max-width:900px){.fx-3{grid-template-columns:1fr}}
.fx-c3{background:var(--s1);border:1px solid var(--line);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}.fx-c3 h4{font-size:15px}.fx-c3 p{font-size:12.5px;color:var(--tx3);margin:0}
.fx-ing{border-style:dashed;border-color:#d98e5588}.fx-tk{display:flex;gap:12px}.fx-tk img{width:74px;border-radius:8px;align-self:flex-start}.fx-tk i{font-style:normal;font-size:34px}.fx-tk div{display:grid;gap:3px;align-content:start;min-width:0}.fx-tk small{font-size:11.5px;color:var(--tx3)}.fx-tk p{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.fx-cl{display:flex;flex-wrap:wrap;gap:8px}.fx-cl button{padding:8px 12px;border-radius:10px;background:var(--s2);border:1px solid var(--line2);font-size:13px}.fx-cl button:hover{border-color:var(--ember)}
.fx-so{display:flex;align-items:center;gap:8px;margin:0;font-size:12px;color:var(--tx2);text-transform:none;letter-spacing:0;font-weight:400}.fx-so input{width:auto;margin:0}
.fx-cn{display:flex;flex-wrap:wrap;gap:8px}.fx-cn button{display:grid;text-align:left;padding:7px 12px;border-left:3px dashed var(--ember);background:var(--s2);border-radius:6px}.fx-cn b{font-size:12px}.fx-cn small{font-size:11px;color:#f0b27f}.fx-o i{width:82px;height:82px;border-radius:50%;background:var(--s2) center/cover;border:2px solid var(--line2);box-shadow:inset 0 0 0 3px var(--bg);display:grid;place-items:center;font-style:normal;font-size:26px}
.fx-o.px i{border:3px solid var(--ember)}.fx-o:hover i{border-color:var(--ember)}.fx-o b{font-size:12px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fx-o small{font-size:11px;color:var(--tx3)}
.fx-ms{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:8px;margin-bottom:14px}
.fx-md{display:grid;grid-template-columns:auto 1fr;column-gap:9px;align-items:center;background:var(--s2);border:1px solid var(--line);border-radius:12px;padding:8px 10px}.fx-md i{grid-row:span 2;font-style:normal;font-size:22px;filter:grayscale(1);opacity:.4}.fx-md b{font-size:12.5px}.fx-md small{font-size:10.5px;color:var(--tx3);line-height:1.25}
.fx-md.ok{border-color:#cfae7888}.fx-md.ok i{filter:none;opacity:1}
.fx-tb{display:flex;justify-content:center;gap:34px;border-top:1px solid var(--line);margin-bottom:10px}.fx-tb button{padding:10px 2px 8px;font-size:12px;text-transform:uppercase;letter-spacing:.09em;color:var(--tx3);border-top:2px solid transparent;margin-top:-1px}.fx-tb button.on{color:var(--tx);border-top-color:var(--ember)}.fx-tb span{opacity:.6}.fx-tb .fx-bm{color:#cfae78}.fx-tb .fx-bm.ab{color:var(--tx)}
.fx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:4px}
.fx-cat{display:grid;gap:10px}.fx-cat-t{display:flex;gap:8px}.fx-cat-t input{flex:1;min-width:0}.fx-cat-t select{width:auto}.fx-src{display:flex;flex-wrap:wrap;gap:6px;margin-left:auto}
.fx-chips{display:flex;flex-wrap:wrap;gap:6px}.fx-chips button{padding:5px 12px;border-radius:99px;border:1px solid var(--line);font-size:12.5px;color:var(--tx3)}.fx-chips.s button{font-weight:600;padding:7px 16px}.fx-chips button.on{background:#d98e55;border-color:#d98e55;color:#17130f}
.fx-cat-n{margin:4px 0 8px;font-size:12px;color:var(--tx3)}.fx-cat-m{display:block;margin:14px auto 0}
.fx-p{position:relative;aspect-ratio:2/3;overflow:hidden;color:#e8eaed;display:flex;align-items:flex-end;text-align:left}
.fx-p>span{width:100%;padding:28px 10px 10px;background:linear-gradient(#0000,#0d0e10f2 55%);opacity:0;transition:opacity .15s}.fx-p:hover>span,.fx-p:focus-visible>span,.fx-p.nc>span{opacity:1}
.fx-p b{display:block;font-size:14px;line-height:1.2}.fx-p small{font-size:11.5px;opacity:.75}
.fx-p em{position:absolute;top:8px;right:8px;font-style:normal;font-size:11.5px;font-weight:600;padding:2px 8px;border-radius:99px;background:#101215dd;color:#cfae78}.fx-p em.s{background:#d98e55;color:#17130f}
.fx-p em.sai{top:auto;right:auto;left:8px;bottom:8px;z-index:1;background:#b3392f;color:#fff}
.fx-p:hover em.sai,.fx-p:focus-visible em.sai{opacity:0}
`;document.head.appendChild(s)})();

/* ---------- Home "Meu dia" ---------- */
/* fundo do banner: uma imagem por período (pasta fundo/) */
const fundoHora=(h=new Date().getHours())=>h<5||h>=19?'noite':h<12?'manha':h<17?'tarde':'entardecer';
const fundoUrl=()=>`url('fundo/${fundoHora()}.webp?v=2')`;
setInterval(()=>{const b=document.querySelector('.md-b');if(b)b.style.backgroundImage=fundoUrl()},60000);
/* mimos: enfeite pequeno nos dias especiais da régua da semana */
const MIMO={
  bolo:'<rect x="4" y="15" width="22" height="11" rx="2.5" fill="#d9899f"/><path d="M4 18q2.75 4 5.5 0t5.5 0 5.5 0 5.5 0v-1c0-1.5-1-2.5-2.5-2.5h-17C5 14.500 4 15.500 4 17z" fill="#ece3d0"/><path d="M15 8v6" stroke="#cfae78" stroke-width="2.6"/><path d="M15 2c3 3 2 5 0 5s-3-2 0-5z" fill="#d98e55"/><rect x="2" y="26" width="26" height="2.5" rx="1.2" fill="#8a5a36"/>',
  natal:'<path d="M5 21C6 11 12 5 21 6c4 1 6 5 6 10l-4-3c-1 3-1 5 0 8z" fill="#b5493f"/><rect x="3" y="20" width="22" height="5" rx="2.5" fill="#ece3d0"/><circle cx="27" cy="17" r="3" fill="#ece3d0"/>',
  ceia:'<path d="M15 3l7 9h-4l6 8h-5l5 6H6l5-6H6l6-8H8z" fill="#7f9a63"/><rect x="13" y="26" width="4" height="3" fill="#8a5a36"/><circle cx="15" cy="4" r="2.4" fill="#cfae78"/>',
  niver:'<path d="M15 5l9 21H6z" fill="#d98e55"/><path d="M11 15l9 2M9 21l13 3" stroke="#ece3d0" stroke-width="2.4"/><circle cx="15" cy="5" r="3.2" fill="#cfae78"/>',
  fogos:'<g stroke="#cfae78" stroke-width="2.2" stroke-linecap="round"><path d="M13 4v5M13 17v5M4 13h5M17 13h5M7 7l3 3M16 16l3 3M19 7l-3 3M10 16l-3 3"/></g><g stroke="#d98e55" stroke-width="1.8" stroke-linecap="round"><path d="M24 20v3M24 27v2M19 25h3M26 25h3"/></g>',
  abobora:'<ellipse cx="15" cy="18" rx="12" ry="9.5" fill="#c9732f"/><path d="M15 9c0-3 1-5 4-5" stroke="#7f9a63" stroke-width="2.6" fill="none"/><path d="M9 16l3-3 2 4zM21 16l-3-3-2 4zM9 21q6 5 12 0l-3 1-3-1-3 1z" fill="#2a1a10"/>',
  ovo:'<path d="M15 3c6 0 10 10 10 16a10 9 0 01-20 0C5 13 9 3 15 3z" fill="#cfae78"/><path d="M6 17l4-3 5 4 5-4 4 3" stroke="#8a5a36" stroke-width="2" fill="none"/>',
  coracao:'<path d="M15 26C6 20 3 15 4 10c1-6 9-7 11-1 2-6 10-5 11 1 1 5-2 10-11 16z" fill="#b5493f"/>',
  festa:'<path d="M2 7q13 7 26 0" stroke="#ece3d0" stroke-width="1.4" fill="none"/><path d="M4 8l6 2-4 7zM12 11h7l-3.5 8zM20 10l6-2-2 9z" fill="#d98e55"/>',
  gato:'<path d="M5 4l6 5h8l6-5v13a10 9 0 01-20 0z" fill="#d98e55"/><circle cx="11" cy="16" r="1.6" fill="#1c1d24"/><circle cx="19" cy="16" r="1.6" fill="#1c1d24"/><path d="M13 20l2 2 2-2" stroke="#1c1d24" stroke-width="1.4" fill="none"/>',
  controle:'<path d="M8 9h14c5 0 7 15 3 15-3 0-4-5-6-5h-8c-2 0-3 5-6 5-4 0-2-15 3-15z" fill="#9aa3b5"/><path d="M10 12v6M7 15h6" stroke="#1c1d24" stroke-width="2"/><circle cx="21" cy="15" r="2" fill="#1c1d24"/>',
  presente:'<rect x="5" y="12" width="20" height="14" rx="2" fill="#7f9a63"/><rect x="3" y="9" width="24" height="5" rx="1.5" fill="#93ad76"/><path d="M15 9v17" stroke="#cfae78" stroke-width="3.4"/><path d="M15 9c-8 1-8-8 0 0 8-8 8 1 0 0z" stroke="#cfae78" stroke-width="2" fill="none"/>',
  etiqueta:'<path d="M4 4h11l12 12-11 11L4 15z" fill="#cfae78"/><circle cx="10" cy="10" r="2.4" fill="#1c1d24"/>',
};
function mimoDe(iso){
  const [y,m,d]=iso.split('-').map(Number),md=iso.slice(5),dt=zdate(iso),sem=dt.getDay();
  /* Páscoa (algoritmo gregoriano) */
  const a=y%19,b=y/100|0,c=y%100,h=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-h-c%4)%7,n=(a+11*h+22*l)/451|0,t=h+l-7*n+114;
  const pascoa=new Date(y,(t/31|0)-1,t%31+1,12),dp=Math.round((dt-pascoa)/864e5);
  const fixo={'01-01':['fogos','Ano Novo'],'02-17':['gato','Dia do Gato (dá um carinho no Paçoca)'],'06-12':['coracao','Dia dos Namorados'],'06-24':['festa','São João'],'07-20':['presente','Dia do Amigo'],'08-29':['controle','Dia do Gamer'],'10-12':['presente','Dia das Crianças'],'10-31':['abobora','Halloween'],'12-24':['ceia','Véspera de Natal'],'12-25':['natal','Natal'],'12-26':['niver','Seu aniversário'],'12-31':['fogos','Réveillon']}[md];
  if(fixo)return fixo;
  if(dp===0)return ['ovo','Páscoa'];
  if(dp===-47)return ['festa','Carnaval'];
  if(sem===0&&d>=8&&d<=14&&m===5)return ['coracao','Dia das Mães'];
  if(sem===0&&d>=8&&d<=14&&m===8)return ['presente','Dia dos Pais'];
  if(sem===5&&d>=23&&m===11)return ['etiqueta','Black Friday (bom dia para divulgar ofertas)'];
  return null;
}
/* "Já se pagou?": o que entra para a marca quita as despesas do canal, uma fase por vez.
   Lista na tabela settings (chave payback): {desde:'AAAA-MM-DD', itens:[{n,v}]} */
function paybackCalc(){
  const P=S.payback;if(!P)return null;
  let caixa=sum(S.tx.filter(t=>t.scope==='marca'&&t.type==='entrada'&&t.status==='pago'&&t.tx_date>=P.desde&&!isXfer(t)&&t.category!=='Estorno'));
  const itens=P.itens.map(i=>{const pg=Math.min(i.v,caixa);caixa-=pg;return{...i,total:i.v,pg,ok:i.v-pg<=0.005}});
  return{itens,tot:itens.reduce((a,i)=>a+i.total,0),pago:itens.reduce((a,i)=>a+i.pg,0),atual:itens.findIndex(i=>!i.ok)};
}
/* cofrinho do Meu dia: enche com a fase atual, o Paçoca cochila na tampa */
function cofrinho(){
  const C=paybackCalc();if(!C)return '<div class="emp">Nenhuma conquista na lista ainda.</div>';
  const f=C.itens[C.atual],p=f?(S.hide?0:f.pg/f.total):1,nome=i=>esc(i.n.replace(/ \(.*/,''));
  /* moedas empilhadas até o nível (de baixo para cima) */
  let moedas='';const n=Math.round(p*42);
  for(let k=0;k<n;k++){const l=k/6|0,x=25+(k%6)*14+(l%2?5:0),y=150-l*13;moedas+=`<ellipse cx="${x}" cy="${y}" rx="9" ry="6.5" fill="${k%3?'#cfae78':'#d9bd8b'}" stroke="#8a6a3c" stroke-width="1.2"/>`}
  const vidro='M28 62h64c0 8 14 12 14 28v54c0 10-8 16-18 16H32c-10 0-18-6-18-16V90c0-16 14-20 14-28z';
  const pote=`<svg class="cof-p" viewBox="0 0 120 164" aria-hidden="true"><path d="${vidro}" fill="#ffffff0d"/><clipPath id="cofc"><path d="${vidro}"/></clipPath><g clip-path="url(#cofc)">${moedas}</g><path d="${vidro}" fill="none" stroke="#9aa3b5" stroke-width="2.5"/><path d="M23 94v42" stroke="#fff" stroke-opacity=".25" stroke-width="3.5" stroke-linecap="round"/><rect x="24" y="52" width="72" height="12" rx="4" fill="#8a5a36"/>
  <path d="M34 52c0-17 14-22 30-20 14 1 23 9 23 20z" fill="#d98e55"/><path d="M36 42l-1-18 12 9 9 0 10-9v19c-2 11-28 12-30-1z" fill="#d98e55"/><path d="M42 40q3 3 6 0M56 40q3 3 6 0" stroke="#3a2414" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M50 45l2 2 2-2" stroke="#3a2414" stroke-width="1.4" fill="none"/><path d="M85 50c12 0 13-9 9-13" stroke="#d98e55" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`;
  const frase=!f?'Tudo conquistado. O canal se pagou!':C.pago<=0?'O cofrinho está esperando a primeira moeda.':p<.5?'Cada moeda conta. Já começou!':'Falta pouquinho, bora!';
  return `<div class="cof">${pote}<div class="cof-t">${f?`<small>Próxima conquista</small><b>${nome(f)}</b><span>faltam ${brl(f.total-f.pg)}</span>`:''}<p>${frase}</p><div class="cof-s">${C.itens.map((i,k)=>`<u class="${i.ok?'ok':k===C.atual?'on':''}" title="${nome(i)}">${i.ok?'✓':'★'}</u>`).join('')}</div></div></div>`;
}
/* horta do mês: cresce com o que sobra; quando falta, é época de regar (a planta nunca murcha) */
function horta(m){
  const dif=m.e-m.s,r=m.e>0?dif/m.e:0,f=dif<0||(!m.e&&!m.s)?0:r<.05?1:r<.15?2:3;
  const folha=(x,y,a,t=1)=>`<path d="M0 0C6-11 20-11 26-2C18 7 6 7 0 0z" fill="#7f9a63" transform="translate(${x} ${y}) rotate(${a}) scale(${t})"/>`;
  const caule=h=>`<path d="M60 92V${92-h}" stroke="#93ad76" stroke-width="4" stroke-linecap="round"/>`;
  const planta=[
    caule(16)+folha(60,78,-30,.6)+folha(60,78,-150,.6)+'<g fill="#7fa7c9"><path d="M88 46q6 9 0 12q-6-3 0-12z"/><path d="M76 58q5 8 0 10q-5-2 0-10z"/></g><path d="M92 20h20v18H92zM92 24L78 36" stroke="#9aa3b5" stroke-width="4" fill="#9aa3b5" stroke-linejoin="round"/>',
    caule(30)+folha(60,66,-25)+folha(60,72,-155),
    caule(52)+folha(60,48,-30)+folha(60,58,-150)+folha(60,70,-15,1.2)+folha(60,78,-165,1.2),
    caule(62)+folha(60,44,-30)+folha(60,54,-150)+folha(60,68,-12,1.2)+folha(60,76,-168,1.2)+'<g fill="#b5493f"><circle cx="42" cy="66" r="7"/><circle cx="80" cy="56" r="7"/><circle cx="70" cy="80" r="6"/></g><circle cx="60" cy="28" r="8" fill="#cfae78"/>'][f];
  const t=[['Época de regar','Esse mês pediu mais água. A horta se recupera.'],['Brotou!','Já sobrou um pouquinho.'],['Crescendo bonito','Tá sobrando. Segue assim.'],['Dia de colher','Mês farto. Aproveita!']][f];
  return `<div class="cl"><div class="cl-t"><svg viewBox="0 0 120 120" aria-hidden="true">${planta}<path d="M18 90h84l-8 24H26z" fill="#8a5a36"/><rect x="14" y="86" width="92" height="9" rx="3" fill="#a06c44"/></svg><div><b>${t[0]}</b><p>${t[1]}</p></div></div>
  <div class="cl-v"><div><small>Entrou</small><b class="mono">${brl(m.e)}</b></div><div><small>Foi usado</small><b class="mono">${brl(m.s)}</b></div><div><small>${dif>=0?'Sobrou':'Passou'}</small><b class="mono" style="color:${dif>=0?'var(--pos)':'#cfae78'}">${brl(Math.abs(dif))}</b></div></div></div>`;
}
/* frase do dia: troca à meia-noite */
const FRASES=['Hoje não precisa ser tudo. Só uma coisa.','Número não mede o carinho de quem ficou.','Há um detalhe bom neste cômodo.','Um mês de pequenas coisas muda a paisagem.','Bigode em dia, o resto se ajeita.','Ferramenta nova não resolve ideia parada.','O espelho é mais duro que o público.','Faça cópia do que daria dor perder.','Canal pequeno também é casa de alguém.','Encerre agradecendo, mesmo em dia vazio.','O primeiro passo não precisa ser bonito.','Resultado atrasa. Trabalho não se perde.','Seu corpo também está na equipe.','Uma boa pergunta já é meio conteúdo.','Alguém riu por sua causa outro dia.','Planeje pouco, cumpra com folga.','Não compare seu bastidor com o palco dos outros.','Ombro solto, voz melhor.','Faz a versão simples primeiro.','A forja esquenta aos poucos.','Não é preguiça tudo o que é cansaço.','Conta vista assusta menos que conta escondida.','Valorize quem pergunta se você comeu.','Guarde energia para o que você ama.','Escolhe uma tarefa e esquece o resto por agora.','Se a cabeça lotou, esvazie no papel.','Começa pelo que você consegue terminar.','Dá para recomeçar numa terça qualquer.','Pegue um pouco de sol se ele aparecer.','Primeiro o necessário, depois o brilho.','Um elogio seu pode salvar o dia de alguém.','Comemore antes de pensar no próximo.','O Paçoca não se preocupa com métrica. Aprende com ele.','Misture duas coisas que você ama.','Ninguém precisa ver a primeira tentativa.','Guarde o nome de quem voltou.','Cansou? Pare antes de odiar o que gosta.','Cada moeda tem um lugar para ir.','Ligue o modo curioso.','A missão secundária também dá experiência.','Guarda energia para o que você gosta.','Saber parar de enfeitar é talento.','O meio é chato mesmo. Continua.','Conte o que deu errado, alguém se identifica.','Criar é juntar coisas que ainda não se conheciam.','O medo encolhe quando você chega perto.','Fim de semana também serve para nada.','Platina se faz um troféu por vez.','Troque o depois por um horário.','Meça sem se julgar.','Constância é voltar, não é nunca parar.','Travou na fala? Respira e continua.','Brinque com o projeto antes de julgar.','Pode mudar de ideia sem pedir desculpa.','Três prioridades já são muitas. Pegue uma.','Segura o objetivo, um passo de cada vez.','Ainda dá tempo de ser novidade para alguém.','Você aguenta uma tentativa.','A semente não faz barulho.','Jogue algo que você queria jogar.','A referência inspira, sua mão transforma.','Você não precisa saber tudo para começar.','Separe um horário e proteja.','Feito e simples ganha de perfeito e guardado.','A live é sua sala, receba bem.','Hoje dá para fazer alguém sorrir.','Você está mais longe do que estava.','Descansar também faz parte do plano.','Surpreenda a si mesmo de vez em quando.','Se deu medo, faça um ensaio.','Feche o dia deixando um bilhete para amanhã.','Abre o editor. Só abrir já é o primeiro passo.','Quem cria também precisa assistir e rir.','Abre o programa. Só isso já conta.','Junta as migalhas, viram pão.','Come alguma coisa de verdade hoje.','Faça o que você gostaria de assistir.','Coisas boas costumam chegar sem anúncio.','Folga na agenda não é desperdício.','Descansar também faz parte do trabalho.','Janela mental aberta: pense em outra coisa um pouco.','Um rascunho ruim é um rascunho que existe.','Toda coleção começa com uma peça.','Seja gentil com quem está tentando, inclusive você.','Guardar um pouco é um recado para o futuro.','A casa em silêncio tem seu charme.','Siga o plano até ele pedir ajuste.','Tem coisa que só aparece depois de repetir muito.','Você não é a sua lista de tarefas.','Deixa o difícil pronto para começar amanhã.','Seu chat não quer perfeição, quer companhia.','Respirar fundo ainda é de graça.','Meta grande se paga em parcelas de esforço.','Ofereça ajuda em uma coisa pequena.','Olhe para trás só para pegar impulso.','Menos aba aberta, mais uma coisa fechada.','Junte referências, depois esqueça um pouco.','O que dá para fazer com o que você já tem?','Agradeça quem ficou.','Um dia fraco não define a semana.','Nem tudo que é barato vale a pena.','Ria de alguma coisa antes do meio-dia.','Cheque o inventário: você tem mais do que pensa.','O que você adiou pode caber hoje.','Compare preços, não vidas.','Se não der tudo, dá um pedaço.','Pergunte alguma coisa ao chat hoje.','Anote a ideia antes que ela fuja.','Fazer com receio ainda é fazer.','Ano bom se faz de dias comuns.','Explore o mapa, tem coisa escondida.','A vontade gosta de ver movimento.','O primeiro real também abre a conta.','Faltou ontem? Hoje ainda está aqui.','Texto na tela ajuda, sua cara faz o resto.','O limite ajuda a escolher.','Dizer não também libera espaço.','A lista serve você, não o contrário.','Tutorial pulado se aprende apanhando, e vale.','Raiz cresce antes de folha aparecer.','Mostre uma coisa antes de achar que está pronta.','Quem volta aprende o caminho.','Nem toda live precisa ser a melhor.','Guarde a ideia que sobrou, ela volta.','Aprender devagar é aprender.','Deixe tudo à mão antes de começar.','Começa por cinco minutos. Depois você decide.','Uma história sua vale mais que um roteiro perfeito.','Guarde uma coisa boa que o chat disse.','Horta boa se rega sem pressa.','Bebe uma água antes de decidir qualquer coisa.','Escreva a frase feia, depois a bonita.','Confie um pouco em quem você está virando.','Menos abas, mais fôlego.','Ontem não manda em hoje.','Hoje vale experimentar um quadro novo.','Começar torto é melhor que não começar.','Se hoje foi pouco, pouco somado conta.','Tira os olhos da tela por um minuto.','Comece pelo fim e volte.','O dia ainda pode te surpreender.','Se não couber hoje, tem data?','Faz do jeito que dá. Melhora no próximo.','Um lanche no prato, não no teclado.','Só liga a luz e senta. O resto vem.','O hábito carrega nos dias sem ânimo.','Fale consigo como falaria com um amigo.','Antes de comprar, durma uma noite.','Chuva lá fora, projeto aqui dentro.','Uma vitória pequena esquenta o motor.','Você não está atrasado. Está fazendo.','Dia sem render ainda é dia vivido.','O botão de gravar não morde.','Fala com quem está aí, mesmo que seja um só.','Hoje não precisa provar nada.','O cofrinho não tem pressa.','Visite quem mora na mesma casa.','Há coisas que só o tempo arruma. Regue as outras.','Se travar, escreve o texto primeiro e grava depois.','O tédio às vezes entrega a melhor ideia.','Pronto é um lugar aonde se chega andando.','Seu jeito é o que ninguém copia.','Peça ajuda antes de virar um nó.','O equipamento que você tem já faz muito.','Deixe o dia ser um pouco leve.','Chefão se vence estudando o padrão.','Faz o que dá, do jeito que dá, hoje.','Uma despesa a menos é um respiro a mais.','Hoje vale terminar algo antigo.','Um corte bom mora dentro de uma live comum.','Curiosidade abre mais porta que pressa.','Você já passou por dia pior que este.','Não herde a pressa dos outros.','Poção de cura também se chama descanso.','Deixe a primeira versão existir.','Coragem pequena, repetida, vira costume.','Todo canal grande já falou para quase ninguém.','Comunidade se faz lembrando das pessoas.','Tire uma coisa e veja se melhorou.','Errar em público mostra que você tentou.','Risque algo, mesmo que seja pequeno.','A próxima rodada começa do zero.','Obra grande é pilha de tijolo pequeno.','Note o cheiro do café, é de graça.','Não precisa correr, precisa aparecer.','Quem te acha hoje não viu os dias ruins.','Capricho se vê nos cantos.','Pergunta boba economiza uma hora.','Pense no você de amanhã com carinho.','Um vídeo publicado vale mais que dez na cabeça.','Deixe o chat ajudar a decidir.','A noite fica melhor quando algo foi feito.','Cada live é um treino que fica.','Levanta, estica as costas e volta.','Todo mapa começa em branco.','Repare em uma coisa boa agora.','Organize por dez minutos e pare.','Bebe uma água e faz a próxima coisa.','Grave a reação sincera, ela é a melhor.','Escolhe a menor parte e faz agora.','Comparar com ontem basta.','Pausa não apaga o que você fez.','Termine antes de reinventar.','Guarde esta parte boa para depois.','Decidir agora evita pensar dez vezes.','O que você construiu até aqui não some num dia ruim.','Alongar o pescoço custa um minuto.','Hoje pode ser um dia pequeno e bom.','Uma live por vez constrói uma história.','Nem todo pensamento merece resposta.','Use o que já comprou.','Hoje existe uma música que você vai gostar.','Se a ideia apertou, vá caminhar.','Joga um pouco por gosto, sem virar conteúdo.','Reconheça o esforço que ninguém viu.','Se travou, diminui o tamanho da tarefa.','O silêncio do chat não é nota.','Deixe um canto do dia sem cobrança.','Celebre a conta que ficou para trás.','Uma conversa na cozinha também descansa.','Toda fase difícil tem um save.','Alguém vai rir de uma coisa sua hoje.','Faça uma versão que só você faria.','Sem pressa, mas sai do lugar.','Não precisa imitar o canal dos outros.','Mande mensagem para alguém que te faz bem.','Arrume hoje o que custa caro amanhã.','Arrumar a mesa muda o humor.','Salve o jogo: anote onde parou.','Não precisa de plateia para valer.','Anote o gasto antes de esquecer.','Fecha uma aba. Depois outra.','Poste, respire e vá fazer outra coisa.','Copie menos, observe mais.','A vergonha dura menos que o arrependimento.','Seu relógio não é o do vizinho.','Time bom começa não brigando consigo.','Se está bom, pode soltar.','Tremer não impede de continuar.','Devagar também acumula.','Divirta-se primeiro, isso aparece na tela.','Um tema simples bem feito brilha.','O não você já tem, pergunte.','Comece antes de abrir a rede social.','Todo herói já foi nível um.','Persistir inclui mudar o jeito.','Uma cor bonita já melhora a tarde.','Progresso quase nunca parece progresso no dia.','Seja o lugar onde alguém descansa.','O som certo conta metade da história.','A timidez não impede, só pede aquecimento.','Arquivo com nome certo é presente.','Quem aparece de novo já está na frente.','Faça um convite, não uma cobrança.','Amanhã agradece o que você deixar pronto.','Errar de novo, mas um erro novo.','Sono ruim deixa tudo maior do que é.','Invente um motivo para abrir o caderno.','Tem café, tem gato, já é algum começo.','Uma coisa no lugar chama outra.','Devagar, mas no seu caminho.','Menos roteiro na cabeça, um bilhete na mesa.','Você não precisa de vontade para começar, ela chega no meio.','Não desmonte o que está quase funcionando.','Você pode ir com calma e ainda ir.','Anote quanto entrou, mesmo que pouco.','Nem tudo que é bom precisa render algo.','Termine a conversa que ficou pela metade.','Uma live boa começa com você se divertindo.','Fome e sono são péssimos conselheiros.','Não espere o dia perfeito para mexer no que importa.','Ajuste um detalhe, não a vida inteira.','Um banho muda mais coisa do que parece.','Assinatura parada é torneira pingando.','Sorte gosta de porta aberta.','O chefe aqui é gentil, aproveite.','A ideia não precisa estar pronta para começar.','Tudo bem gostar do que você fez.','Uma gaveta arrumada também é vitória.','Quem assiste quieto também está lá.','O gato sabe descansar sem culpa.','Gastar com calma também é cuidado.','Agradeça pelo almoço com vontade.','Perdeu a partida, ficou a experiência.','Terminar também é um talento, e dá para treinar.','Detalhe escondido é presente para quem presta atenção.','Tira uma coisa da cabeça e põe no papel.','Rir do erro na live vira momento.','Arrume a cadeira, suas costas agradecem.','Dinheiro organizado sobra mais na cabeça.','Segunda é só um dia com má fama.','Respawn é permitido.','Um clique de cada vez também publica.','Meta pequena batida anima a próxima.','A ideia boa gosta de quem começa.','O vídeo não precisa agradar todo mundo.','Toda cor nova começa como teste.','Coragem às vezes é só apertar enviar.','O que importa hoje caberia num post-it.','Lobby vazio é hora de treinar.','Melhorar um pouco já é melhorar.','Se ficou estranho, ria e siga.','O que você repete vira seu.','Os Bigodinhos gostam de você, não de um personagem.','Mude o ângulo, não desista da cena.','Nem toda crítica é sobre você.','O celular pode esperar do outro lado.','Vai com calma, esse jogo é longo.','Faça de novo, agora sabendo mais.','Ponha um som que combine com o que vai fazer.','Guarde o que deu certo e repita.','Mostre o processo, ele também é bonito.','Teste com alguém antes de se apaixonar.','Vai com a voz que tem hoje.','Salve antes de fechar.','Seu ritmo também conta.','O bom momento aparece enquanto você está ao vivo.','Vai lá, do seu jeito, com bigode e tudo.','A prática tira o susto.','Abra a porta um pouco, o ar ajuda.','O simples dá trabalho e vale.','A luz da tarde também merece atenção.','Quando tudo é urgente, escolha o que é seu.','Um Bigodinho no chat já é gente te escolhendo.','Divida o que aprendeu.','A tarefa parece maior de longe.','Paciência também é trabalho.','Dia pesado pede meta leve.','Pequeno ganho também é ganho.','Uma memória feliz também é patrimônio.','Jogue fora o que só ocupa culpa.','Pequeno e constante vira grande.','Trate o descanso como compromisso.','Cinco minutos valem mais que zero.','Quem planta hoje não colhe hoje, e tudo bem.','Desligar também é uma tarefa.','Uma planilha honesta acalma.','Lembre do que você queria e agora tem.','Trabalhar para si também pede horário.','Celebra o que saiu, mesmo que pequeno.','Desenhe mal, a ideia aparece.','Primeiro faz, depois melhora.','Uma boa conversa vale mais que um número.','Ouça uma música inteira sem fazer mais nada.','Saber o número já é sair do escuro.','Quem está do lado não é cenário.','Suba de nível em uma coisa só.','Hoje é um bom dia para um passo pequeno.','Mude a ordem e veja o que acontece.','Uma de cada vez. A fila anda.','O improviso também é conteúdo.','Durma sem resolver tudo.','Colheita boa gosta de cerca bem feita.','Sexta não precisa esperar para ser boa.','Nem toda fase precisa de cem por cento hoje.','Separe o material e já é meio caminho.','Cuidar do caixa é cuidar do sonho.','Teste vale mais que dúvida.','Fale como fala com um amigo.','Ideia estranha também merece uma chance.','Ninguém repara tanto quanto você imagina.','Escolha o que vai ficar de fora.','A ultimate carrega enquanto você tenta.','O caminho longo tem paisagem.','O pior cenário quase nunca aparece.','Um pouco por dia vira muito sem avisar.','Uma piada ruim bem contada ainda rende.','Faça algo só porque é divertido.','Fique com o conselho, deixe o veneno.','Silencie o que só te apressa.'];
const fraseDoDia=()=>FRASES[Math.round(zdate(today())/864e5)%FRASES.length];
function paybackBox(){
  const C=paybackCalc();if(!C)return '';
  const{itens,tot,pago,atual}=C;
  return `<div class="pb"><div class="pb-h"><b>Já se pagou?</b><span>${atual<0?'Sim! 🎉':'falta '+brl(tot-pago)}</span></div>${itens.map((i,k)=>{
    const ok=i.ok,pc=i.total?i.pg/i.total*100:0;
    return `<div class="pb-r ${k===atual?'on':''} ${ok?'ok':''}"><em>${ok?'✓':k+1}</em><span>${esc(i.n)}</span><span class="mono">${brl(i.pg)} / ${brl(i.total)}</span><i style="width:${pc}%"></i></div>`}).join('')}</div>`;
}
(function(){const s=document.createElement('style');s.textContent=`
.pb{margin-bottom:10px}.pb-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px}.pb-h b{font-size:13px}.pb-h span{font-size:12px;color:#d98e55}
.pb-r{position:relative;display:flex;gap:8px;align-items:center;padding:4px 2px 6px;font-size:12px;color:var(--tx3);border-bottom:2px solid var(--line)}
.pb-r em{font-style:normal;width:14px;text-align:center}.pb-r span:nth-child(2){flex:1}.pb-r .mono{font-size:11px}
.pb-r>i{position:absolute;left:0;bottom:-2px;height:2px;background:var(--pos)}
.cof{display:flex;align-items:center;gap:14px;height:100%}.cof-p{height:100%;max-height:170px;flex:none}
.cof-t small{display:block;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--tx3)}.cof-t b{display:block;font-size:22px;font-weight:600}.cof-t span{font-size:14px;color:#d98e55}
.cof-t p{font-size:13px;color:var(--tx2);margin:10px 0}.cof-s{display:flex;gap:8px}.cof-s u{text-decoration:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:14px;border:1.5px dashed var(--line2);color:var(--tx3)}
.cof-s u.on{border-color:#d98e55;color:#d98e55}.cof-s u.ok{border:0;background:#cfae78;color:#17130f}
.cl{display:flex;flex-direction:column;justify-content:center;gap:18px;height:100%}.cl-t{display:flex;align-items:center;gap:16px}.cl-t svg{width:112px;height:112px;flex:none}.cl-t b{font-size:20px;font-weight:600}.cl-t p{margin:4px 0 0;font-size:13px;color:var(--tx2)}
.cl-v{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;border-top:1px solid var(--line);padding-top:10px}.cl-v small{display:block;font-size:11px;color:var(--tx3)}.cl-v b{font-size:14px}
.pb-r.on{color:var(--tx)}.pb-r.on em{color:#d98e55;font-weight:700}.pb-r.ok em{color:var(--pos)}`;document.head.appendChild(s)})();
/* tarefa em andamento (só neste navegador) */
function foco(){try{const f=JSON.parse(localStorage.getItem('tj_foco'));return f&&S.tasks.some(t=>t.id===f.id&&!t.done)?f:null}catch(e){return null}}
function focoTxt(t){const m=Math.floor((Date.now()-t)/60000);return 'em andamento'+(m?' há '+(m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0')):'')}
setInterval(()=>{document.querySelectorAll('.hj-min').forEach(e=>e.textContent=focoTxt(+e.dataset.t))},30000);
function meuDia(){
  const td=today(),h=new Date().getHours(),d=zdate(td),ok=S.vidaOk;
  const pay=dueItems().filter(i=>dayDiff(i.date)<=7),late=pay.filter(i=>dayDiff(i.date)<0),payTot=pay.reduce((a,i)=>a+i.amount,0);
  const porHora=(a,b)=>(a.ev_time||'')<(b.ev_time||'')?-1:1;
  const ev=ok?S.events.filter(e=>e.ev_date===td).sort(porHora):[];
  const tk=ok?S.tasks.filter(t=>!t.done&&t.due_date&&t.due_date<=td).sort(tcmp):[];
  const feitas=ok?S.tasks.filter(t=>t.done&&t.done_at&&new Date(t.done_at).toDateString()===new Date().toDateString()):[];
  const od=tk.filter(t=>t.due_date<td).length,pl=(n,a,b)=>n+' '+(n===1?a:b);
  const resumo=[late.length?'<b class="neg">'+pl(late.length,'conta atrasada','contas atrasadas')+'</b>':pay.length?pl(pay.length,'conta nos próximos 7 dias','contas nos próximos 7 dias'):'nenhuma conta por perto',tk.length?pl(tk.length,'tarefa','tarefas'):'nenhuma tarefa',ev.length?pl(ev.length,'compromisso','compromissos'):'agenda livre'];
  // BigoFlix: cartaz da próxima sessão no canto do banner; ganha destaque na semana dela
  const fxd=ok?flixDatas()[0]:null,fxm=fxd?filmeDe(fxd):null,fxn=fxd?dayDiff(fxd):0;
  const flix=fxd?`<section class="md-cz ${fxn<=6?'sem':''} ${fxn===0?'on':''}" data-zpage="filmes" style="${fxm&&fxm.poster?`background:linear-gradient(180deg,#0000 35%,#0d0e10e6 68%,#0d0e10fa),url('${TIMG}w342${esc(fxm.poster)}') center/cover`:''}"><img class="cz-lg" src="bigoflix.webp" alt="BigoFlix"><b>${fxm?esc(fxm.title):'Sem filme'}</b><span>${fdm(fxd)} · ${fxn===0?'é hoje':fxn===1?'amanhã':'em '+fxn+' dias'}</span>${fxm?'':`<button class="btn sm" data-zsort="${fxd}">🎲 Sortear</button>`}</section>`:'';
  const hojeL=ev.map(e=>(e.ev_time?e.ev_time+' ':'')+e.title).concat(tk.map(t=>t.title),pay.filter(i=>dayDiff(i.date)===0).map(i=>'Pagar '+i.label));
  const lembrete=hojeL.length?`<div class="md-av"><b>É HOJE</b>${hojeL.slice(0,3).map(x=>`<span>${esc(x)}</span>`).join('')}${hojeL.length>3?`<span>+${hojeL.length-3}</span>`:''}</div>`:'';
  // Régua da semana no banner: os mesmos 7 dias dos quadros de agenda e tarefas
  const ult=zadd(td,6),mes=x=>MESES[zdate(x).getMonth()].toLowerCase();
  const especiais=[0,1,2,3,4,5,6].map(i=>zadd(td,i)).flatMap(x=>{const m=mimoDe(x);return (m?[{x,n:m[1].replace(/ \(.*/,'')}]:[]).concat(anivDe(x).map(a=>({x,n:'Niver '+a.name,c:ANIV_COR})))});
  const semana=ok?`<nav class="md-wk"><small>Semana de ${+td.slice(8)}${td.slice(5,7)!==ult.slice(5,7)?' de '+mes(td):''} a ${+ult.slice(8)} de ${mes(ult)}</small><div>${[0,1,2,3,4,5,6].map(i=>{const x=zadd(td,i),l=anivDe(x).map(a=>[ANIV_COR,'Aniversário: '+a.name]).concat(S.events.filter(e=>e.ev_date===x).map(e=>[KIND[e.kind][1],e.title])).concat(S.tasks.filter(t=>!t.done&&t.due_date===x).map(t=>['#9aa86f',t.title]));
    const mm=anivDe(x).length?['bolo']:mimoDe(x);return `<button class="${i?'':'hj'}" data-zday="${x}" title="${esc([mm&&mm[1],...l.map(v=>v[1])].filter(Boolean).join(' · ')||'Nada marcado')}">${mm?`<svg class="md-mm" viewBox="0 0 30 30" aria-hidden="true">${MIMO[mm[0]]}</svg>`:''}<span>${WDL[zdate(x).getDay()].slice(0,3)}</span><b>${+x.slice(8)}</b><i>${l.slice(0,4).map(v=>`<u style="background:${v[0]}"></u>`).join('')}</i></button>`}).join('')}</div>${especiais.length?`<p class="md-esp">${especiais.map(o=>`<span><b${o.c?` style="color:${o.c}"`:''}>${WDL[zdate(o.x).getDay()].slice(0,3)}</b> ${esc(o.n)}</span>`).join('')}</p>`:''}</nav>`:'';
  const card=(tit,sub,body,go,cls)=>`<section class="panel md-c ${cls||''}"><div class="md-h"><b ${go||''}>${tit}${go?' ›':''}</b><span>${sub}</span></div><div class="md-l">${body}</div></section>`;
  const vazio=t=>`<div class="emp">${t}</div>`;
  const rows=pay.map(i=>`<div class="md-r ${dayDiff(i.date)<=0?'md-hoje':''}"><i style="background:var(--${dayDiff(i.date)<0?'neg':'gold'})"></i><span>${esc(i.label)}<small class="${dayDiff(i.date)<0?'neg':''}">${i.date.slice(8)}/${i.date.slice(5,7)} · ${dueLabel(i.date)}${i.auto?' · débito automático':''}</small></span><b class="mono">${brl(i.amount)}</b><button class="zck" ${i.card?`data-ipay="${i.accId}:${i.ym}"`:i.virtual?`data-payv="${i.id}"`:`data-paid="${i.id}"`} title="Dar baixa" aria-label="Dar baixa">✓</button></div>`).join('');
  const pagar=card('Pagamentos','7 dias',pay.length?`<div class="md-big mono ${late.length?'neg':''}">${brl(payTot)}</div>`+rows:vazio('Nada a pagar nos próximos 7 dias.'),'data-open="pagar"',late.length?'md-al':'');
  // Semana: hoje e os próximos 6 dias, agrupados por dia
  const fimS=zadd(td,6),dias=[0,1,2,3,4,5,6].map(i=>zadd(td,i));
  const diaH=x=>`<div class="md-dia ${x===td?'hj':''}">${x===td?'Hoje':x===dias[1]?'Amanhã':WDL[zdate(x).getDay()]} <span>${fdm(x)}</span></div>`;
  const agDia=(x,l,hoje,amanha)=>{const z=zdate(x),nome=WDL[z.getDay()];return `<div class="md-ag ${x===hoje?'hj':''}"><div class="md-ag-d"><span>${nome.slice(0,3)}</span><b>${z.getDate()}</b></div><div class="md-ag-l"><small>${x===hoje?'Hoje':x===amanha?'Amanhã':nome}</small>${anivDe(x).map(a=>`<div class="md-ag-e md-k" data-zed="aniver:${a.id}">${bolo(18)} ${esc(a.name)}<small><i style="color:${ANIV_COR}">Aniversário</i>${a.year?' · '+anivIdade(a,x):''}</small></div>`).join('')}${l.length?l.map(e=>`<div class="md-ag-e md-k" data-zed="evento:${e.id}">${esc(e.title)}<small><i style="color:${KIND[e.kind][1]}">${KIND[e.kind][0]}</i> · ${esc(e.ev_time||'dia todo')}</small></div>`).join(''):anivDe(x).length?'':'<div class="md-nada">Nada marcado.</div>'}</div></div>`};
  const evS=ok?S.events.filter(e=>e.ev_date>=td&&e.ev_date<=fimS).sort(porHora):[];
  const tkS=ok?S.tasks.filter(t=>!t.done&&t.due_date>td&&t.due_date<=fimS).sort(tcmp):[];
  const agenda=card('Agenda da semana',pl(evS.length+dias.reduce((n,x)=>n+anivDe(x).length,0),'item','itens'),evS.length||dias.some(x=>anivDe(x).length)?dias.map(x=>{const l=evS.filter(e=>e.ev_date===x);return l.length||anivDe(x).length||x===td?agDia(x,l,td,dias[1]):''}).join(''):vazio('Nada marcado nesta semana.'),'data-zpage="agenda"',ev.length?'md-tem':'');
  const hojeAb=tk,totH=hojeAb.length+feitas.length,fc=foco();
  const semData=ok?S.tasks.filter(t=>!t.done&&!t.due_date).sort(tcmp):[];
  const prox3=tkS.concat(semData);
  const hRow=(t,feita)=>`<div class="hj-r ${feita?'dn':''} ${fc&&fc.id===t.id?'on':''}"><button class="zck" data-ztk="${t.id}" aria-label="Concluir">✓</button><div class="zt" data-zed="tarefa:${t.id}">${esc(t.title)}<small>${feita?'feita':fc&&fc.id===t.id?'<span class="hj-min" data-t="'+fc.t+'">'+focoTxt(fc.t)+'</span>':t.due_date?(t.due_date<td?'<span class="neg">'+zlabel(t.due_date)+'</span>':t.due_date===td?(t.period?PER[t.period]:'hoje'):zlabel(t.due_date)):'sem data'}${t.repetir?' ↻':''}</small></div>${feita?'':fc&&fc.id===t.id?'<button class="hj-b" data-zfoco="">Pausar</button>':`<button class="hj-b go" data-zfoco="${t.id}">Começar</button>`}</div>`;
  const C_=2*Math.PI*30,pct=totH?feitas.length/totH:0;
  const anel=`<div class="hj-top"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="30" class="t"/>${pct?`<circle cx="38" cy="38" r="30" class="p" stroke-dasharray="${C_*pct} ${C_}" transform="rotate(-90 38 38)"/>`:''}<text x="38" y="44" text-anchor="middle">${feitas.length}/${totH}</text></svg><div><b>${!totH?'Dia livre':pct===1?'Tudo feito!':hojeAb.length===1?'Falta 1 tarefa':'Faltam '+hojeAb.length+' tarefas'}</b><small>${!totH?(prox3.length?'Quer adiantar alguma?':'Nada para hoje.'):pct===1?'Pode descansar o bigode.':'Escolha uma e toque em Começar.'}</small></div></div>`;
  const tarefas=card('Hoje',(od?od+' atrasada'+(od>1?'s':'')+' · ':'')+pl(prox3.length,'depois','depois'),!ok?vidaSetup():anel+hojeAb.map(t=>hRow(t)).join('')+feitas.map(t=>hRow(t,1)).join('')+(prox3.length?'<div class="md-dia">Depois</div>'+prox3.slice(0,4).map(t=>hRow(t)).join(''):''),'data-zpage="tarefas"',hojeAb.length?'md-tem':'');
  const C=(S.content||[]).filter(c=>c.stage!=='publicado'),n=s=>C.filter(c=>c.stage===s).length;
  const prox=C.slice().sort((a,b)=>(a.due_date||'9')<(b.due_date||'9')?-1:1).slice(0,3);
  const conteudo=card('Conteúdo','esteira',`<div class="md-n">${['ideia','roteiro','gravando','editando','pronto'].map(s=>`<div><b>${n(s)}</b><small>${CST[s]}</small></div>`).join('')}</div>`+(prox.length?prox.map(c=>`<div class="md-r md-k" data-zed="conteudo:${c.id}"><i style="background:var(--ember)"></i><span>${esc(c.title)}<small>${CST[c.stage]}${c.due_date?' · '+zlabel(c.due_date):''}</small></span></div>`).join(''):vazio('Nenhum item na esteira.')),'data-zpage="conteudo"');
  const fim=zadd(td,21),vem=ok?S.events.filter(e=>e.ev_date>fimS&&e.ev_date<=fim).map(e=>({d:e.ev_date,h:e.ev_time,t:e.title,c:KIND[e.kind][1],k:KIND[e.kind][0],z:'evento:'+e.id})).concat(S.tasks.filter(t=>!t.done&&t.due_date>fimS&&t.due_date<=fim).map(t=>({d:t.due_date,t:t.title,c:'#9aa86f',k:'Tarefa',z:'tarefa:'+t.id}))).concat((S.aniv||[]).map(a=>({a,d:anivProx(a)})).filter(o=>o.d>fimS&&o.d<=fim).map(o=>({d:o.d,t:o.a.name,c:ANIV_COR,k:'Aniversário',z:'aniver:'+o.a.id}))).sort((a,b)=>a.d+(a.h||'')<b.d+(b.h||'')?-1:1):[];
  const vemai=card('Depois desta semana','até '+fdm(fim),vem.length?[...new Set(vem.map(v=>v.d))].map(x=>{const z=zdate(x);return `<div class="md-ag"><div class="md-ag-d"><span>${WDL[z.getDay()].slice(0,3)}</span><b>${z.getDate()}</b><span>${MESES[z.getMonth()].slice(0,3).toLowerCase()}</span></div><div class="md-ag-l">${vem.filter(v=>v.d===x).map(v=>`<div class="md-ag-e md-k" data-zed="${v.z}">${esc(v.t)}${/bigoflix/i.test(v.t)&&filmeDe(x)?' · '+esc(filmeDe(x).title):''}<small><i style="color:${v.c}">${v.k}</i> · ${esc(v.h||'dia todo')}</small></div>`).join('')}</div></div>`}).join(''):vazio('Nada marcado até '+fdm(fim)+'.'),'data-zpage="agenda"');
  const dinheiro=card('Horta do mês',MESES[d.getMonth()],horta(agg(ymNow())),'data-zpage="fin"');
  const cofre=card('Cofrinho do Bigode','',cofrinho(),'data-zpage="fin"','md-cof');
  return `<div class="md"><header class="md-b" style="background-image:${fundoUrl()}"><div><small>${['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'][d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()}</small><h1>${h<5?'Boa noite':h<12?'Bom dia':h<18?'Boa tarde':'Boa noite'}, <em>Jean</em></h1><p>Hoje: ${resumo.join(' · ')}.</p>${lembrete}<div class="md-q"><button data-zadd="tarefa">+ Tarefa</button><button data-lancar="1">+ Gasto</button><button data-zadd="evento">+ Compromisso</button><button data-zadd="nota">+ Nota</button></div></div>${semana}<div class="md-so"><blockquote class="md-fr"><p>${fraseDoDia()}</p></blockquote></div>${musicaBox()}${flix}</header>${pagar}${agenda}${tarefas}${conteudo}${vemai}${dinheiro}${cofre}</div>`;
}
(function(){const s=document.createElement('style');s.textContent=`
.md{grid-row:2/4;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));grid-template-rows:clamp(170px,23vh,230px) minmax(250px,1fr) minmax(250px,1fr);gap:12px;min-height:0;overflow:auto}
.md-b{grid-column:1/-1;position:relative;overflow:hidden;border-radius:var(--r);border:1px solid var(--line);color:#e8eaed;display:flex;align-items:center;background:#1c1d24 right center/cover no-repeat}
.md-b>div{position:relative;padding:0 28px}
.md-b small{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#a3aab3}
.md-b h1{font-size:34px;font-weight:600;letter-spacing:-.02em;margin:4px 0}.md-b h1 em{font-style:normal;color:#d98e55}
.md-b .neg{color:#e59485}
 .md-b>.md-cz{position:absolute;left:14px;top:10px;bottom:10px;aspect-ratio:2/3;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;border-radius:12px;border:1px solid #ffffff2e;background:linear-gradient(160deg,#8f3b3b,#15171a 85%);cursor:pointer;overflow:hidden}
.md-b>.md-cz.sem{border:2px solid #d98e55;box-shadow:0 0 22px #d98e5566}
.md-cz .cz-lg{width:46%;height:auto;align-self:flex-start;margin:-5px 0 auto -5px;filter:brightness(.72) saturate(.5) drop-shadow(0 2px 6px #000c);transition:filter .3s}
.md-cz.sem .cz-lg{filter:brightness(.9) saturate(.8) drop-shadow(0 2px 6px #000c)}
.md-cz.on .cz-lg{filter:drop-shadow(0 0 10px #ffb04acc) drop-shadow(0 2px 6px #000c);animation:czLuz 1.8s ease-in-out infinite alternate}
.md-b>.md-cz.on{border-color:#ffc46b;box-shadow:0 0 30px #ffa23a99,inset 0 0 18px #ffa23a55}
.md-b>.md-cz.on{padding:15px 16px 14px}.md-cz.on .cz-lg{margin:0 0 auto}
.md-cz.on::before{content:'';position:absolute;inset:2px;pointer-events:none;--l:radial-gradient(circle,#fff6d8 0 2px,#ffb545 3px,#0000 4.5px);background:var(--l) 0 0/14px 8px repeat-x,var(--l) 7px 100%/14px 8px repeat-x,var(--l) 0 7px/8px 14px repeat-y,var(--l) 100% 0/8px 14px repeat-y;animation:czBulbo .7s steps(1) infinite}
@keyframes czBulbo{50%{background-position:7px 0,0 100%,0 0,100% 7px}}
@keyframes czLuz{to{filter:drop-shadow(0 0 18px #ffc86b) drop-shadow(0 2px 6px #000c)}}
@media(prefers-reduced-motion:reduce){.md-cz.on::before,.md-cz.on .cz-lg{animation:none}}.md-cz b{font-size:14px;line-height:1.15}.md-cz span{font-size:11px;color:#c9ced4}.md-cz .btn{margin-top:4px;padding:5px 6px;font-size:11px}
.md-b>.md-wk{position:absolute;left:max(600px,calc(52% - 241px));top:50%;transform:translateY(-50%);padding:0}
.md-b:has(>.md-cz)>div{padding-left:calc((clamp(170px,23vh,230px) - 22px)*2/3 + 38px)}
.md-wk small{display:block;text-align:center;margin-bottom:8px}.md-wk>div{display:flex;gap:8px}
.md-wk button{width:62px;padding:9px 0 7px;display:flex;flex-direction:column;align-items:center;gap:3px;border-radius:12px;border:1px solid #ffffff1f;background:#101215aa}
.md-wk button{position:relative}.md-mm{position:absolute;top:-11px;right:-9px;width:27px;height:27px;transform:rotate(12deg);filter:drop-shadow(0 2px 3px #0009);pointer-events:none}
.md-esp{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 14px;max-width:482px;margin:8px 0 0;font-size:11.5px;color:#c9ced4;text-shadow:0 1px 3px #000}.md-wk .md-esp span{font-size:11.5px;text-transform:none;letter-spacing:0;opacity:1}.md-wk .md-esp b{color:#d98e55;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.08em}
.md-wk button:hover{border-color:#d98e55}.md-wk button.hj{background:#d98e55;border-color:#d98e55;color:#17130f}
.md-wk span{font-size:10.5px;text-transform:uppercase;letter-spacing:.08em;opacity:.75}.md-wk b{font-size:21px;font-weight:600;line-height:1}
.md-wk i{display:flex;gap:3px;height:7px}.md-wk u{width:7px;height:7px;border-radius:50%}.md-wk .hj u{box-shadow:0 0 0 1px #17130f}
@media(max-width:1500px){.md-b>.md-wk{display:none}}
.md .md-hoje{background:linear-gradient(90deg,#d98e5533,#d98e5508);box-shadow:inset 3px 0 0 #d98e55;padding-left:10px;border-radius:6px}
.md .md-hoje span,.md .md-hoje .zt{font-weight:600}
.md .md-tem{border-color:#d98e55aa}
.md-av{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:10px;max-width:520px}
.md-av b{background:#d98e55;color:#17130f;font-size:11px;letter-spacing:.08em;padding:4px 9px;border-radius:7px;animation:md-pisca 1.6s ease-in-out infinite}
.md-av span{font-size:13px;font-weight:600;padding:3px 9px;border-radius:7px;border:1px solid #d98e5577;background:#101215aa}
@keyframes md-pisca{50%{box-shadow:0 0 0 6px #d98e5500}0%,100%{box-shadow:0 0 0 0 #d98e55aa}}
@media(prefers-reduced-motion:reduce){.md-av b{animation:none}}
.md-q{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}
.md-q button{border:1px dashed #ffffff44;background:#101215aa;border-radius:99px;padding:8px 16px;font-size:13px}
.md-q button:hover{border-color:#d98e55}
.md .md-c{display:flex;flex-direction:column;min-height:0;cursor:default;padding:14px 16px}
.md .md-al{border-color:#d9806f66;background:linear-gradient(160deg,#d9806f1c,var(--s1) 70%)}
.md-h{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:6px}.md-h b{font-size:17px;font-weight:600;cursor:pointer}.md-h span{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--tx3)}
.md-l{flex:1;min-height:0;overflow:auto}
.md-r{display:flex;align-items:center;gap:10px;padding:8px 2px;border-top:1px solid var(--line)}
.md-r>i{width:8px;height:8px;border-radius:3px;flex:none}.md-r>em{font-style:normal;font-weight:600;font-size:13px;width:44px;flex:none}
.md-r>span{flex:1;min-width:0}.md-r small{display:block;font-size:12px;color:var(--tx3)}.md-r small.neg{color:var(--neg)}
.md-k{cursor:pointer}.md-k:hover{background:var(--s2)}
.md-dia{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.09em;color:var(--tx3);padding:10px 2px 4px}.md-dia span{font-weight:400;opacity:.7}.md-dia.hj{color:#d98e55}
.md-ag{display:flex;gap:12px;padding:9px 0;border-top:1px solid var(--line)}
.md-ag-d{width:52px;flex:none;align-self:flex-start;display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 0 6px;border-radius:12px;border:1px solid #d98e5566}
.md-ag-d span{font-size:10.5px;text-transform:uppercase;letter-spacing:.08em;color:var(--tx3)}.md-ag-d b{font-size:22px;font-weight:600;line-height:1}
.md-ag.hj .md-ag-d{background:#d98e55;border-color:#d98e55;color:#17130f}.md-ag.hj .md-ag-d span{color:#17130f}
.md-ag-l{flex:1;min-width:0}.md-ag-l>small{display:block;font-size:13px;font-weight:700;color:#d98e55;margin-bottom:2px}
.md-ag-e{font-size:15px;font-weight:600;padding:3px 0;border-radius:6px}.md-ag-e small{display:block;font-size:12px;font-weight:400;color:var(--tx3)}.md-ag-e i{font-style:normal}
.md-nada{font-size:12.5px;color:var(--tx3);padding:4px 2px 2px}
.md-big{font-size:28px;font-weight:600;margin:2px 0 8px}
.md-n{display:flex;gap:18px;margin:2px 0 10px}.md-n b{display:block;font-size:24px;font-weight:600}.md-n small{font-size:11px;color:var(--tx3)}
.md-bar{height:10px;border-radius:9px;background:var(--neg);overflow:hidden;margin-top:8px}.md-bar i{display:block;height:100%;background:var(--pos)}
.md .zt{cursor:pointer}
.hj-top{display:flex;align-items:center;gap:14px;padding:2px 0 10px}.hj-top svg{width:72px;height:72px;flex:none}.hj-top circle{fill:none;stroke-width:7}.hj-top .t{stroke:var(--s3)}.hj-top .p{stroke:var(--ember);stroke-linecap:round}.hj-top text{fill:var(--tx);font-size:17px;font-weight:600}
.hj-top b{display:block;font-size:17px}.hj-top small{font-size:12.5px;color:var(--tx3)}
.hj-r{display:flex;align-items:center;gap:10px;padding:8px 4px;border-top:1px solid var(--line)}.hj-r .zt{flex:1;min-width:0;font-size:14px}.hj-r .zt small{display:block;font-size:11.5px;color:var(--tx3)}
.hj-r.on{background:#d98e551f;border-radius:8px}.hj-r.on .zt small{color:var(--ember)}.hj-r.dn .zt{text-decoration:line-through;color:var(--tx3)}.hj-r.dn .zck{background:var(--pos);border-color:var(--pos);color:#15171a}
.hj-b{flex:none;border:1px solid var(--line2);border-radius:99px;padding:5px 13px;font-size:12px;text-align:center}.hj-b.go{background:#d98e55;border-color:#d98e55;color:#17130f;font-weight:600}
@media(max-height:1040px){aside{gap:2px!important}.nav{height:35px}}
@media(max-height:860px){aside{overflow-y:auto!important}.nav{height:32px;flex:none}}
/* 4 colunas: Hoje alto na esquerda; os outros em pares. Linhas contadas de baixo, para a faixa de inglês poder entrar */
@media(min-width:1101px){
.md>section{grid-column:span 3}
.md>section:nth-of-type(3){grid-area:-3/1/-1/4}
.md>section:nth-of-type(2){grid-area:-3/4/-2/7}.md>section:nth-of-type(5){grid-area:-2/4/-1/7}
.md>section:nth-of-type(1){grid-area:-3/7/-2/10}.md>section:nth-of-type(4){grid-area:-2/7/-1/10}
.md>section:nth-of-type(6){grid-area:-3/10/-2/13}.md>section:nth-of-type(7){grid-area:-2/10/-1/13}
}
@media(max-width:1100px){.md{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none;grid-auto-rows:minmax(230px,auto)}.md>section:nth-of-type(n){grid-column:span 1}}
`;document.head.appendChild(s)})();

/* ---------- páginas e menu ---------- */
function vidaShell(){
  if(S.sbw===undefined){try{S.sbw=localStorage.getItem('tj_sb')!=='0'}catch(e){S.sbw=true}}
  if(S.page===undefined)S.page=null;
  $('#app').classList.toggle('sbw',!!S.sbw);
}
function vredraw(){S.page?render():drawView()}
function vidaPage(k){
  const sub={tarefas:'O que precisa ser feito, por dia e período',agenda:'Lives, vídeos e compromissos, com as contas a vencer',notas:'Ideias de vídeo, links e referências',filmes:'Próximas sessões, fila e o que já foi assistido',conteudo:'Do roteiro à publicação, um item por vídeo, série ou projeto',plano:'Placar semanal e regra de decisão de 31/03'}[k];
  return `${k==='filmes'?'':`<div class="zph"><h2>${VT[k]}</h2><span class="dim">${sub}</span></div>`}<div class="zpb">${vidaBody(k)}</div>`;
}

/* ---------- cliques ---------- */
document.addEventListener('click',async e=>{
  const t0=e.target.closest('[data-ztmdb],[data-zsort],[data-zadd],[data-zed],[data-zpage],[data-zsb],.nav[data-open=""],[data-ztk],[data-znx],[data-zf],[data-zday],[data-ztag],[data-zq],[data-zk],[data-zsql],[data-zfoco],[data-zfxf],[data-zfxm],[data-zcf],[data-zadv],[data-zpl],[data-zvw],[data-zwk]');
  if(!t0)return;const t=t0;const d=t.dataset;
  if(t.matches('.nav[data-open=""]')){if(S.page){S.page=null;render()}return}
  try{
    if(d.zadd){const[k,arg]=d.zadd.split(':');$('#fab').classList.remove('open');k==='tarefa'?taskForm(null):k==='evento'?eventForm(null,arg):k==='conteudo'?contentForm(null):k==='filme'?filmeForm(null):k==='semana'?boardForm(null):k==='aniver'?anivForm(null):noteForm(null)}
    else if(d.zed){const[k,id]=d.zed.split(':');k==='tarefa'?taskForm(id):k==='evento'?eventForm(id):k==='conteudo'?contentForm(id):k==='filme'?filmeForm(id):k==='semana'?boardForm(id):k==='aniver'?anivAbrir(id):noteForm(id)}
    else if(d.ztk){const x=S.tasks.find(y=>y.id===d.ztk);if(x){await api('/rest/v1/tasks?id=eq.'+x.id,{m:'PATCH',b:{done:!x.done,done_at:x.done?null:new Date().toISOString()},h:{Prefer:'return=minimal'}});await refreshAll()}}
    else if(d.zfoco!==undefined){try{d.zfoco?localStorage.setItem('tj_foco',JSON.stringify({id:d.zfoco,t:Date.now()})):localStorage.removeItem('tj_foco')}catch(e){}render()}
    else if(d.zfxm){S.fxm=!S.fxm;vredraw()}
    else if(d.zfxf){S.fxf=d.zfxf;vredraw()}
    else if(d.znx){const x=S.tasks.find(y=>y.id===d.znx);if(x){await api('/rest/v1/tasks?id=eq.'+x.id,{m:'PATCH',b:{due_date:zadd((x.due_date&&x.due_date>today())?x.due_date:today(),1)},h:{Prefer:'return=minimal'}});await refreshAll()}}
    else if(d.ztmdb){d.ztmdb==='chave'?await tmdbSalvarChave():await tmdbCompletar(t)}
    else if(d.zsort){await sortearSessao(d.zsort)}
    else if(d.zvw){S.zview=d.zvw;vredraw()}
    else if(d.zwk){const td=today();S.zwk=d.zwk==='hoje'?zmonday(td):zadd(S.zwk||zmonday(td),+d.zwk);S.ym=S.zwk.slice(0,7);S.zwkYm=S.ym;vredraw()}
    else if(d.zcf){S.zcf=d.zcf;vredraw()}
    else if(d.zadv){const x=(S.content||[]).find(y=>y.id===d.zadv);if(x){const nx=CSK[CSK.indexOf(x.stage)+1];if(nx){await api('/rest/v1/content?id=eq.'+x.id,{m:'PATCH',b:{stage:nx},h:{Prefer:'return=minimal'}});await refreshAll()}}}
    else if(d.zpl){t.classList.toggle('on')}
    else if(d.zf){S.zf=d.zf;vredraw()}
    else if(d.zday){S.zday=d.zday;S.ym=d.zday.slice(0,7);S.zwk=zmonday(d.zday);S.zwkYm=S.ym;if(S.page==='agenda')render();else{S.page='agenda';closeView();render()}}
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

/* arrastar cartões da semana para outro dia/período */
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('[data-zdrag]');if(!c)return;e.dataTransfer.setData('text/plain',c.dataset.zdrag);e.dataTransfer.effectAllowed='move';c.classList.add('drag')});
document.addEventListener('dragend',e=>{document.querySelectorAll('.zcd.drag,.zdrop.ov').forEach(x=>x.classList.remove('drag','ov'))});
document.addEventListener('dragover',e=>{const z=e.target.closest&&e.target.closest('[data-zdrop]');if(!z)return;e.preventDefault();document.querySelectorAll('.zdrop.ov').forEach(x=>x!==z&&x.classList.remove('ov'));z.classList.add('ov')});
document.addEventListener('drop',async e=>{
  const z=e.target.closest&&e.target.closest('[data-zdrop]');if(!z)return;e.preventDefault();z.classList.remove('ov');
  const[k,id]=(e.dataTransfer.getData('text/plain')||':').split(':'),[date,per]=z.dataset.zdrop.split('|');
  try{
    if(k==='evento'){const x=S.events.find(y=>y.id===id);if(x&&x.ev_date!==date){await api('/rest/v1/events?id=eq.'+id,{m:'PATCH',b:{ev_date:date},h:{Prefer:'return=minimal'}});await refreshAll()}}
    else if(k==='tarefa'){const x=S.tasks.find(y=>y.id===id),p=per==='any'?null:per;if(x&&(x.due_date!==date||(x.period||null)!==p)){await api('/rest/v1/tasks?id=eq.'+id,{m:'PATCH',b:{due_date:date,period:p},h:{Prefer:'return=minimal'}});await refreshAll()}}
  }catch(err){alert(err.message)}
});
