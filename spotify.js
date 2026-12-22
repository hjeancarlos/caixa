/* Música do dia: entra no Spotify com PKCE (sem client secret), sorteia uma faixa de um artista que não está nas suas mais ouvidas nem curtidas.
   Os tokens ficam só neste navegador (localStorage). A música escolhida do dia fica na tabela settings (chave "musica"). */
const SP_ID='5319d16b7c9945aa9106978e8989261d';
const SP_VOLTA=location.origin+location.pathname.replace(/index\.html$/,'');
const SP_ESCOPO='user-top-read user-library-read user-library-modify user-read-recently-played';
const SP_GEN=['rock','indie','pop','blues','folk','soul','metal','synthwave','jazz','mpb'];
let spBusy=false,spErro='',spGosto=null;
const spLe=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const spPoe=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

async function spEntrar(){
  const a=new Uint8Array(48);crypto.getRandomValues(a);
  const b64=x=>btoa(String.fromCharCode(...new Uint8Array(x))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const ver=b64(a),state=b64(a.slice(0,12).reverse());
  spPoe('sp_pkce',{ver,state});
  const ch=b64(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(ver)));
  location.href='https://accounts.spotify.com/authorize?'+new URLSearchParams({client_id:SP_ID,response_type:'code',redirect_uri:SP_VOLTA,scope:SP_ESCOPO,state,code_challenge_method:'S256',code_challenge:ch});
}
async function spToken(body){
  const r=await fetch('https://accounts.spotify.com/api/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:SP_ID,...body})});
  const j=await r.json().catch(()=>({}));
  if(!r.ok){if(j.error==='invalid_grant')spPoe('sp_bigo',null);throw new Error(j.error_description||j.error||'erro '+r.status)}
  const old=spLe('sp_bigo')||{};
  spPoe('sp_bigo',{a:j.access_token,r:j.refresh_token||old.r,ate:Date.now()+(j.expires_in-60)*1000});
}
/* volta do Spotify com ?code= */
const spVolta=(async()=>{
  const q=new URLSearchParams(location.search),p=spLe('sp_pkce');
  if(!p||q.get('state')!==p.state)return;
  spPoe('sp_pkce',null);history.replaceState(null,'',SP_VOLTA+location.hash);
  if(!q.get('code'))return;
  try{await spToken({grant_type:'authorization_code',code:q.get('code'),redirect_uri:SP_VOLTA,code_verifier:p.ver})}catch(e){spErro=e.message}
  spDesenha();
})();
async function sp(path,opt={}){
  let t=spLe('sp_bigo');if(!t)throw new Error('Spotify desligado');
  if(Date.now()>t.ate){await spToken({grant_type:'refresh_token',refresh_token:t.r});t=spLe('sp_bigo')}
  const r=await fetch('https://api.spotify.com/v1'+path,{...opt,headers:{Authorization:'Bearer '+t.a}});
  if(r.status===401)spPoe('sp_bigo',null);
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error((j.error&&j.error.message)||'Spotify '+r.status)}
  const txt=await r.text();return txt?JSON.parse(txt):null;
}
/* o que você já conhece + os gêneros do seu gosto */
async function spPerfil(){
  if(spGosto)return spGosto;
  const faixas=new Set(),art=new Set(),gen={};
  const marca=t=>{if(t){faixas.add(t.id);if(t.artists&&t.artists[0])art.add(t.artists[0].id)}};
  for(const tr of['short_term','medium_term','long_term']){
    const A=await sp('/me/top/artists?limit=50&time_range='+tr);
    A.items.forEach(a=>{art.add(a.id);(a.genres||[]).forEach(g=>gen[g]=(gen[g]||0)+1)});
    (await sp('/me/top/tracks?limit=50&time_range='+tr)).items.forEach(marca);
  }
  for(let o=0;o<500;o+=50){const L=await sp('/me/tracks?limit=50&offset='+o);L.items.forEach(x=>marca(x.track));if(!L.next)break}
  (await sp('/me/player/recently-played?limit=50')).items.forEach(x=>marca(x.track));
  return spGosto={faixas,art,gen};
}
const spUm=l=>l[Math.floor(Math.random()*l.length)];
async function spSorteia(){
  const P=await spPerfil(),vistas=new Set((S.musica&&S.musica.vistas)||[]);
  const meus=Object.entries(P.gen).flatMap(([g,n])=>Array(n).fill(g));
  for(let i=0;i<12;i++){
    const g=spUm(meus.length&&i<8?meus:SP_GEN),off=i%4===3?0:Math.floor(Math.random()*(i<4?150:50));
    const r=await sp('/search?type=track&limit=10&offset='+off+'&q='+encodeURIComponent('genre:"'+g+'"'));
    const ok=((r.tracks&&r.tracks.items)||[]).filter(t=>t&&!P.faixas.has(t.id)&&!vistas.has(t.id)&&t.artists.every(a=>!P.art.has(a.id)));
    if(!ok.length)continue;
    const t=spUm(ok),im=t.album.images||[];
    return{id:t.id,nome:t.name,artista:t.artists.map(a=>a.name).join(', '),genero:g,capa:(im[1]||im[0]||{}).url||''};
  }
  throw new Error('Não achei nada novo desta vez. Tente "outra".');
}
async function spGrava(m){
  S.musica=m;
  await api('/rest/v1/settings?on_conflict=owner_id,key',{m:'POST',b:{key:'musica',value:JSON.stringify(m)},h:{Prefer:'resolution=merge-duplicates,return=minimal'}});
}
async function spNova(){
  if(spBusy)return;spBusy=true;if(spPop){spFechar();spPop.remove();spPop=null}spErro='';spDesenha();
  try{const f=await spSorteia();await spGrava({dia:today(),faixa:f,curtiu:false,vistas:[f.id].concat((S.musica&&S.musica.vistas)||[]).slice(0,400)})}
  catch(e){spErro=e.message}
  spBusy=false;spDesenha();
}
async function spCurtir(){
  const m=S.musica;if(!m||m.curtiu)return;
  try{await sp('/me/library?uris='+encodeURIComponent('spotify:track:'+m.faixa.id),{method:'PUT'});await spGrava({...m,curtiu:true})}
  catch(e){spErro=e.message}
  spDesenha();spCoracao();
}
function musicaMiolo(){
  const aviso=spErro?`<small class="md-mu-e">${esc(spErro)}</small>`:'';
  if(!spLe('sp_bigo'))return `<button class="md-mu-b" data-sp="entrar">♫ Ligar música do dia</button>${aviso}`;
  const m=S.musica;
  if(!m||m.dia!==today()){
    if(!spBusy&&!spErro&&S.vidaOk)setTimeout(spNova,0);
    return spErro?`${aviso}<button class="md-mu-b" data-sp="outra">Tentar de novo</button>`:'<small class="md-mu-e">Sorteando a música de hoje…</small>';
  }
  const f=m.faixa,link='https://open.spotify.com/track/'+encodeURIComponent(f.id);
  return `<div class="md-gl">${f.capa?`<img src="${esc(f.capa)}" alt="">`:''}
  <a href="${link}" target="_blank" rel="noopener" title="Abrir no Spotify: ${esc(f.nome)} · ${esc(f.artista)}"><b>${esc(f.nome)}</b><small>${esc(f.artista)}</small></a>
  <div class="md-mu-a"><button data-sp="tocar" title="Abrir o player">▶</button><button data-sp="curtir" title="${m.curtiu?'Já está nas curtidas':'Curti'}" class="${m.curtiu?'on':''}">${m.curtiu?'♥':'♡'}</button><button data-sp="outra" title="Outra" ${spBusy?'disabled':''}>${spBusy?'…':'↻'}</button></div></div>${aviso}`;
}
/* o player oficial fica no body: fechar só tira da tela (a música continua) e redesenhar o Meu dia não corta o som */
let spPop=null;
function spFechar(){document.body.classList.remove('sp-aberto');if(spPop){spPop.style.left='-9999px';spPop.style.right='auto'}}
function spTocar(){
  const m=S.musica,card=document.querySelector('.md-gl');if(!m||!card)return;
  const id=m.faixa.id;
  if(!spPop){spPop=document.createElement('div');spPop.className='md-pop';document.body.appendChild(spPop)}
  if(spPop.dataset.id!==id){spPop.dataset.id=id;spPop.innerHTML=`<div class="md-pop-a"><button data-sp="fechar" title="Fechar (a música continua)">✕</button><button data-sp="curtir" title="Curti"></button><button data-sp="outra" title="Outra">↻</button></div><iframe title="Player do Spotify" src="https://open.spotify.com/embed/track/${encodeURIComponent(id)}?theme=0" height="80" allow="autoplay; encrypted-media; clipboard-write"></iframe>`}
  spCoracao();
  const r=card.getBoundingClientRect();
  Object.assign(spPop.style,{left:'auto',right:Math.max(8,innerWidth-r.right)+'px',top:(r.bottom-80)+'px'});
  document.body.classList.add('sp-aberto');
}
function spCoracao(){const b=spPop&&spPop.querySelector('[data-sp=curtir]');if(b){const c=S.musica&&S.musica.curtiu;b.textContent=c?'♥':'♡';b.className=c?'on':''}}
document.addEventListener('click',e=>{if(!e.target.closest('.md-mu,.md-pop'))spFechar()});
const musicaBox=()=>`<div class="md-mu">${musicaMiolo()}</div>`;
function spDesenha(){const e=document.querySelector('.md-mu');if(e)e.innerHTML=musicaMiolo()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;({entrar:spEntrar,outra:spNova,curtir:spCurtir,tocar:spTocar,fechar:spFechar})[b.dataset.sp]()});
(function(){const s=document.createElement('style');s.textContent=`
.md-b>.md-so,.md-b:has(>.md-cz)>.md-so{position:absolute;margin:0;padding:0;right:220px;top:calc(50% - 55px);width:270px}
.md-so .md-fr{margin:0;padding:0;border:0;background:none;text-align:right}
.md-so .md-fr p{margin:0;font:italic 16px/1.35 Georgia,serif;color:#eadfce;text-shadow:0 1px 4px #000}
.md-b>div.md-mu,.md-b:has(>.md-cz)>div.md-mu{position:absolute;right:10px;bottom:8px;margin:0;padding:0;width:208px;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.md-gl{box-sizing:border-box;width:100%;display:flex;align-items:center;gap:7px;padding:4px 5px 4px 4px;border-radius:11px;background:#10121555;border:1px solid #ffffff1a;backdrop-filter:blur(12px) saturate(1.2);-webkit-backdrop-filter:blur(12px) saturate(1.2);color:#e8eaed}
.md-gl img{width:30px;height:30px;border-radius:7px;flex:none}
.md-gl a{flex:1;min-width:0;color:inherit;text-decoration:none;line-height:1.25}
.md-gl a>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-gl a b{font-size:11.5px;font-weight:600}.md-gl a small{font-size:10.5px;color:#c9ced4;text-transform:none;letter-spacing:0}
.md-mu-a{display:flex;flex:none}
.md-mu button{border:0;background:none;color:#e8eaed;border-radius:99px;min-width:21px;height:22px;padding:0 2px;font-size:11.5px;cursor:pointer}.md-mu button:hover{background:#ffffff1f}.md-mu button.on{color:#d98e55}
.md-mu button.md-mu-b{background:#10121555;border:1px solid #ffffff1a;backdrop-filter:blur(12px);padding:0 10px}
.md-pop{position:fixed;left:-9999px;display:flex;align-items:stretch;gap:4px;height:80px;z-index:50}.md-pop iframe{width:270px;border:0;border-radius:12px}
.md-pop-a{display:flex;flex-direction:column;justify-content:space-between;padding:3px;border-radius:11px;background:#101215aa;border:1px solid #ffffff1a;backdrop-filter:blur(12px)}
.md-pop-a button{border:0;background:none;color:#e8eaed;border-radius:99px;width:22px;height:22px;padding:0;font-size:12px;cursor:pointer}.md-pop-a button:hover{background:#ffffff1f}.md-pop-a button.on{color:#d98e55}
.sp-aberto .md-mu{visibility:hidden}
.md-mu-e{font-size:10.5px;color:#c9ced4;text-shadow:0 1px 3px #000}
@media(max-width:1800px){.md-so{display:none}}
@media(max-width:1100px){.md-b>div.md-mu,.md-b:has(>.md-cz)>div.md-mu{display:none}}
`;document.head.appendChild(s)})();
