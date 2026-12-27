/* Foco no pôr do sol, "segure para pagar" e cartão de aniversário. Carregado por último. */
(function(){const s=document.createElement('style');s.textContent=`
.md-b>div.md-sol{position:absolute;right:232px;bottom:10px;padding:0;margin:0;z-index:3;display:flex;gap:5px;align-items:center}
.md-sol button{border:1px solid #ffffff2e;background:#101215bb;color:#e8eaed;border-radius:99px;padding:5px 12px;font-size:12px}
.md-sol button:hover{border-color:#d98e55}
.md-b>div.md-sol.on{top:10px;bottom:10px;width:270px;flex-direction:column;justify-content:space-between;gap:0;padding:0 0 8px;border-radius:14px;overflow:hidden;border:1px solid #ffffff2e;background:linear-gradient(#2b2a3f,#7a4a45 70%,#c97c4a)}
.md-b:has(>.md-sol.on)>.md-so{display:none}
.sol-ceu{position:relative;flex:1;align-self:stretch;min-height:0}
.sol-ceu i{position:absolute;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;background:radial-gradient(circle,#fff3cf,#ffc15e 60%,#e98a3d);box-shadow:0 0 26px 8px #ffb04a77;transition:left 1s linear,top 1s linear}
.sol-ceu svg{position:absolute;left:0;bottom:-1px;width:100%;height:30px}
.sol-t{position:absolute;left:12px;top:8px;font-size:30px;font-weight:600;line-height:1;text-shadow:0 2px 8px #0009;font-variant-numeric:tabular-nums}
.sol-n{position:absolute;left:12px;top:42px;max-width:190px;font-size:11.5px;color:#f1e6d8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px #000}
.sol-b{display:flex;gap:6px;justify-content:center;align-self:stretch;background:#1c1d24;padding-top:8px}
.md-sol.fim .sol-t{animation:solFim 1s ease-in-out infinite alternate}@keyframes solFim{to{color:#ffd08a}}
@media(max-width:1800px){.md-b>div.md-sol.on{width:156px;right:10px;bottom:44px}.sol-n{max-width:136px}.md-sol.on button{padding:3px 8px;font-size:11px}}
@media(max-width:1100px){.md-b>div.md-sol{display:none}}
[data-ipay],[data-payv],[data-paid]{position:relative;overflow:hidden;touch-action:none;user-select:none}
[data-ipay]::after,[data-payv]::after,[data-paid]::after{content:'';position:absolute;inset:0;background:var(--pos);opacity:.55;transform-origin:left;transform:scaleX(0);pointer-events:none}
.segurando::after{transform:scaleX(1)!important;transition:transform .7s linear}
#seg-dica{position:fixed;z-index:999;transform:translate(-50%,-100%);background:#101215;border:1px solid var(--pos);color:#e8eaed;font-size:12px;padding:4px 10px;border-radius:8px;pointer-events:none;white-space:nowrap}
.md-sol button.bolo-b{border-color:#d9899f;background:#5a2f3ddd}
.pc{position:relative;background:#f1e6d8;color:#2a2320;border-radius:12px;padding:18px;border:6px solid #fff8ee;box-shadow:0 6px 20px #0006}
.pc h5{margin:0 40px 10px 0;font:italic 20px Georgia,serif}.pc .bl{position:absolute;right:12px;top:12px}
.pc textarea{background:transparent;border:0;border-top:1px dashed #b9a58c;border-radius:0;color:#2a2320;min-height:130px;padding:10px 0 0}
.an-ok{font-style:normal;font-size:11px;color:var(--pos)}`;document.head.appendChild(s)})();

