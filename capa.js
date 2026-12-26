/* ---------- BigoFlix: capa do evento do Discord + título e descrição prontos ---------- */
(function(){
const W=1600,H=640;
let C=null;
const img=src=>new Promise((ok,no)=>{const i=new Image();if(/^https?:/.test(src))i.crossOrigin='anonymous';i.onload=()=>ok(i);i.onerror=()=>no(new Error('Não consegui carregar uma imagem.'));i.src=src});
const dur=n=>n?(n>=60?Math.floor(n/60)+'h '+(n%60?n%60+'min':''):n+'min').trim():'';
const q=s=>document.querySelector('#cp '+s);
const FIXOS=['tam','tx','ty','marca'];   // título e logo ficam iguais de um filme para o outro
const lembrados=()=>{try{return JSON.parse(localStorage.getItem('tj_capa'))||{}}catch(e){return {}}};
const guardado=(n,val)=>FIXOS.includes(n)&&lembrados()[n]!=null?+lembrados()[n]:val;
function guardar(){try{localStorage.setItem('tj_capa',JSON.stringify(Object.fromEntries(FIXOS.map(n=>[n,q('[data-r="'+n+'"]').value]))))}catch(e){}}
function ima(i){   // gruda nos cortes: início, 25%, meio, 75% e fim
  const a=+i.min,t=+i.max-a,p=(i.value-a)/t,c=Math.round(p*4)/4;
  if(Math.abs(p-c)<.03)i.value=Math.round(a+c*t);
}

async function dados(m){
  let id=m.tmdb_id,tipo=m.kind==='filme'?'movie':'tv';
  if(!id){const x=(await tmdbBusca(m.title))[0];if(!x)throw new Error('Não achei esse título no TMDB. Abra o título, use a busca e salve.');id=x.id;tipo=x.media_type}
  const d=await tmdb('/'+tipo+'/'+id,{append_to_response:'images,'+(tipo==='movie'?'release_dates':'content_ratings'),include_image_language:'pt,en,null'});
  let cert='';
  if(tipo==='movie'){const br=((d.release_dates||{}).results||[]).find(r=>r.iso_3166_1==='BR');cert=((br&&br.release_dates)||[]).map(r=>r.certification).find(Boolean)||''}
  else cert=((((d.content_ratings||{}).results||[]).find(r=>r.iso_3166_1==='BR'))||{}).rating||'';
  const im=d.images||{},fundos=(im.backdrops||[]).slice().sort((a,b)=>(a.iso_639_1?1:0)-(b.iso_639_1?1:0)).slice(0,10).map(b=>b.file_path);
  if(!fundos.length&&d.backdrop_path)fundos.push(d.backdrop_path);
  const logos=(im.logos||[]).filter(l=>/\.png$/i.test(l.file_path));
  const logo=logos.find(l=>l.iso_639_1==='pt')||logos.find(l=>l.iso_639_1==='en')||logos[0];
  return {nome:d.title||d.name||m.title,sinopse:d.overview||m.overview||'',ano:(d.release_date||d.first_air_date||'').slice(0,4)||m.year||'',
    tempo:dur(d.runtime||(d.episode_run_time||[])[0]||m.runtime),generos:(d.genres||[]).slice(0,2).map(g=>g.name).join(', '),cert,fundos,logo:logo?logo.file_path:null};
}

function texto(d){
  const ficha=[d.ano,d.tempo,d.generos].filter(Boolean).join(' • ')+(d.cert?' | '+(/^\d+$/.test(d.cert)?d.cert+' anos':d.cert==='L'?'Livre':d.cert):'');
  const monta=s=>`🍿✨ O BIGOFLIX está de volta!
Apaga a luz, prepara a pipoca e vem curtir mais uma sessão de cinema com a galera.
A cada sessão um filme diferente, pra rir, chorar ou se emocionar juntos 💜

------------------------------------------
Sinopse:
${s}

${ficha}
------------------------------------------

💬 Chegue alguns minutos antes, pegue sua pipoca e aproveite a sessão 🍿`;
  let s=d.sinopse.trim();
  const sobra=monta(s).length-1000;   // limite do Discord na descrição do evento
  if(sobra>0)s=s.slice(0,Math.max(0,s.length-sobra-1)).replace(/\s+\S*$/,'')+'…';
  return monta(s);
}

function linhas(g,t,max){
  const out=[];let l='';
  for(const p of t.split(' ')){const n=l?l+' '+p:p;if(g.measureText(n).width>max&&l){out.push(l);l=p}else l=n}
  out.push(l);return out;
}
function desenha(){
  if(!C)return;
  const g=q('canvas').getContext('2d'),v=n=>+q('[data-r="'+n+'"]').value;
  g.shadowColor='transparent';g.fillStyle='#120c09';g.fillRect(0,0,W,H);
  if(C.fundo){
    const f=C.fundo,e=Math.max(W/f.width,H/f.height)*v('zoom')/100,w=f.width*e,h=f.height*e;
    g.drawImage(f,(W-w)*v('fx')/100,(H-h)*v('fy')/100,w,h);
  }
  const s=g.createLinearGradient(0,0,W,0);
  s.addColorStop(0,'rgba(12,8,6,.92)');s.addColorStop(.3,'rgba(12,8,6,.62)');s.addColorStop(.65,'rgba(12,8,6,0)');
  g.fillStyle=s;g.fillRect(0,0,W,H);
  g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=28;g.shadowOffsetY=10;
  const lh=v('marca'),lw=lh*C.marca.width/C.marca.height;
  g.drawImage(C.marca,110,(H-lh)/2,lw,lh);
  const modo=q('[data-r="titulo"]').value,cx=W*v('tx')/100,cy=H*v('ty')/100,larg=v('tam');
  if(modo==='arte'&&C.arte){
    const a=C.arte,e=Math.min(larg/a.width,H*.7/a.height);
    g.drawImage(a,cx-a.width*e/2,cy-a.height*e/2,a.width*e,a.height*e);
  }else if(modo!=='nada'){
    const tam=Math.round(larg/6);
    g.font='900 '+tam+'px Cinzel, Georgia, serif';g.textAlign='center';g.textBaseline='middle';
    const L=linhas(g,C.d.nome.toUpperCase(),larg);
    const cor=g.createLinearGradient(0,cy-tam*L.length/2,0,cy+tam*L.length/2);cor.addColorStop(0,'#fbe9c4');cor.addColorStop(1,'#e39a4a');
    g.fillStyle=cor;
    L.forEach((t,i)=>g.fillText(t,cx,cy+(i-(L.length-1)/2)*tam*1.1,larg));
  }
}
async function fundo(p){
  C.fundo=await img(TIMG+'w1280'+p);
  document.querySelectorAll('#cp [data-fd]').forEach(b=>b.classList.toggle('on',b.dataset.fd===p));
  desenha();
}
const fechar=()=>{const e=document.getElementById('cp');if(e)e.remove();C=null};

async function abrir(id){
  const m=(S.movies||[]).find(x=>x.id===id);if(!m)return;
  if(!S.tmdb){alert('Ligue a busca de capas (chave do TMDB) na aba BigoFlix primeiro.');return}
  fechar();
  const o=document.createElement('div');o.id='cp';o.className='modal on';
  o.innerHTML='<div class="cp-b"><p>Montando a capa de '+esc(m.title)+'…</p></div>';
  document.body.appendChild(o);
  try{
    const d=await dados(m);
    const [marca,arte]=await Promise.all([img('bigoflix.webp'),d.logo?img(TIMG+'w500'+d.logo).catch(()=>null):null,document.fonts.load('900 80px Cinzel').catch(()=>0)]);
    C={d,marca,arte,fundo:null};
    const ev=m.session_date&&flixEventos(m.session_date)[0];
    const quando=m.session_date?WDL[zdate(m.session_date).getDay()]+', '+fdm(m.session_date)+(ev&&ev.ev_time?' às '+ev.ev_time.slice(0,5):''):'sem data marcada';
    const r=(n,l,min,max,val)=>`<label>${l}<span class="cp-tk"><input type="range" data-r="${n}" min="${min}" max="${max}" value="${guardado(n,val)}" data-pad="${val}"></span></label>`;
    o.innerHTML=`<div class="cp-b">
<div class="mh"><h4>Evento do Discord · ${esc(d.nome)}</h4><button class="xb" data-cpx="fechar" aria-label="Fechar">×</button></div>
<div class="cp-v"><canvas width="${W}" height="${H}"></canvas><div class="cp-z"><span>o que passar daqui pode ser cortado na lista</span></div></div>
<div class="cp-g"><label><input type="checkbox" data-cpg checked> Mostrar área segura (não sai na imagem)</label><button class="btn sm ghost" data-cpx="padrao">Repor posições padrão</button></div>
<div class="cp-fd">${d.fundos.map(p=>`<button data-fd="${esc(p)}" style="background-image:url('${TIMG}w300${esc(p)}')" aria-label="Usar esta arte"></button>`).join('')||'<span>O TMDB não tem arte horizontal deste título. Use o botão “Minha imagem”.</span>'}</div>
<div class="cp-r">
<label>Título na capa<select data-r="titulo">${d.logo&&arte?'<option value="arte">Logo oficial do filme</option>':''}<option value="texto">Texto</option><option value="nada">Sem título</option></select></label>
${r('tam','Tamanho do título',250,900,520)}${r('tx','Título ↔',25,85,61)}${r('ty','Título ↕',15,85,50)}
${r('fx','Arte ↔',0,100,50)}${r('fy','Arte ↕',0,100,25)}${r('zoom','Zoom da arte',100,200,100)}${r('marca','Logo BigoFlix',260,600,480)}
</div>
<div class="cp-a"><button class="btn" data-cpx="baixar">⬇ Baixar capa</button><label class="btn ghost">Minha imagem<input type="file" accept="image/*" data-cpf hidden></label></div>
<div class="cp-t">
<label>Quando</label><div class="cp-q">${esc(quando)}</div>
<label>Título do evento <button class="btn sm ghost" data-cpx="t">Copiar</button></label><input data-cpv="t" value="${esc('BIGOFLIX | 🏆 '+d.nome)}">
<label>Descrição <button class="btn sm ghost" data-cpx="d">Copiar</button></label><textarea data-cpv="d" rows="12">${esc(texto(d))}</textarea>
</div></div>`;
    if(d.fundos.length)await fundo(d.fundos[0]);else desenha();
  }catch(e){o.innerHTML=`<div class="cp-b"><p>${esc(e.message)}</p><button class="btn ghost" data-cpx="fechar">Fechar</button></div>`}
}

async function acao(b){
  const k=b.dataset.cpx;
  if(k==='fechar')return fechar();
  if(k==='padrao'){
    document.querySelectorAll('#cp [data-pad]').forEach(i=>i.value=i.dataset.pad);
    try{localStorage.removeItem('tj_capa')}catch(e){}
    return desenha();
  }
  if(k==='baixar'){
    q('canvas').toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);
      a.download='bigoflix-'+C.d.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')+'.jpg';
      a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)},'image/jpeg',.92);
    return;
  }
  await navigator.clipboard.writeText(q('[data-cpv="'+k+'"]').value);
  b.textContent='Copiado ✓';setTimeout(()=>b.textContent='Copiar',1500);
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-capa]');
  if(a){e.stopPropagation();if(a.closest('#fm'))closeForm();abrir(a.dataset.capa);return}
  if(!e.target.closest('#cp'))return;
  const f=e.target.closest('[data-fd]');if(f){fundo(f.dataset.fd).catch(x=>alert(x.message));return}
  const b=e.target.closest('[data-cpx]');if(b)acao(b).catch(x=>alert(x.message));
},true);
document.addEventListener('input',e=>{const i=e.target;if(!i.matches('#cp [data-r]'))return;if(i.type==='range'){ima(i);if(FIXOS.includes(i.dataset.r))guardar()}desenha()});
document.addEventListener('change',e=>{
  if(e.target.matches('#cp [data-cpg]'))q('.cp-z').hidden=!e.target.checked;
  const i=e.target.closest('#cp [data-cpf]');if(!i||!i.files[0])return;
  const u=URL.createObjectURL(i.files[0]);
  img(u).then(x=>{C.fundo=x;desenha()}).catch(x=>alert(x.message));
});

