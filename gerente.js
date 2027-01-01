/* BIGORNA · Gerente da semana. O relatório é escrito pelo Claude na tabela settings (chave gerente). A semana desenhada vem da Agenda.
   Formato: {semana,ini:'AAAA-MM-DD' (segunda),gerado,foco,
   prioridades:[{quando:'SEG 4',t (até 5 palavras),d (até 8 palavras),feito}],atencao:[{v (valor curto),t}],esperar:[até 3 palavras],numeros:[{v,n}]} */
function gerenteBtn(){
  const g=S.gerente;if(!g)return '';
  const f=(g.prioridades||[]).filter(p=>p.feito).length;
  return `<button class="gr-btn" data-gerente="abrir">🧭 Gerente da semana · ${f}/${(g.prioridades||[]).length}</button>`;
}
function grDias(ini){
  return [0,1,2,3,4,5,6].map(i=>{
    const iso=zadd(ini,i),ev=(S.events||[]).filter(e=>e.ev_date===iso).sort((a,b)=>(a.ev_time||'')<(b.ev_time||'')?-1:1);
    const flix=e=>/bigoflix/i.test(e.title),bate=ev.some(flix)&&ev.some(e=>e.kind==='live'&&!flix(e));
    const chips=ev.map(e=>{
      const t=e.title.replace(/^Live:\s*/i,'').replace(/^Cortar s/i,'S').replace(/\s*\(.*\)/,'');
      return `<span class="gr-ev ${flix(e)?'flix':e.kind==='live'?'live':e.kind==='video'?'video':''}" title="${esc(e.title)}"><small>${esc(e.ev_time||'dia')}</small>${esc(t)}</span>`}).join('');
    return `<div class="gr-d ${bate?'bate':''} ${iso===today()?'hj':''}"><b>${WDL[zdate(iso).getDay()].slice(0,3)} ${+iso.slice(8)}</b>${chips||'<em>folga</em>'}${bate?'<i>⚠ horários batem</i>':''}</div>`}).join('');
}
function gerenteAbrir(){
  const g=S.gerente;if(!g)return;
  openForm(`<div class="mh"><h4>🧭 Semana de ${esc(g.semana)}</h4><span class="gr-foco">${esc(g.foco)}</span><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody gr">
  <div class="gr-pr">${(g.prioridades||[]).map((p,i)=>`<label class="gr-p p${i}"><input type="checkbox" data-gerente="${i}" ${p.feito?'checked':''}><em>${i+1} · ${esc(p.quando)}</em><b>${esc(p.t)}</b><small>${esc(p.d)}</small></label>`).join('')}</div>
  <div class="gr-wk">${grDias(g.ini)}</div>
  <div class="gr-3">
    <section><h5>Atenção</h5>${(g.atencao||[]).map(a=>`<div class="gr-a"><b>${esc(a.v)}</b><span>${esc(a.t)}</span></div>`).join('')}</section>
    <section><h5>Números de dezembro</h5><div class="gr-n">${(g.numeros||[]).map(x=>`<div><b>${esc(x.v)}</b><small>${esc(x.n)}</small></div>`).join('')}</div></section>
    <section><h5>Pode esperar</h5><div class="gr-es">${(g.esperar||[]).map(x=>`<span>${esc(x)}</span>`).join('')}</div></section>
  </div></div>`);
  $('#fb').classList.add('wide');
}
document.addEventListener('click',async e=>{
  const t=e.target.closest('[data-gerente]');if(!t||!S.gerente)return;
  if(t.dataset.gerente==='abrir')return gerenteAbrir();
  const p=S.gerente.prioridades[+t.dataset.gerente];p.feito=t.checked;
  try{await api('/rest/v1/settings?on_conflict=owner_id,key',{m:'POST',b:{key:'gerente',value:JSON.stringify(S.gerente)},h:{Prefer:'resolution=merge-duplicates,return=minimal'}});render()}
  catch(err){p.feito=!t.checked;t.checked=p.feito;alert(err.message)}
});
(function(){const s=document.createElement('style');s.textContent=`
.md-q .gr-btn{border:1px solid #d98e55;background:#d98e55;color:#17130f;font-weight:700}
#fb.wide:has(.gr){width:min(1120px,96vw);max-height:96vh}
.gr-foco{font-size:13px;color:#d98e55;border:1px solid #d98e5566;border-radius:99px;padding:4px 12px}
.gr{display:flex;flex-direction:column;gap:14px}
.gr-pr{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.gr .gr-p{position:relative;display:flex;flex-direction:column;gap:6px;margin:0;padding:14px 16px;border-radius:14px;border:1px solid var(--c);border-top-width:5px;background:color-mix(in srgb,var(--c) 12%,transparent);cursor:pointer;text-transform:none;letter-spacing:0}
.gr .p0{--c:#d98e55}.gr .p1{--c:#d9806f}.gr .p2{--c:#9aa86f}
.gr .gr-p input{position:absolute;right:12px;top:12px;width:22px;height:22px;accent-color:var(--c)}
.gr-p em{font-style:normal;font-size:12px;font-weight:700;letter-spacing:.08em;color:var(--c)}
.gr-p b{font-size:18px;line-height:1.25;color:var(--tx)}.gr-p small{font-size:12.5px;color:var(--tx2)}
.gr .gr-p:has(input:checked){opacity:.45}.gr-p:has(input:checked) b{text-decoration:line-through}
.gr-wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px}
.gr-d{display:flex;flex-direction:column;gap:5px;padding:9px 7px;border-radius:12px;border:1px solid var(--line);min-height:128px}
.gr-d>b{font-size:12px;text-transform:uppercase;letter-spacing:.06em;text-align:center}.gr-d.hj{border-color:#d98e55}
.gr-d.bate{border:2px solid #d9806f;background:#d9806f14}
.gr-d em{margin:auto;font-style:normal;font-size:12px;color:var(--tx3)}.gr-d i{font-style:normal;font-size:10.5px;color:#e59485;text-align:center;margin-top:auto}
.gr-ev{--c:#7fa7c9;display:block;padding:4px 7px;border-radius:7px;border-left:3px solid var(--c);background:color-mix(in srgb,var(--c) 18%,transparent);font-size:12.5px;font-weight:600;line-height:1.25}
.gr-ev small{display:block;font-size:10px;font-weight:400;color:var(--tx3)}
.gr-ev.live{--c:#d98e55}.gr-ev.video{--c:#9aa86f}.gr-ev.flix{--c:#b08fd0}
.gr-3{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:12px}
.gr-3 section{padding:12px 14px;border-radius:12px;border:1px solid var(--line)}
.gr h5{margin:0 0 8px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--tx3)}
.gr-a{display:flex;gap:10px;align-items:center;padding:5px 0}.gr-a b{flex:none;width:92px;font-size:16px;color:var(--gold)}.gr-a span{font-size:12.5px;line-height:1.3}
.gr-n{display:grid;grid-template-columns:1fr 1fr;gap:10px}.gr-n b{display:block;font-size:24px}.gr-n small{font-size:11.5px;color:var(--tx3)}
.gr-es{display:flex;flex-wrap:wrap;gap:6px}.gr-es span{font-size:12.5px;padding:5px 10px;border-radius:99px;border:1px dashed var(--line2);color:var(--tx2)}
@media(max-width:820px){.gr-pr,.gr-3{grid-template-columns:1fr}.gr-wk{grid-template-columns:repeat(2,1fr)}}
`;document.head.appendChild(s)})();
