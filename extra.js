/* Bigo$ · atalhos do dia: anotar e buscar tudo (Ctrl K), live feita, "assistiu?" e backup */
(function(){
const addCss=c=>{const s=document.createElement('style');s.textContent=c;document.head.appendChild(s)};
const min=Object.freeze({Prefer:'return=minimal'});
const upsert=(key,value)=>api('/rest/v1/settings?on_conflict=owner_id,key',{m:'POST',b:{key,value},h:{Prefer:'resolution=merge-duplicates,return=minimal'}});
const falha=e=>alert(e.message);

/* ---------- Ctrl K: anotar e buscar tudo ---------- */
const DIAS=['domingo','segunda','terca','quarta','quinta','sexta','sabado'];
function entender(txt){
  let t=txt.trim(),tipo=null,data=null,hora=null;
  t=t.replace(/^(tarefa|nota|agenda|compromisso)\b[:\s]*/i,(_,k)=>{tipo=k.toLowerCase()==='compromisso'?'agenda':k.toLowerCase();return''});
  if(tipo!=='nota'){
    /* só lê a data e a hora no FIM da frase, para não mexer no título */
    let achou=true;
    while(achou){achou=false;
      const p=t.split(/\s+/),u=norm(p[p.length-1]||'').replace(/-feira$/,'');let m;
      if(p.length<2)break;
      if(!data&&(u==='hoje'||u==='amanha'))data=zadd(today(),u==='hoje'?0:1);
      else if(!data&&DIAS.includes(u))data=zadd(today(),(DIAS.indexOf(u)-zdate(today()).getDay()+7)%7||7);
      else if(!data&&(m=u.match(/^(\d{1,2})\/(\d{1,2})$/))){
        const a=+today().slice(0,4),iso=y=>y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0');
        if(+m[2]<1||+m[2]>12||+m[1]<1||+m[1]>new Date(a,+m[2],0).getDate())break;
        data=iso(a)<today()?iso(a+1):iso(a)}
      else if(!hora&&(m=u.match(/^(\d{1,2})(?:h(\d{2})?|:(\d{2}))$/))&&+m[1]<24&&+(m[2]||m[3]||0)<60)hora=m[1].padStart(2,'0')+':'+(m[2]||m[3]||'00');
      else break;
      p.pop();if(/^(as|às|na|no|dia)$/i.test(p[p.length-1]||''))p.pop();t=p.join(' ');achou=true;
    }
  }
  return{tipo,titulo:t.trim(),data,hora};
}
const NOMES={tarefa:'Tarefa',agenda:'Compromisso',nota:'Nota'};
function linhaCriar(tipo,x){
  const d=tipo==='nota'?'':zlabel(x.data||today())+(x.hora&&tipo==='agenda'?' às '+x.hora:'');
  return `<button class="qi" data-xn="${tipo}"><i class="qx">＋</i><span class="nm">${NOMES[tipo]}: ${esc(x.titulo)}<small>${d||'guardar em Notas e ideias'}</small></span></button>`;
}
const baseBusca=drawSearch;
drawSearch=function(q){
  baseBusca(q);
  const n=norm(q.trim());if(!n||!S.vidaOk)return;
  const x=entender(q),qr=$('#qr');
  const bloco=(tit,arr,k,sub)=>arr.length?`<div class="qh">${tit}</div>`+arr.slice(0,6).map(o=>`<button class="qi" data-xo="${k}:${o.id}"><span class="nm">${esc(o.title)}<small>${esc(sub(o))}</small></span></button>`).join(''):'';
  const tem=s=>norm(s).includes(n);
  const achados=bloco('Tarefas',S.tasks.filter(o=>tem(o.title+' '+(o.notes||'')+' '+(o.project||''))).sort((a,b)=>a.done-b.done),'tarefa',o=>o.done?'feita':o.due_date?zlabel(o.due_date):'sem data')
    +bloco('Agenda',S.events.filter(o=>tem(o.title+' '+(o.notes||''))).sort((a,b)=>(a.ev_date<today())-(b.ev_date<today())),'evento',o=>zlabel(o.ev_date)+(o.ev_time?' · '+o.ev_time.slice(0,5):''))
    +bloco('Notas',S.notes.filter(o=>tem(o.title+' '+(o.body||''))),'nota',o=>(o.body||'').slice(0,60))
    +bloco('BigoFlix',S.movies.filter(o=>tem(o.title)),'filme',o=>o.status==='visto'?'assistido':'na fila');
  const criar=x.titulo?`<div class="qh">Anotar (Enter cria o primeiro)</div>`+(x.tipo?[x.tipo]:['tarefa','agenda','nota']).map(k=>linhaCriar(k,x)).join(''):'';
  const semDinheiro=!qr.querySelector('.qi');
  if(x.tipo)qr.innerHTML=criar;
  else if(semDinheiro)qr.innerHTML=achados+criar;
  else qr.insertAdjacentHTML('afterbegin',achados),qr.insertAdjacentHTML('beforeend',criar);
};
let salvando=false;
document.addEventListener('click',async e=>{
  const o=e.target.closest('[data-xo]'),n=e.target.closest('[data-xn]');
  if(o){const[k,id]=o.dataset.xo.split(':');closeSearch();({tarefa:taskForm,evento:eventForm,nota:noteForm,filme:filmeForm})[k](id);return}
  if(!n||salvando)return;
  const x=entender($('#q').value),k=n.dataset.xn;salvando=true;
  try{
    if(k==='tarefa')await api('/rest/v1/tasks',{m:'POST',b:{title:x.titulo,due_date:x.data||today(),scope:'marca'},h:min});
    else if(k==='agenda')await api('/rest/v1/events',{m:'POST',b:{title:x.titulo,ev_date:x.data||today(),ev_time:x.hora,kind:'outro'},h:min});
    else await api('/rest/v1/notes',{m:'POST',b:{title:x.titulo},h:min});
    closeSearch();await refreshAll();aviso(NOMES[k]+(k==='agenda'?' salvo ✓':' salva ✓'));
  }catch(err){falha(err)}finally{salvando=false}
});
function aviso(t){const d=document.createElement('div');d.className='xt';d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)}

/* ---------- live feita (conta no placar do Plano 2027) ---------- */
const DESDE='2027-01-01';
const diaDeLive=d=>d>=DESDE&&[1,2,3,4,5].includes(zdate(d).getDay());
const semanaDe=d=>(S.board||[]).find(b=>b.week_start===zmonday(d));
const baseLoad=loadVida;
loadVida=async function(){
  await baseLoad();
  const r=await api('/rest/v1/settings?select=value&key=eq.live_dias').catch(()=>null);
  try{S.lives=JSON.parse((r&&r[0]&&r[0].value)||'[]')}catch(e){S.lives=[]}
};
let marcando=false;
async function marcarLive(){
  if(marcando)return;marcando=true;
  try{
    const td=today(),ja=(S.lives||[]).includes(td),w=semanaDe(td),n=Math.max(0,((w&&w.lives_done)||0)+(ja?-1:1));
    if(w)await api('/rest/v1/scoreboard?id=eq.'+w.id,{m:'PATCH',b:{lives_done:n},h:min});
    else await api('/rest/v1/scoreboard',{m:'POST',b:{week_start:zmonday(td),lives_done:n,lives_goal:5},h:min});
    const L=ja?S.lives.filter(d=>d!==td):(S.lives||[]).concat(td).slice(-400);
    await upsert('live_dias',JSON.stringify(L));await refreshAll();
  }catch(err){falha(err)}finally{marcando=false}
}
const baseDia=meuDia;
meuDia=function(){
  let h=baseDia();const td=today();
  if(S.vidaOk&&diaDeLive(td)){
    const ja=(S.lives||[]).includes(td),w=semanaDe(td);
    h=h.replace('<div class="md-q">',`<div class="md-q"><button class="xl ${ja?'ok':''}" data-xl="1" title="${ja?'Toque para desfazer':'Conta no placar do Plano 2027'}">${ja?'✓ Live feita · '+((w&&w.lives_done)||0)+'/'+((w&&w.lives_goal)||5):'🔴 Fiz live'}</button>`);
  }
  return h;
};
document.addEventListener('click',e=>{if(e.target.closest('[data-xl]'))marcarLive()});

/* ---------- "assistiu?" depois da sessão ---------- */
let depois=false;
function perguntar(){
  let box=document.getElementById('xa');
  const m=!depois&&S.tok&&(!S.page||S.page==='filmes')&&(S.movies||[]).find(x=>x.status==='fila'&&x.session_date&&x.session_date<today());
  if(!m){box&&box.remove();return}
  if(!box){box=document.createElement('div');box.id='xa';document.body.appendChild(box)}
  box.innerHTML=`<small>BIGOFLIX · ${fdm(m.session_date)}</small><b>Assistiu ${esc(m.title)}?</b><div>${[5,4,3,2,1].map(n=>`<button data-xs="${m.id}:${n}" aria-label="Nota ${n}" title="Assisti, nota ${n}">★</button>`).join('')}</div><p><button data-xs="${m.id}:0">Não rolou</button><button data-xs="x">Depois</button></p>`;
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-xs]');if(!b)return;
  if(b.dataset.xs==='x'){depois=true;perguntar();return}
  const[id,n]=b.dataset.xs.split(':');
  try{await api('/rest/v1/movies?id=eq.'+id,{m:'PATCH',b:+n?{status:'visto',rating:+n}:{session_date:null},h:min});await refreshAll()}catch(err){falha(err)}
});