const fo=document.createElement('link');fo.rel='stylesheet';fo.href='https://fonts.googleapis.com/css2?family=Cinzel:wght@900&display=swap';document.head.appendChild(fo);
const s=document.createElement('style');s.textContent=`
#cp{z-index:60}
.cp-b{width:min(860px,100%);max-height:94vh;overflow:auto;background:var(--s1);border:1px solid var(--line2);border-radius:18px;padding:16px 18px 20px;display:grid;gap:12px}
.cp-b .mh{padding:0}
.cp-v{position:relative;overflow:hidden;border-radius:12px}.cp-v canvas{display:block;width:100%;height:auto;background:#120c09}
.cp-z{position:absolute;inset:10% 6%;border:1px dashed #fff9;border-radius:4px;box-shadow:0 0 0 999px #0006;pointer-events:none}.cp-z[hidden]{display:none}.cp-z span{position:absolute;right:6px;bottom:3px;font-size:10px;color:#fffc;text-shadow:0 1px 3px #000}
.cp-g{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}.cp-g label{display:flex;align-items:center;gap:8px;margin:0;text-transform:none;letter-spacing:0;font-size:12px}.cp-g input{width:auto;margin:0}
.cp-tk{display:block;position:relative;padding:5px 0}.cp-tk::before{content:'';position:absolute;left:7px;right:7px;top:0;bottom:0;background:linear-gradient(90deg,var(--tx3) 2px,transparent 2px) 0 0/calc((100% - 2px) / 4) 100%}.cp-tk input{position:relative;display:block}
.cp-fd{display:flex;gap:8px;overflow-x:auto;padding-bottom:4px;font-size:12px;color:var(--tx3)}
.cp-fd button{flex:none;width:104px;height:58px;border-radius:8px;background:var(--s2) center/cover;border:2px solid transparent}.cp-fd button.on{border-color:var(--ember)}
.cp-r{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px 14px}.cp-r label{margin:0}.cp-r input,.cp-r select{width:100%}.cp-r input{padding:0;accent-color:var(--ember)}
.cp-a{display:flex;gap:10px}.cp-a label{margin:0;cursor:pointer;text-transform:none;letter-spacing:0;font-size:14px}
.cp-t{display:grid;gap:6px;border-top:1px solid var(--line);padding-top:10px}.cp-t label{display:flex;justify-content:space-between;align-items:center;margin:6px 0 0}.cp-t input,.cp-t textarea{width:100%}.cp-t textarea{resize:vertical;font:inherit;font-size:13px}.cp-q{font-size:14px}
.fx-capa{justify-self:start;margin-top:4px}
@media(max-width:720px){.cp-r{grid-template-columns:repeat(2,minmax(0,1fr))}}`;
document.head.appendChild(s);
})();
