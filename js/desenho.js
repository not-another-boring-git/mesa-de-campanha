/* Desenhos: etiqueta, planta do pavilhão, azulejo e folhas dos documentos */
window.esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* a forma também diz o estado, para quem não distingue as cores */
const FORMA={cri:'14,2 34,2 46,14 46,34 34,46 14,46 2,34 2,14',duv:'24,1.5 45,13 45,35 24,46.5 3,35 3,13',avi:'3,3 45,3 45,45 3,45'};
window.etiqueta=(n,v,c='')=>`<svg class="etq e-${v} ${c}" viewBox="0 0 48 48" role="img" aria-label="${n}, ${DB.EST[v]}">${FORMA[v]?`<polygon points="${FORMA[v]}"/>`:'<circle cx="24" cy="24" r="21.5"/>'}<text x="24" y="30.5" text-anchor="middle">${n}</text></svg>`;
window.pavilhao=(l,cls,o={})=>{const n=l.length;if(!n)return '';
 const lin=n<=6?1:n<=16?2:4,col=Math.ceil(n/lin),T=644;let g='',y=62,k=0,fim=0;const ys=[];
 for(let r=0;r<lin&&k<n;r++){const f=l.slice(k,k+col);k+=col;const w=f.map((_,i)=>(i*3+r*5)%7===2?1.55:1),t=w.reduce((a,b)=>a+b);let x=78;ys.push(y);
  f.forEach((s,i)=>{const L=w[i]/t*T,c=cls(s);g+=`<g class="pv ${c}"${o.acao?` data-a="${o.acao}" data-id="${s.id}" tabindex="0" role="button"`:''}><title>${s.n}${s.exp?', '+esc(s.exp):''}${o.tit?', '+esc(o.tit(s)):''}</title><rect x="${x.toFixed(1)}" y="${y}" width="${L.toFixed(1)}" height="60"/><text x="${(x+L/2).toFixed(1)}" y="${y+36}" text-anchor="middle"${col>12?' style="font-size:13.5px"':''}>${s.n}</text></g>`;x+=L});
  fim=y+60;y+=r%2?118:60}
 const H=fim+44,ex=[78,226,374,522,722].map((x,i)=>`<path d="M${x} 28V${H-12}"/><circle cx="${x}" cy="17" r="11"/><text x="${x}" y="22" text-anchor="middle">${i+1}</text>`).join('');
 return `<svg class="pavilhao" viewBox="0 0 800 ${H+34}" role="group" aria-label="Planta ilustrativa do pavilhão"><defs><pattern id="hach" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="#FFD75E"/><path d="M0 0V7" stroke="#fff" stroke-width="2.4"/></pattern></defs><g class="eixo">${ex}</g><path class="parede" d="M350 ${H}H50V42H752V${H}H450"/><path class="porta" d="M350 ${H}A50 50 0 0 0 400 ${H+28}M450 ${H}A50 50 0 0 1 400 ${H+28}"/>${g}<g class="norte" transform="translate(776 ${H+14})"><circle r="13"/><path d="M0 -13L6 6L0 2L-6 6Z"/></g></svg>`};
/* azulejo próprio: arcos e diagonais de 45 graus, com a borda do octógono */
const COR=['#6B343A','#7A3F45','#4A2025','#C8553A','#E9D3C0','#5E8468','#F2C443'];
const PECA=[c=>`<path d="M0 0A60 60 0 0 1 60 60H36A36 36 0 0 0 0 24Z" fill="${c}"/>`,c=>`<path d="M0 0H18L60 42V60H42L0 18Z" fill="${c}"/>`,c=>`<path d="M0 60V24L24 0H60L0 60Z" fill="${c}"/>`,c=>`<path d="M60 60V0A60 60 0 0 0 0 60Z" fill="${c}"/>`,c=>`<path d="M0 0H60V18H34L18 34V60H0Z" fill="${c}"/>`,c=>`<path d="M30 0A30 30 0 0 1 0 30V0ZM60 30A30 30 0 0 0 30 60H60Z" fill="${c}"/>`];
window.azulejo=(cols,lins,sem=7,vivo=.34)=>{let r=sem,g='';const s=()=>(r=(r*16807)%2147483647)/2147483647;s();s();
 for(let y=0;y<lins;y++)for(let x=0;x<cols;x++){const viva=s()<vivo,c=viva?COR[3+Math.floor(s()*4)]:COR[Math.floor(s()*3)],p=PECA[Math.floor(s()*6)](c),q=Math.floor(s()*4)*90;
  g+=`<g transform="translate(${x*60} ${y*60})"><g class="az" style="transform:rotate(${q}deg)" data-q="${q}"><rect width="60" height="60" fill="${viva&&s()<.3?'#7A3F45':'#55262B'}"/>${p}</g></g>`}
 return `<svg class="azulejo" viewBox="0 0 ${cols*60} ${lins*60}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${g}</svg>`};
const fl=(r,v,on)=>`<div class="fl"><dt>${r}</dt><dd>${on?`<mark class="grifo">${esc(v)}</mark>`:esc(v)}</dd></div>`;
const FOTOS={'e1-112':'112','e1-118':'118','e1-130':'130','e1-133':'133'};
window.fotoDe=s=>'img/vistoria-'+(FOTOS[s.ev+'-'+s.n]||'abc'[s.n%3])+'.jpg';
window.folha=(s,tipo,hl)=>{const d=DB.doc(s,tipo),e=DB.emp(s.emp);
 if(tipo==='foto')return d||s.vis?`<figure class="fdoc ft"><img src="${fotoDe(s)}" alt="Foto ilustrativa do estande ${s.n}"><figcaption>${ico('camera')}Estande ${s.n}<span>Imagem ilustrativa</span></figcaption></figure>`:falta(s,tipo);
 if(!d)return falta(s,tipo);
 if(tipo==='planta')return `<svg class="fdoc" viewBox="0 0 840 594" role="img" aria-label="Planta fictícia do estande ${s.n}">${plantaSVG({n:s.n,exp:s.exp||'Expositor',autor:d.autor,reg:d.reg},hl,d.ileg)}</svg>`;
 return `<div class="fdoc a4"><h4>Registro de Responsabilidade Técnica</h4><p class="fsub">Documento fictício</p><dl>${fl('Responsável técnico',d.autor)}${fl('Registro','CAU '+d.reg)}${fl('Atividade',d.ativ+' de arquitetura de interiores',hl==='ativ')}${tipo==='exec'?fl('Montadora',e.nome,hl==='mont'):fl('Contratante',s.exp||'Expositor')}${fl('Local',d.local+', estande '+s.n,hl==='local')}</dl></div>`};
const falta=(s,t)=>`<div class="fdoc falta ${t==='planta'?'':'a4'}">${ico(DB.DOC[t][0])}<b>${DB.DOC[t][1]}<br>não recebido</b><button class="btn" data-a="anexar" data-id="${s.id}" data-t="${t}">${ico('paperclip')}Anexar</button></div>`;