/* ---------- backup ---------- */
const TAB=['accounts','transactions','vaults','vault_moves','recurring_bills','invoice_payments','tasks','events','notes','content','scoreboard','movies'];
async function backup(btn){
  btn.disabled=true;
  try{
    const out={app:'Bigo$',gerado:new Date().toISOString()};
    for(const t of TAB){out[t]=[];for(let i=0;;i+=1000){const p=await api('/rest/v1/'+t+'?select=*&order=id&limit=1000&offset='+i);out[t].push(...p);if(p.length<1000)break}}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(out,null,1)],{type:'application/json'}));a.download='bigos-backup-'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    try{localStorage.setItem('tj_bkp',today())}catch(e){}
    render();
  }catch(err){falha(new Error('Backup não saiu: '+err.message))}finally{btn.disabled=false}
}
const baseRender=render;
render=function(){
  baseRender();
  const top=document.querySelector('#main .topr'),sair=top&&top.querySelector('#out');
  if(top){
    let u='';try{u=localStorage.getItem('tj_bkp')||''}catch(e){}
    const velho=!u||dayDiff(u)<-30,b=document.createElement('button');
    b.className='ib xb-k'+(velho?' velho':'');b.title=u?'Baixar backup (último: '+fdm(u)+')':'Baixar backup (nenhum ainda)';b.setAttribute('aria-label',b.title);
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>';
    b.onclick=()=>backup(b);top.insertBefore(b,sair&&sair.parentNode===top?sair:null);
  }
  perguntar();
};

