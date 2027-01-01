/* BIGORNA · Gerente da semana. O relatório é escrito pelo Claude na tabela settings (chave gerente).
   Formato: {semana,gerado,resumo,prioridades:[{t,porque,feito}],atencao:[],esperar:[],numeros:[{n,v}]} */
function gerenteBtn(){
  const g=S.gerente;if(!g)return '';
  const f=(g.prioridades||[]).filter(p=>p.feito).length;
  return `<button class="gr-btn" data-gerente="abrir">🧭 Gerente da semana · ${f}/${(g.prioridades||[]).length}</button>`;
}
function gerenteAbrir(){
  const g=S.gerente;if(!g)return;
  const li=a=>(a||[]).map(x=>`<li>${esc(x)}</li>`).join('');
  openForm(`<div class="mh"><h4>🧭 Semana de ${esc(g.semana)}</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody gr">
  <p>${esc(g.resumo)}</p>
  <h5>3 prioridades</h5>${(g.prioridades||[]).map((p,i)=>`<label class="gr-p"><input type="checkbox" data-gerente="${i}" ${p.feito?'checked':''}><span><b>${esc(p.t)}</b><small>${esc(p.porque)}</small></span></label>`).join('')}
  <h5>Atenção</h5><ul>${li(g.atencao)}</ul>
  <h5>Pode esperar</h5><ul>${li(g.esperar)}</ul>
  <h5>Números</h5><div class="gr-n">${(g.numeros||[]).map(x=>`<div><b>${esc(x.v)}</b><small>${esc(x.n)}</small></div>`).join('')}</div>
  <small class="dim">Gerado em ${esc(g.gerado)}</small></div>`);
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
.gr h5{margin:16px 0 6px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:#d98e55}
.gr p{margin:0;line-height:1.5}.gr ul{margin:0;padding-left:18px;line-height:1.6}
.gr .gr-p{display:flex;gap:10px;align-items:flex-start;padding:9px 0;border-top:1px solid var(--line);cursor:pointer;text-transform:none;letter-spacing:0}
.gr .gr-p input{width:18px;height:18px;flex:none;margin-top:2px}.gr-p b{display:block;font-size:14.5px;color:var(--tx)}.gr-p small{display:block;color:var(--tx3);font-size:12.5px}
.gr-p input:checked+span b{text-decoration:line-through;color:var(--tx3)}
.gr-n{display:flex;flex-wrap:wrap;gap:18px;margin-bottom:12px}.gr-n b{display:block;font-size:20px}.gr-n small{font-size:11.5px;color:var(--tx3)}
`;document.head.appendChild(s)})();
