/* Bigo$ · faixa de Inglês no Meu dia: lê as tarefas do projeto "Inglês" e a sequência do Duolingo; não guarda nada à parte */
(function(){
const FR=[["Can you give me a hand?","Pode me dar uma mão?"],["I'm on a roll.","Estou numa boa sequência."],["Let's call it a day.","Vamos encerrar por hoje."],["I'm running late.","Estou atrasado."],["That was a close call.","Foi por pouco."],["Hang in there.","Aguenta firme."],["I'm just getting started.","Estou só começando."],["Practice makes perfect.","A prática leva à perfeição."],["Heads up!","Atenção! Cuidado!"],["I've got your back.","Estou te dando cobertura."],["It's up to you.","Você que sabe."],["Never mind.","Deixa pra lá."],["I'm in the zone.","Estou concentrado, no ritmo."],["Fair enough.","Justo."],["Long story short...","Resumindo..."],["Thanks for stopping by.","Valeu por passar aqui."],["Stay tuned.","Fica ligado."],["Make yourself at home.","Fique à vontade."],["What are you up to?","O que você anda fazendo?"],["I can't wait.","Mal posso esperar."],["It slipped my mind.","Esqueci, me fugiu."],["Count me in.","Tô dentro."],["I'm not sure I follow.","Acho que não entendi."],["Could you say that again?","Pode repetir?"],["Piece of cake.","Moleza."],["Better late than never.","Antes tarde do que nunca."],["Take your time.","Sem pressa."],["That makes sense.","Faz sentido."],["I'm looking forward to it.","Estou ansioso por isso."],["Let's give it a shot.","Vamos tentar."],["We're out of time.","Acabou o tempo."],["Good game, well played.","Bom jogo, bem jogado."],["Watch your back!","Cuidado atrás de você!"],["I'm low on health.","Estou com pouca vida."],["Fall back!","Recuem!"],["Push the payload.","Empurrem a carga."],["I'll cover you.","Eu te cubro."],["Nice try.","Boa tentativa."],["Let's wrap it up.","Vamos finalizar."],["How's it going?","E aí, como vai?"],["Same here.","Eu também."],["It's worth it.","Vale a pena."]];
const MARCOS=[7,30,100,200,365];
const INICIO='2027-01-01'; /* antes disso a faixa não aparece e nada conta */
const tarefas=()=>S.tasks.filter(t=>t.project==='Inglês'&&/duolingo/i.test(t.title));
const conversas=()=>S.tasks.filter(t=>t.project==='Inglês'&&/^conversa/i.test(t.title));
/* meta de conversa por voz: só tem botão, não conta na sequência do Duolingo */
function conversa(td){
  const C=conversas(),ok=C.find(t=>t.done&&t.done_at&&local(t.done_at)===td),a=ok||C.filter(t=>!t.done).sort(tcmp)[0];
  if(!a)return '';
  return `<span class="en-c">🎙️ Conversa · 5 min<a href="https://claude.ai/new?q=${encodeURIComponent("Let's do our 5-minute English practice. I'm a beginner, correct me at the end.")}" target="_blank" rel="noopener">Abrir o Claude ↗</a><button data-ztk="${a.id}" class="${ok?'un':''}">${ok?'✓ feita · desfazer':'✓ Já fiz'}</button></span>`;
}
/* dias da sequência atual no Duolingo, de INICIO para cá */
function diasDuo(){
  const d=S.duo,out=[];if(!d||!d.ini||!d.fim)return out;
  for(let x=d.ini>INICIO?d.ini:INICIO;x<=d.fim&&x<=today();x=zadd(x,1))out.push(x);
  return out;
}
const local=iso=>{const d=new Date(iso);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function faixa(){
  const T=tarefas(),td=today();
  if(!T.length||td<INICIO)return '';
  const duo=diasDuo(),dias=new Set(T.filter(t=>t.done&&t.done_at).map(t=>local(t.done_at)).filter(x=>x>=INICIO).concat(duo));
  const feito=dias.has(td),auto=duo.includes(td);
  const alvo=feito?T.find(t=>t.done&&t.done_at&&local(t.done_at)===td):T.filter(t=>!t.done).sort(tcmp)[0];
  /* sequência: hoje ainda em aberto não zera */
  let seq=0;for(let x=feito?td:zadd(td,-1);dias.has(x);x=zadd(x,-1))seq++;
  const marco=MARCOS.find(m=>m>seq),falta=marco-seq;
  /* 4 semanas, de segunda a domingo, terminando na semana atual */
  const ini=zadd(zmonday(td),-21);
  const grade=Array.from({length:28},(_,i)=>{const x=zadd(ini,i),c=dias.has(x)?'ok':x===td?'hj':x>td?'fut':'';return `<i class="${c}" title="${fdm(x)}${dias.has(x)?' · feito':''}"></i>`}).join('');
  const n=Math.round(zdate(td)/864e5),[en,pt]=FR[n%FR.length];
  const C=2*Math.PI*30;
  return `<div class="panel md-en ${feito?'ok':''}">
  <div class="en-a"><svg viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="30" class="t"/>${feito?`<circle cx="38" cy="38" r="30" class="p" stroke-dasharray="${C} ${C}"/>`:''}<text x="38" y="${feito?45:40}" text-anchor="middle">${feito?'✓':'10'}</text>${feito?'':'<text x="38" y="52" text-anchor="middle" class="m">min</text>'}</svg>
    <div><small>INGLÊS · DUOLINGO</small><b>${feito?'Feito por hoje!':'10 minutinhos hoje'}</b><span><a href="https://www.duolingo.com/learn" target="_blank" rel="noopener">Abrir o Duolingo ↗</a>${auto?'<i class="en-ok">confirmado pelo Duolingo</i>':alvo?`<button data-ztk="${alvo.id}" class="${feito?'un':''}">${feito?'desfazer':'✓ Já fiz'}</button>`:''}</span>${conversa(td)}</div></div>
  <div class="en-s"><b>${seq}</b><small>${seq===1?'dia seguido':'dias seguidos'}</small><em>${marco?(falta===1?'falta 1':'faltam '+falta)+' para a marca de '+marco:'lenda do bigode'}</em></div>
  <div class="en-g"><div>${grade}</div><small>${dias.size*10} min no total</small></div>
  <div class="en-f"><small>FRASE DO DIA</small><b lang="en">${esc(en)}</b><span>${esc(pt)}</span></div>
</div>`;
}
/* busca a sequência e, se o Duolingo já contou hoje, conclui a tarefa sozinho */
async function sincronizar(){
  S.duo=null;const td=today();if(td<INICIO||!S.tok)return;
  try{
    /* fetch direto: uma falha aqui nunca pode derrubar o login */
    const r=await fetch(SB+'/functions/v1/duolingo',{headers:{apikey:KEY,Authorization:'Bearer '+S.tok},signal:AbortSignal.timeout(6000)});
    if(!r.ok)return;S.duo=await r.json();
    const fim=S.duo.fim,t=tarefas().filter(t=>!t.done).sort(tcmp)[0];
    if(!fim||!t||!t.due_date||t.due_date>fim)return;
    /* feito hoje: conclui; feito em outro dia sem abrir o Bigo$: só tira o atraso */
    const b=fim===td?{done:true,done_at:new Date().toISOString()}:t.due_date<td?{due_date:td}:null;
    if(!b)return;
    await api('/rest/v1/tasks?id=eq.'+t.id,{m:'PATCH',b,h:{Prefer:'return=minimal'}});
    S.tasks=await api('/rest/v1/tasks?select=*&order=created_at&limit=5000');
  }catch(e){}
}
const baseLoad=loadVida;
loadVida=async function(){await baseLoad();if(S.vidaOk)await sincronizar()};
const baseDia=meuDia;
meuDia=function(){
  const h=baseDia();
  return S.vidaOk?h.replace('</header>',()=>'</header>'+faixa()):h;
};
const s=document.createElement('style');s.textContent=`
.md .md-en{grid-column:1/-1;display:flex;flex-direction:row;justify-content:space-between;align-items:center;gap:14px 26px;padding:12px 18px;flex-wrap:wrap;overflow:visible;border-color:#d98e55aa}
.md .md-en.ok{border-color:#7fb08d66}
@media(min-width:1101px){.md:has(>.md-en){grid-template-rows:clamp(170px,23vh,230px) max-content minmax(230px,1fr) minmax(230px,1fr)}}
.md-en small{font-size:10.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--tx3)}
.en-a{display:flex;align-items:center;gap:14px}.en-a svg{width:74px;height:74px;flex:none}
.en-a circle{fill:none;stroke-width:7}.en-a .t{stroke:var(--s3)}.en-a .p{stroke:var(--pos)}
.en-a text{fill:var(--tx);font-size:21px;font-weight:600}.en-a text.m{font-size:10px;fill:var(--tx3);font-weight:400}
.en-a b{display:block;font-size:18px;margin:2px 0 7px}.en-a span{display:flex;gap:8px;align-items:center}
.en-a a,.en-a button{border:1px solid var(--line2);border-radius:99px;padding:5px 13px;font-size:12px;color:var(--tx);text-decoration:none}
.en-a a{background:#d98e55;border-color:#d98e55;color:#17130f;font-weight:600}
.en-a span.en-c{margin-top:8px;font-size:12px;color:var(--tx2)}
.en-ok{font-style:normal;font-size:12px;color:var(--pos)}
.en-a button:hover{border-color:var(--pos)}.en-a button.un{border:0;color:var(--tx3);padding:5px 4px}
.en-s{text-align:center;min-width:130px}.en-s b{display:block;font-size:34px;font-weight:600;line-height:1;color:var(--ember)}.en-s em{display:block;font-style:normal;font-size:11.5px;color:var(--tx2);margin-top:3px}
.en-g>div{display:grid;grid-template-columns:repeat(7,15px);gap:4px;margin-bottom:4px}
.en-g i{height:11px;border-radius:3px;background:var(--s3)}.en-g i.ok{background:var(--pos)}.en-g i.hj{background:transparent;box-shadow:inset 0 0 0 1.5px var(--ember)}.en-g i.fut{opacity:.4}
.en-f{flex:1;min-width:220px;border-left:1px solid var(--line);padding-left:22px}.en-f b{display:block;font-size:20px;font-weight:600;margin:3px 0 1px}.en-f span{font-size:13px;color:var(--tx2)}
`;document.head.appendChild(s);
})();