addCss(`
@media(max-width:1700px),(max-height:960px){.md-av{display:none}}
@media(max-width:1750px){.md-q{gap:5px;flex-wrap:nowrap}.md-q button{padding:7px 9px;font-size:12px;white-space:nowrap}}
.qx{font-style:normal;color:var(--ember);font-weight:700}
.md-q .xl{border-style:solid;border-color:#d98e55}.md-q .xl.ok{background:#7fb08d33;border-color:#7fb08d;color:#cfe8d8}
.xt{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:80;background:var(--s3);border:1px solid var(--line2);border-radius:99px;padding:9px 18px;font-size:13px}
#xa{position:fixed;right:18px;bottom:18px;z-index:40;width:250px;background:var(--s2);border:1px solid var(--ember);border-radius:14px;padding:14px 16px;box-shadow:0 20px 50px -20px #000}
#xa small{display:block;font-size:11px;color:var(--tx3);letter-spacing:.08em}#xa b{display:block;margin:3px 0 6px}
#xa div{display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:2px}#xa div button{font-size:24px;color:var(--tx3)}#xa div button:hover,#xa div button:hover~button{color:#cfae78}
#xa p{display:flex;gap:14px;margin-top:6px}#xa p button{font-size:12px;color:var(--tx2);text-decoration:underline}
.xb-k{position:relative}.xb-k.velho::after{content:'';position:absolute;top:7px;right:7px;width:7px;height:7px;border-radius:50%;background:var(--ember)}
`);
})();
