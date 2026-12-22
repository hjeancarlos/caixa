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
  if(spBusy)return;spBusy=true;spErro='';spDesenha();
  try{const f=await spSorteia();await spGrava({dia:today(),faixa:f,curtiu:false,vistas:[f.id].concat((S.musica&&S.musica.vistas)||[]).slice(0,400)})}
  catch(e){spErro=e.message}
  spBusy=false;spDesenha();
}
async function spCurtir(){
  const m=S.musica;if(!m||m.curtiu)return;
  try{await sp('/me/library?uris='+encodeURIComponent('spotify:track:'+m.faixa.id),{method:'PUT'});await spGrava({...m,curtiu:true})}
  catch(e){spErro=e.message}
  spDesenha();
}
function musicaMiolo(){
  const aviso=spErro?`<small class="md-mu-e">${esc(spErro)}</small>`:'';
  if(!spLe('sp_bigo'))return `<button class="md-mu-b" data-sp="entrar">♫ Ligar música do dia</button>${aviso}`;
  const m=S.musica;
  if(!m||m.dia!==today()){
    if(!spBusy&&!spErro&&S.vidaOk)setTimeout(spNova,0);
    return spErro?`${aviso}<button class="md-mu-b" data-sp="outra">Tentar de novo</button>`:'<small class="md-mu-e">Sorteando a música de hoje…</small>';
  }
  const f=m.faixa,link='https://open.spotify.com/track/'+encodeURIComponent(f.id),toca=spTocando&&spUri==='spotify:track:'+f.id;
  spCarrega('spotify:track:'+f.id);
  return `<div class="md-gl">${f.capa?`<img src="${esc(f.capa)}" alt="">`:''}
  <a href="${link}" target="_blank" rel="noopener" title="Abrir no Spotify: ${esc(f.nome)} · ${esc(f.artista)}"><b>${esc(f.nome)}</b><small>${esc(f.artista)}</small><i>Spotify ↗</i></a>
  <div class="md-mu-a"><button data-sp="tocar" title="${toca?'Pausar':'Tocar'}">${toca?'❚❚':'▶'}</button><button data-sp="curtir" title="${m.curtiu?'Já está nas curtidas':'Curti'}" class="${m.curtiu?'on':''}">${m.curtiu?'♥':'♡'}</button><button data-sp="outra" title="Outra" ${spBusy?'disabled':''}>${spBusy?'…':'↻'}</button></div></div>${aviso}`;
}
/* o player do Spotify fica fora da tela, no body: redesenhar o Meu dia não corta a música */
let spCtl=null,spUri='',spTocando=false,spApi=false;
function spCarrega(uri){
  if(spUri===uri)return;spUri=uri;spTocando=false;
  if(spCtl){spCtl.loadUri(uri);return}
  if(spApi)return;spApi=true;
  const box=document.createElement('div');box.setAttribute('aria-hidden','true');box.style.cssText='position:fixed;left:-9999px;bottom:0;width:300px;height:80px';
  const alvo=document.createElement('div');box.appendChild(alvo);document.body.appendChild(box);
  window.onSpotifyIframeApiReady=A=>A.createController(alvo,{uri:spUri,width:300,height:80},c=>{
    spCtl=c;c.addListener('playback_update',e=>{const t=!e.data.isPaused;if(t!==spTocando){spTocando=t;spDesenha()}});
  });
  const sc=document.createElement('script');sc.src='https://open.spotify.com/embed/iframe-api/v1';sc.async=true;document.body.appendChild(sc);
}
function spTocar(){if(spCtl)spCtl.togglePlay();else if(S.musica)window.open('https://open.spotify.com/track/'+S.musica.faixa.id,'_blank','noopener')}
const musicaBox=()=>`<div class="md-mu">${musicaMiolo()}</div>`;
function spDesenha(){const e=document.querySelector('.md-mu');if(e)e.innerHTML=musicaMiolo()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sp]');if(!b)return;({entrar:spEntrar,outra:spNova,curtir:spCurtir,tocar:spTocar})[b.dataset.sp]()});
(function(){const s=document.createElement('style');s.textContent=`
.md-b>.md-so,.md-b:has(>.md-cz)>.md-so{position:absolute;margin:0;padding:0;right:220px;top:50%;transform:translateY(-50%);width:270px;display:flex;flex-direction:column;gap:10px}
.md-so .md-fr{margin:0;padding:0;border:0;background:none;text-align:right}
.md-so .md-fr p{margin:0;font:italic 16px/1.35 Georgia,serif;color:#eadfce;text-shadow:0 1px 4px #000}
.md-mu{display:flex;flex-direction:column;align-items:flex-end;gap:6px;min-width:0}
.md-gl{box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:8px;border-radius:14px;background:#ffffff0f;border:1px solid #ffffff1f;backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);color:#e8eaed}
.md-gl img{width:42px;height:42px;border-radius:8px;flex:none}
.md-gl a{flex:1;min-width:0;color:inherit;text-decoration:none}
.md-gl a>*{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-gl a b{font-size:12.5px;font-weight:600}.md-gl a small{font-size:11.5px;color:#c9ced4;text-transform:none;letter-spacing:0}.md-gl a i{font-style:normal;font-size:9.5px;color:#a3aab3}
.md-mu-a{display:flex;gap:1px;flex:none}
.md-mu button{border:0;background:none;color:#e8eaed;border-radius:99px;min-width:26px;height:26px;padding:0 4px;font-size:13px;cursor:pointer}.md-mu button:hover{background:#ffffff1f}.md-mu button.on{color:#d98e55}
.md-mu button.md-mu-b{background:#ffffff0f;border:1px solid #ffffff1f;backdrop-filter:blur(14px);padding:0 12px;font-size:12px}
.md-mu-e{color:#c9ced4;text-shadow:0 1px 3px #000}
@media(max-width:1800px){.md-b>.md-so,.md-b:has(>.md-cz)>.md-so{right:14px}.md-so .md-fr{display:none}}
@media(max-width:1100px){.md-b>.md-so,.md-b:has(>.md-cz)>.md-so{display:none}}
`;document.head.appendChild(s)})();