/* ---------- foco: o sol se põe no tempo escolhido ---------- */
const solLer=()=>{try{return JSON.parse(localStorage.getItem('tj_sol'))}catch(e){return null}};
const solGravar=v=>{try{v?localStorage.setItem('tj_sol',JSON.stringify(v)):localStorage.removeItem('tj_sol')}catch(e){}};
const solTitulo=document.title;let solEscolhendo=false;
function solMiolo(){
  const f=solLer(),niver=S.vidaOk?anivDe(today()):[];
  const bolos=curto=>niver.map(a=>`<button class="bolo-b" data-zed="aniver:${a.id}" title="Parabéns, ${esc(a.name)}">🎂${curto?'':' '+esc(a.name)}</button>`).join('');
  if(!f)return (solEscolhendo?[15,25,45,60].map(m=>`<button data-sol="${m}">${m} min</button>`).join('')+'<button data-sol="x" aria-label="Fechar">×</button>':bolos()+'<button data-sol="abrir">☀ Foco</button>');
  const t=typeof foco==='function'&&foco(),tk=t&&S.tasks.find(x=>x.id===t.id);
  return `<div class="sol-ceu"><i></i><span class="sol-t"></span><span class="sol-n">${esc(tk?tk.title:'Foco de '+f.min+' min')}</span><svg viewBox="0 0 270 30" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16Q60 0 130 15T270 9V30H0z" fill="#3c2f33"/><path d="M0 25Q90 9 170 22T270 19V30H0z" fill="#1c1d24"/></svg></div><div class="sol-b"><button data-sol="mais">+5 min</button><button data-sol="parar">Parar</button>${bolos(1)}</div>`;
}
function solBip(){try{const a=new AudioContext();[523,659,784].forEach((hz,i)=>{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.28;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.8);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.85)});setTimeout(()=>a.close(),2000)}catch(e){}}
function solTique(){
  const f=solLer();if(!f){if(document.title!==solTitulo)document.title=solTitulo;return}
  const tot=f.min*6e4,resta=Math.max(0,f.ini+tot-Date.now()),p=1-resta/tot,s=Math.ceil(resta/1000),txt=resta?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):'Feito!';
  if(!resta&&!f.tocou){f.tocou=1;solGravar(f);solBip()}
  document.title=resta?'☀ '+txt+' · BIGORNA':'✓ Foco concluído · BIGORNA';
  const b=document.querySelector('.md-sol');if(!b)return;
  b.classList.toggle('fim',!resta);
  const sol=b.querySelector('.sol-ceu i'),t=b.querySelector('.sol-t');
  if(sol){sol.style.left=(70+18*p)+'%';sol.style.top=(20+82*p*p)+'%';t.textContent=txt}
}
function solDesenha(){const b=document.querySelector('.md-sol');if(!b)return;b.classList.toggle('on',!!solLer());b.innerHTML=solMiolo();solTique()}
setInterval(solTique,1000);
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-sol]');if(!b)return;const k=b.dataset.sol;let f=solLer();
  if(k==='abrir')solEscolhendo=true;
  else if(k==='x')solEscolhendo=false;
  else if(k==='parar'){solGravar(null);solEscolhendo=false}
  else if(k==='mais'&&f){const fim=Math.max(Date.now(),f.ini+f.min*6e4)+3e5;f.min=Math.round((fim-f.ini)/6e4);f.tocou=0;solGravar(f)}
  else if(+k){solGravar({ini:Date.now(),min:+k});solEscolhendo=false}
  solDesenha();
});

/* ---------- segure para pagar (teclado continua com um toque) ---------- */
const PAGA='[data-ipay],[data-payv],[data-paid]';
let segT=null,segEl=null,segLivre=null;
function segSolta(){clearTimeout(segT);if(segEl)segEl.classList.remove('segurando');segEl=null}
function segDica(el){
  document.getElementById('seg-dica')?.remove();
  const r=el.getBoundingClientRect(),d=document.createElement('div');d.id='seg-dica';d.textContent='Segure para pagar';
  d.style.left=Math.min(innerWidth-70,r.left+r.width/2)+'px';d.style.top=(r.top-6)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1400);
}
addEventListener('pointerdown',e=>{
  const el=e.target.closest&&e.target.closest(PAGA);if(!el||e.button)return;
  segSolta();segEl=el;el.classList.add('segurando');
  segT=setTimeout(()=>{segSolta();segLivre=el;el.click()},720);
},true);
['pointerup','pointercancel','scroll','blur'].forEach(n=>addEventListener(n,segSolta,true));
addEventListener('pointermove',e=>{if(segEl&&!segEl.contains(document.elementFromPoint(e.clientX,e.clientY)))segSolta()},true);
addEventListener('click',e=>{
  const el=e.target.closest&&e.target.closest(PAGA);if(!el)return;
  if(el===segLivre){segLivre=null;return}
  if(e.detail===0)return;
  e.preventDefault();e.stopImmediatePropagation();segDica(el);
},true);

/* ---------- cartão de aniversário: o texto é seu, o dia só entrega ---------- */
function anivCartao(a){
  openForm(`<div class="mh"><h4>Hoje é o dia 🎂</h4><button class="xb" data-close="1" aria-label="Fechar">×</button></div><div class="mbody">
  <div class="pc">${bolo(30)}<h5>Para ${esc(a.name)},</h5><textarea id="pc_t" placeholder="Escreva do seu jeito…">${esc(a.message||'')}</textarea></div>
  <div class="err" id="pc_e"></div><div class="acts"><button class="btn ghost" id="pc_ed" style="margin-right:auto">Editar dados</button><button class="btn" id="pc_ok">Salvar e copiar</button></div></div>`);
  $('#pc_ed').onclick=()=>anivForm(a.id);
  $('#pc_ok').onclick=async e=>{
    const t=$('#pc_t').value.trim(),b=e.currentTarget;if(!t){$('#pc_e').textContent='Escreva a mensagem primeiro.';return}
    try{await navigator.clipboard.writeText(t);
      await api('/rest/v1/birthdays?id=eq.'+a.id,{m:'PATCH',b:{message:t},h:{Prefer:'return=minimal'}});a.message=t;b.textContent='Copiado ✓'}catch(err){$('#pc_e').textContent=err.message}
  };
}

/* ---------- Meu dia ---------- */
const diaSemFoco=meuDia;
meuDia=function(){
  let h=diaSemFoco();
  return h.replace('</header>',()=>`<div class="md-sol ${solLer()?'on':''}">${solMiolo()}</div></header>`);
};
new MutationObserver(()=>{const t=document.querySelector('.md-sol .sol-t');if(t&&!t.textContent)solTique()}).observe(document.body,{childList:true,subtree:true});
