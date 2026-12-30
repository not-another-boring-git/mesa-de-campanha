/* Ações, formulários e rotas */
{
const $=s=>document.querySelector(s),B=DB,view=$('#view'),md=$('#md'),ov=$('#ov');
const espera=ms=>new Promise(r=>setTimeout(r,ms)),RAPIDO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ev=()=>B.evento(B.D.ev)||B.D.eventos[0];
const sel=()=>B.est(UI.sel);
/* ---------- aviso rápido com desfazer ---------- */
let tT;const toast=(t,volta)=>{const e=$('#toast');clearTimeout(tT);e.innerHTML=`${ico('check')}<span>${esc(t)}</span>${volta?`<button data-a="desfazer">${ico('undo-2')}Desfazer</button>`:''}`;e.classList.add('on');tT=setTimeout(()=>e.classList.remove('on'),volta?6000:2600)};
let antes=null;
/* toda mudança passa por aqui: guarda como estava, muda, registra e redesenha */
const muda=(ic,t,fn,o={})=>{const s=JSON.stringify(B.D);if(fn()===false)return false;antes=s;B.log(ic,o.log||t);B.salvar();render();if(!o.quieto)toast(t,true);return true};
/* ---------- janela ---------- */
const abre=h=>{md.innerHTML=h;ov.classList.add('on');md.classList.add('on');(md.querySelector('input:not([type=file]),select,textarea')||md.querySelector('button'))?.focus()};
const fecha=()=>{ov.classList.remove('on');md.classList.remove('on')};
ov.onclick=fecha;
const topo=(ic,t)=>`<div class="mt0"><i>${ico(ic)}</i><h2>${t}</h2>${`<button class="ib" data-a="fecha" aria-label="Fechar">${ico('x')}</button>`}</div>`;
/* campos: [chave, rótulo, ícone, tipo, valor, opções] */
const form=(ic,tit,cs,ok,del)=>{abre(`${topo(ic,tit)}<form id="fm">${cs.map(([k,l,i,t,v,op,at])=>`<label class="cp"><span>${ico(i)}${l}</span>${t==='sel'?`<select name="${k}">${op.map(o=>`<option value="${esc(o[0])}"${String(o[0])===String(v)?' selected':''}>${esc(o[1])}</option>`).join('')}</select>`:`<input name="${k}" type="${t||'text'}" value="${esc(v)}" ${at||'required'}>`}</label>`).join('')}<p class="erro" id="fe" role="alert"></p><div class="mp">${del?`<button type="button" class="btn per" id="fd">${ico('trash-2')}Excluir</button>`:''}<button class="btn primary">${ico('check')}Salvar</button></div></form>`);
 $('#fm').onsubmit=e=>{e.preventDefault();const r=ok(Object.fromEntries(new FormData(e.target)));if(typeof r==='string'){$('#fe').textContent=r;return}fecha()};
 if(del)$('#fd').onclick=del};
const pergunta=(ic,t,txt,b,ok)=>{abre(`${topo(ic,t)}${txt?`<p class="mtx">${txt}</p>`:''}<div class="mp"><button class="btn" data-a="fecha">Cancelar</button><button class="btn per" id="pOk">${ico(ic)}${b}</button></div>`);$('#pOk').onclick=()=>{fecha();ok()}};
const vai=h=>{if(location.hash==='#'+h)render();else location.hash=h};
const limpaCaso=()=>{UI.doc='';UI.hl='';UI.ai=0;UI.z=1};
const abrirEst=i=>{const s=B.est(i);B.D.ev=s.ev;UI.sel=i;limpaCaso();UI.caso=true;vai('decidir')};
const segue=()=>{const s=sel();limpaCaso();if(s&&B.abertos(s).length)return;const f=B.fila(ev().id);UI.sel=f[0]?f[0].id:null};
/* ---------- receber ---------- */
const receber=async(lista,nome)=>{const e=ev();UI.ing=true;UI.ver='planta';render();const cel={};document.querySelectorAll('.pv').forEach(g=>cel[g.dataset.id]=g);const cont={},est=new Set();const N=lista.length,passo=RAPIDO?N:Math.max(1,Math.round(N/75));
 for(let i=0;i<N;i++){const d=lista[i];if(d.est&&!d.dup){cont[d.est]=(cont[d.est]||0)+1;if(cel[d.est])cel[d.est].setAttribute('class','pv r'+Math.min(3,cont[d.est]));if(d.tipo!=='foto')est.add(d.est)}
  if(i%passo===0||i===N-1){const b=$('#bar');if(!b)break;if($('#nRec'))$('#nRec').textContent=i+1;$('#nEst').textContent=est.size;b.style.width=(i+1)/N*100+'%';await espera(38)}}
 B.D.docs.push(...lista);if(e.lista)UI.fc='';const f=$('#fase');if(f){f.textContent='Conferindo';for(const s of B.doEv(e.id)){if(cel[s.id])cel[s.id].setAttribute('class','pv '+B.estado(s));if(!RAPIDO)await espera(26)}}
 UI.ing=null;B.log('hard-drive-download',N+' arquivos recebidos'+(nome?' de '+nome:''),e.id);B.salvar();if(rota()==='receber'&&ev().id===e.id)render();toast(N+' arquivos organizados')};
const tipoDe=n=>/\.(jpe?g|png|heic)$/i.test(n)?'foto':/exec/i.test(n)?'exec':/rrt|art/i.test(n)?'rrt':/planta|projeto/i.test(n)?'planta':'outro';
const enviados=fs=>{const e=ev(),l=B.doEv(e.id),r=[...fs].map(f=>{const t=tipoDe(f.name),m=(f.name.match(/\d{1,4}/g)||[]).map(Number),s=l.find(x=>m.includes(x.n)),d=s?B.fazDoc(s,t,'Enviado'):{id:B.id('d'),ev:e.id,est:null,tipo:t,origem:'Enviado',quando:B.agora()};d.nome=f.name;if(s&&t!=='outro')B.D.docs=B.D.docs.filter(x=>!(x.est===s.id&&x.tipo===t));return d});if(r.length)receber(r)};
/* ---------- lista oficial ---------- */
const poeLista=(t,nome,exemplo)=>{const e=ev(),r=B.lerLista(t);if(r.erro){toast(r.erro);return}
 const nv=r.linhas.filter(x=>!B.est1(e.id,x.n)).length;if(B.doEv(e.id).length+nv>80){toast('Este protótipo vai até 80 estandes por evento');return}
 UI.ver='planta';UI.fc='';muda('list-checks',pl(r.linhas.length,'estande','estandes')+' na lista'+(nv?', '+nv+' novos':''),()=>{B.importar(e.id,r.linhas,nome);if(exemplo)B.evento(e.id).lista.novos.forEach(i=>B.est(i).prob='nada')},{log:'Lista oficial recebida: '+r.linhas.length+' estandes, '+nv+' novos'+(r.rep.length?', repetidos na lista: '+r.rep.join(', '):'')+(r.semN?', '+r.semN+' linhas sem número':'')});
 if(r.rep.length||r.semN)toast((r.rep.length?'Repetidos na lista: '+r.rep.join(', ')+'. ':'')+(r.semN?pl(r.semN,'linha sem número','linhas sem número'):''))};
const leLista=async f=>{if(!f)return;if(/\.xlsx?$/i.test(f.name)){toast('Salve a planilha como CSV');return}const b=await f.arrayBuffer();let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('windows-1252').decode(b)}poeLista(t,f.name)};
/* ---------- formulários ---------- */
const evForm=e=>form('calendar-range',e?'Editar evento':'Novo evento',[['nome','Nome','calendar-range','text',e?e.nome:''],['local','Local','map','text',e?e.local:''],['org','Organizadora','users','text',e?e.org:''],['ini','Início','flag','date',e?e.ini:''],['fim','Fim','flag','date',e?e.fim:''],...(e?[]:[['n','Estandes','store','number',24,0,'required min="1" max="80"']])],v=>{if(v.fim<v.ini)return 'O fim vem antes do início.';
  if(e)muda('pencil','Evento atualizado',()=>Object.assign(B.evento(e.id),v));
  else muda('calendar-range','Evento criado',()=>{const i=B.id('e'),n=+v.n;delete v.n;B.D.eventos.push({id:i,nova:true,...v});B.estandes(i,n,101);B.D.ev=i;UI.sel=null;UI.vst=null;UI.vm=null},{log:'Evento criado: '+v.nome});if(!e)vai('receber')},
 e&&(()=>pergunta('trash-2','Excluir este evento?','Leva junto os estandes e os arquivos dele.','Excluir',()=>{muda('trash-2','Evento excluído',()=>{const D=B.D;D.eventos=D.eventos.filter(x=>x.id!==e.id);D.estandes=D.estandes.filter(x=>x.ev!==e.id);D.docs=D.docs.filter(x=>x.ev!==e.id);D.avisos=D.avisos.filter(x=>x.ev!==e.id);if(D.ev===e.id)D.ev=(D.eventos[0]||{}).id},{log:'Evento excluído: '+e.nome});vai('eventos')})));
const opEmp=()=>[['','A informar'],...B.D.empresas.map(e=>[e.id,e.nome])];
const estForm=s=>{const e=ev(),l=B.doEv(e.id);form('store',s?'Editar estande':'Novo estande',[['n','Número','store','number',s?s.n:l.length?Math.max(...l.map(x=>x.n))+1:101,0,'required min="1" max="9999"'],['exp','Expositor','users','text',s?s.exp:''],['emp','Montadora','building-2','sel',s?s.emp||'':'',opEmp()]],v=>{v.n=+v.n;if(l.some(x=>x.n===v.n&&x!==s))return 'Já existe o estande '+v.n+'.';if(!s&&l.length>=80)return 'O limite é de 80 estandes por evento.';v.emp=v.emp||null;
  muda('store',s?'Estande atualizado':'Estande criado',()=>{if(s)Object.assign(B.est(s.id),v);else{B.D.estandes.push({id:B.id('s'),ev:e.id,prob:null,...v});B.D.estandes.sort((a,b)=>a.ev===b.ev?a.n-b.n:0)}},{log:(s?'Estande atualizado: ':'Estande criado: ')+v.n})},
 s&&(()=>pergunta('trash-2','Excluir o estande '+s.n+'?','Os arquivos dele também saem.','Excluir',()=>{UI.sel=null;UI.vst=null;limpaCaso();muda('trash-2','Estande excluído',()=>{B.D.estandes=B.D.estandes.filter(x=>x.id!==s.id);B.D.docs=B.D.docs.filter(d=>d.est!==s.id)},{log:'Estande excluído: '+s.n})})))};
const docForm=d=>{const l=B.doEv(d.ev);form('file-text','Editar arquivo',[['nome','Nome','file-text','text',d.nome],['tipo','Tipo','layers','sel',d.tipo,Object.entries(B.DOC).map(([k,v])=>[k,v[1]])],['est','Estande','store','sel',d.est||'',[['','Sem estande'],...l.map(s=>[s.id,s.n+' '+s.exp])]]],v=>{guarda(d.id,v,'Arquivo atualizado')},()=>{fecha();delDoc(d.id)})};
const guarda=(i,v,t)=>muda('folder-input',t,()=>{const d=B.D.docs.find(x=>x.id===i),s=v.est?B.est(v.est):null;if(s&&(v.tipo!==d.tipo||!d.ativ&&!d.reg)&&v.tipo!=='outro'){const n=B.fazDoc(s,v.tipo,d.origem);Object.assign(d,n,{id:i})}Object.assign(d,{nome:v.nome,tipo:v.tipo,est:v.est||null})},{log:t+': '+v.nome});
const delDoc=i=>{const d=B.D.docs.find(x=>x.id===i);muda('trash-2','Arquivo excluído',()=>{B.D.docs=B.D.docs.filter(x=>x.id!==i&&x.dup!==i)},{log:'Arquivo excluído: '+d.nome})};
const empForm=c=>form('building-2',c?'Editar montadora':'Nova montadora',[['nome','Nome','building-2','text',c?c.nome:''],['cnpj','CNPJ','id-card','text',c?c.cnpj:''],['uf','Estado','map','sel',c?c.uf:'SP',['SP','RJ','MG','PR','SC','RS'].map(x=>[x,x])],['email','E-mail','at-sign','email',c?c.email:''],['reg','Registro','landmark','sel',c?c.reg:'consultar',[['ativo','Ativo'],['inativo','Responsável inativo'],['sem','Sem registro'],['consultar','A consultar']]],['fiscal','Fiscal','circle-user-round','sel',c?c.fiscal:B.FISCAIS[0],B.FISCAIS.map(x=>[x,x])]],v=>{if(B.D.empresas.some(x=>x!==c&&x.nome.toLowerCase()===v.nome.trim().toLowerCase()))return 'Essa montadora já existe.';muda('building-2',c?'Montadora atualizada':'Montadora criada',()=>{if(c)Object.assign(B.D.empresas.find(x=>x.id===c.id),v);else{const i=B.id('m');B.D.empresas.push({id:i,hist:[],...v});UI.emp=i;UI.q=''}},{log:(c?'Montadora atualizada: ':'Montadora criada: ')+v.nome})},
 c&&(()=>{const n=B.D.estandes.filter(s=>s.emp===c.id).length;if(n){$('#fe').textContent='Ela está em '+n+' estandes. Troque a montadora deles antes.';return}pergunta('trash-2','Excluir '+esc(c.nome)+'?','','Excluir',()=>{UI.emp=null;muda('trash-2','Montadora excluída',()=>{B.D.empresas=B.D.empresas.filter(x=>x.id!==c.id)},{log:'Montadora excluída: '+c.nome})})}));
/* ---------- decidir ---------- */
const decide=(d,j)=>{const s=sel(),al=B.abertos(s),a=al[UI.ai]||al[0],l=a.emp?B.irmaos(s,a.k):[s];muda(d==='sim'?'check':'x',(d==='sim'?'Confirmado':'Descartado')+(l.length>1?' em '+l.length+' estandes':''),()=>{l.forEach(x=>B.D.dec[x.id+'|'+a.k]={d,j,q:B.D.user.nome,h:B.agora()});segue()},{log:a.t+(d==='sim'?' confirmado: ':' descartado: ')+l.map(x=>x.n).join(', ')+'. '+j})};
const consulta=async(b,t)=>{b.disabled=true;b.innerHTML=ico('refresh-cw','gira')+t;await espera(1100)};
/* ---------- montadora ---------- */
const bom=(s,t)=>{B.D.docs=B.D.docs.filter(d=>!(d.est===s.id&&d.tipo===t));const n=B.fazDoc(s,t,'Montadora');if(t==='planta')n.reg='A20'+s.n+'-1';B.D.docs.push(n)};
const enviaUm=async t=>{antes=null;const P=UI.pt,s=B.est(P.s);Object.assign(P,{t,lendo:true,er:''});const tmp=B.fazDoc(s,t,'Montadora'),ruim=t==='exec'&&s.trocado;if(t==='planta')tmp.reg='A20'+s.n+'-1';if(ruim)tmp.ativ='Projeto';
 const g=B.D.docs;B.D.docs=[tmp,...g.filter(d=>!(d.est===s.id&&d.tipo===t))];P.prev=folha(s,t,'');render();P.prev2=folha(s,t,t==='planta'?'reg':'ativ');B.D.docs=g;
 await espera(RAPIDO?50:1300);P.lendo=false;if(ruim){P.er='Este é de projeto';P.prev=P.prev2;s.trocado=false;B.log('replace','RRT trocado, estande '+s.n,s.ev,B.emp(s.emp).nome);B.salvar();render();return false}
 P.prev=null;bom(s,t);B.log('upload','Enviou '+B.DOC[t][1]+', estande '+s.n,s.ev,B.emp(s.emp).nome);B.salvar();render();return true};
/* ---------- relatório ---------- */
const relatorio=()=>{const e=ev(),l=B.doEv(e.id),c=k=>l.filter(s=>B.estado(s)===k).length;return ['RELATÓRIO DE FISCALIZAÇÃO (rascunho, dados fictícios)',e.nome+', '+e.local+', '+datas(e)+' de '+e.ini.slice(0,4),'',l.length+' estandes: '+c('reg')+' regulares, '+c('avi')+' em aviso, '+(c('cri')+c('duv'))+' a decidir, '+c('esp')+' sem arquivo',...(e.lista?['Lista oficial: '+e.lista.n+' estandes. Sem documentos: '+(l.filter(s=>!B.temDocs(s)).map(s=>s.n).join(', ')||'nenhum')]:[]),'Visitados: '+l.filter(s=>s.vis).length+' de '+l.length,...l.filter(s=>s.disp&&Object.keys(s.disp).length).map(s=>'Estande '+s.n+', prova não registrada: '+Object.entries(s.disp).map(([k,j])=>B.KP[k][1].toLowerCase()+' ('+j.toLowerCase()+')').join(', ')),...B.avisar(e.id).filter(x=>B.aviso(x.id,e.id)).map(x=>{const v=B.aviso(x.id,e.id),k=B.situacao(x.id,e.id);return x.nome+': aviso em '+dia(v.env)+', prazo '+dia(v.prazo)+', '+(k==='enc'?v.fim.t==='not'?'em notificação':'caso encerrado':SIT[k][1].toLowerCase())}),'',...l.flatMap(s=>Object.keys(B.D.dec).filter(k=>k.startsWith(s.id+'|')).map(k=>{const d=B.D.dec[k],t=k.split('|')[1];return `Estande ${s.n}, ${s.exp} (${B.emp(s.emp).nome}): ${B.T[t][1]}. ${d.d==='sim'?B.resolvidos(s).includes(t)?'Regularizado':'Confirmado':'Descartado'} por ${d.q} em ${d.h}. ${d.j}`}))].join('\n')};
const copia=async t=>{try{await navigator.clipboard.writeText(t);toast('Texto copiado')}catch(e){toast('Este navegador não deixou copiar')}};
/* ---------- ações ---------- */
const A={
 fecha,desfazer(){if(antes){B.D=JSON.parse(antes);antes=null;B.salvar();limpaCaso();render();toast('Desfeito')}},
 entrar(el){const k=el.dataset.k;B.D.user={nome:el.dataset.n,k};B.salvar();if(k==='mont'){UI.pemp='forma';UI.de=null;UI.pt={}}vai(k==='mont'?'portal':'eventos')},
 sair(){B.D.user=null;B.salvar();vai('entrar')},
 zerar(){pergunta('rotate-ccw','Começar de novo?','Volta aos dados fictícios do início.','Recomeçar',()=>{B.zerar();Object.assign(UI,{sel:null,emp:null,vst:null,vm:null,fq:null,fc:'',pz:{},q:'',ver:'planta'});limpaCaso();vai('eventos');toast('Tudo como no início')})},
 evNovo(){evForm()},evEdit(el){evForm(B.evento(el.dataset.id))},
 evAbrir(el){B.D.ev=el.dataset.id;UI.sel=UI.vst=UI.emp=UI.vm=null;UI.fc='';UI.ver='planta';UI.q='';limpaCaso();B.salvar();const e=ev();vai(e.fim2?'encerrar':prox(e))},
 irEventos(){vai('eventos')},
 pasta(){receber(B.pasta(ev()),'pasta de exemplo')},
 listaEx(){poeLista(B.listaExemplo(ev()),'lista de exemplo',true)},
 listaTroca(){abre(`${topo('list-checks','Trocar a lista')}<div class="mp"><button class="btn" data-a="listaEx">Lista de exemplo</button><label class="btn primary">${ico('upload')}Escolher lista<input type="file" id="lis2" accept=".csv,.txt,.tsv"></label></div>`);$('#lis2').onchange=e=>{fecha();leLista(e.target.files[0])}},
 filtra(el){UI.ver='estandes';UI.fc=el.dataset.k;UI.q='';render()},
 difere(el){const s=B.est(el.dataset.id),d=B.cruz(s)==='div';abre(d?`${topo('git-compare','Quem montou o estande '+s.n+'?')}<div class="opc">${[['list-checks',B.emp(s.lis.emp).nome,'Na lista','lis'],['folder-open',B.emp(s.emp).nome,'Nos documentos','doc']].map(([i,t,x,k])=>`<button data-a="difereOk" data-id="${s.id}" data-k="${k}">${ico(i)}${esc(t)}<small>${x}</small></button>`).join('')}</div>`:`${topo('circle-question-mark','O estande '+s.n+' não está na lista')}<div class="opc"><button data-a="difereOk" data-id="${s.id}" data-k="feira">${ico('store')}Está na feira</button><button data-a="estEdit" data-id="${s.id}">${ico('pencil')}Corrigir o número</button></div>`)},
 difereOk(el){const s=B.est(el.dataset.id),k=el.dataset.k,nome=k==='lis'?B.emp(s.lis.emp).nome:B.emp(s.emp).nome;fecha();muda('list-checks','Estande '+s.n+' resolvido',()=>{const x=B.est(s.id);if(k==='lis')x.emp=x.lis.emp;else if(k==='doc')x.divOk=true;else x.foraOk=true},{log:'Estande '+s.n+(k==='feira'?' confirmado na feira, fora da lista':': montadora '+nome)})},
 pedir(){const e=ev(),l=B.grupo(e.id,'sem').filter(s=>!s.ped&&s.emp),m=[...new Set(l.map(s=>s.emp))];abre(`${topo('send','Pedir a '+pl(m.length,'montadora','montadoras'))}<ul class="pdm">${m.map(i=>`<li><b>${esc(B.emp(i).nome)}</b><span class="irm">${l.filter(s=>s.emp===i).map(s=>etiqueta(s.n,'esp','peq')).join('')}</span></li>`).join('')}</ul><p class="mtx">Envie a planta, o RRT de projeto e o RRT de execução pelo link.</p><div class="mp"><button class="btn" data-a="fecha">Cancelar</button><button class="btn primary" id="pdOk">${ico('send')}Enviar</button></div>`);$('#pdOk').onclick=()=>{fecha();muda('send','Pedido enviado',()=>{l.forEach(s=>B.est(s.id).ped=B.hoje(e))},{log:'Documentos pedidos a '+pl(m.length,'montadora','montadoras')+' (simulado): '+l.map(s=>s.n).join(', ')})}},
 modo(el){UI.vm=el.dataset.k;render()},
 eqMuda(fn,t){const e=ev();muda('users',t,()=>{const x=B.evento(e.id),q=B.equipe(x);x.eq={...q,f:q.f.slice(),fix:{...q.fix},ok:false};fn(x.eq)},{quieto:true})},
 eqN(el){A.eqMuda(q=>{q[el.dataset.k]=+el.dataset.v},'Equipe ajustada')},
 eqF(el){const n=el.dataset.n,q=B.equipe(ev());if(q.f.length===1&&q.f[0]===n){toast('Deixe ao menos um fiscal');return}A.eqMuda(x=>{x.f=B.FISCAIS.filter(f=>f===n?!x.f.includes(f):x.f.includes(f))},'Equipe ajustada')},
 eqOk(){const e=ev();UI.vm=UI.fq=null;UI.vst=null;muda('user-check','Estandes distribuídos',()=>B.distribuir(e.id),{log:'Estandes distribuídos: '+B.equipe(e).f.map(f=>f+' '+B.cobertura(e).por[f].length).join(', ')})},
 eqEst(el){const s=B.est(el.dataset.id);if(s.vis){toast('O estande '+s.n+' já foi visitado');return}abre(`${topo('user-check','Quem vê o estande '+s.n+'?')}<div class="opc">${[...B.equipe(ev()).f.map(f=>['circle-user-round',f,f]),['x','Fica de fora','-']].map(([i,t,k])=>`<button data-a="eqFix" data-id="${s.id}" data-k="${esc(k)}">${ico(i)}${esc(t)}</button>`).join('')}</div>`)},
 eqFix(el){fecha();A.eqMuda(q=>{q.fix[el.dataset.id]=el.dataset.k},'Fiscal do estande '+B.est(el.dataset.id).n+' escolhido')},
 rotaF(el){UI.fq=el.dataset.n;UI.vst=null;render()},
 semProva(el){const k=el.dataset.k;abre(`${topo('circle-x',B.KP[k][1]+': por que não deu?')}<div class="opc">${[['door-open','Acesso negado'],['users','Ninguém no local'],['store','Já desmontado']].map(([i,t])=>`<button data-a="semProvaOk" data-k="${k}" data-j="${t}">${ico(i)}${t}</button>`).join('')}</div>`)},
 semProvaOk(el){const s=B.est(UI.vst),k=el.dataset.k,j=el.dataset.j;fecha();muda('circle-x','Motivo registrado',()=>{const x=B.est(s.id);x.disp={...x.disp,[k]:j}},{log:'Estande '+s.n+', '+B.KP[k][1].toLowerCase()+' não registrado: '+j})},
 ver(el){UI.ver=el.dataset.k;UI.q='';render()},
 dups(){const l=B.D.docs.filter(d=>d.ev===ev().id&&d.dup);abre(`${topo('copy',l.length+' repetidos')}<ul class="tab">${l.map(d=>`<li><i class="d3 ok">${ico(B.DOC[d.tipo][0])}</i><div class="tn"><b>${esc(d.nome)}</b><span>${esc(d.origem)}</span></div>${d.est?etiqueta(B.est(d.est).n,B.estado(B.est(d.est)),'peq'):''}</li>`).join('')}</ul>`)},
 soltoOk(el){const d=B.D.docs.find(x=>x.id===el.dataset.id),v=$('#so-'+d.id).value;if(!v){$('#so-'+d.id).focus();toast('Escolha o estande');return}guarda(d.id,{nome:d.nome,tipo:d.tipo,est:v},'Guardado no estande '+B.est(v).n)},
 docEdit(el){docForm(B.D.docs.find(d=>d.id===el.dataset.id))},docDel(el){delDoc(el.dataset.id)},
 estNovo(){estForm()},estEdit(el){estForm(B.est(el.dataset.id))},
 abrirEst(el){abrirEst(el.dataset.id)},estSel(el){UI.sel=el.dataset.id;UI.caso=true;limpaCaso();render()},
 vst(el){UI.vst=el.dataset.id;render()},
 rede(){B.D.offline=!B.D.offline;B.salvar();render();if(!B.D.offline&&B.D.off.length)A.sync()},
 snap(el){const s=B.est(UI.vst),e=ev(),k=el.dataset.k;UI.flash=true;muda('camera',B.KP[k][1]+(B.D.offline?', guardado no celular':', registrado'),()=>{const x=B.est(s.id);if(k==='frente'){x.vis=true;B.evento(e.id).vist=true;if(!B.doc(x,'foto'))B.D.docs.push(B.fazDoc(x,'foto','Vistoria'))}else x.prov={...x.prov,[k]:B.agora()};if(x.disp){x.disp={...x.disp};delete x.disp[k]}if(B.D.offline&&!B.D.off.includes(x.id))B.D.off.push(x.id)},{log:B.KP[k][1]+', estande '+s.n});UI.flash=false},
 sync(){muda('upload','Fotos enviadas',()=>{B.D.off=[]})},
 voltaFila(){UI.caso=false;render()},
 prova(el){UI.doc=el.dataset.t;UI.hl=el.dataset.h;render()},
 motivo(el){limpaCaso();UI.ai=+el.dataset.i;render()},
 zoom(el){UI.z=Math.min(2.5,Math.max(1,UI.z+el.dataset.z*.5));render()},
 proximo(){UI.sel=null;limpaCaso();render()},
 sim(){const s=sel(),a=B.abertos(s)[UI.ai]||B.abertos(s)[0];decide('sim',a.k==='ilegivel'?'Pedir nova cópia':'Evidência conferida')},
 nao(){const op=[['file-check-2','Documento apresentado'],['scan-search','Erro de leitura'],['users','Outro responsável']];abre(`${topo('x','Por que descartar?')}<div class="opc">${op.map(([i,t])=>`<button data-a="naoOk" data-j="${t}">${ico(i)}${t}</button>`).join('')}</div><form id="oF" class="lin1"><input id="oI" placeholder="Outro motivo" aria-label="Outro motivo" minlength="4" required><button class="ib forte" aria-label="Descartar">${ico('check')}</button></form>`);$('#oF').onsubmit=e=>{e.preventDefault();const j=$('#oI').value.trim();fecha();decide('nao',j)}},
 naoOk(el){fecha();decide('nao',el.dataset.j)},
 desdec(el){const s=sel(),k=el.dataset.k;muda('undo-2','Decisão desfeita',()=>{delete B.D.dec[s.id+'|'+k];limpaCaso()},{log:'Decisão desfeita: '+B.T[k][1]+', estande '+s.n})},
 anexar(el){const s=B.est(el.dataset.id),t=el.dataset.t;muda('paperclip',B.DOC[t][1]+' anexado',()=>{if(t==='foto')s.vis=true;B.D.docs.push(B.fazDoc(B.est(s.id),t,'Fiscal'));limpaCaso();UI.doc=t},{log:B.DOC[t][1]+' anexado ao estande '+s.n})},
 async consultar(el){const s=sel(),c=B.emp(s.emp);await consulta(el,'Consultando');const uf=c.uf;abre(`${topo('landmark','O que diz o CREA-'+uf+'?')}<p class="mtx">${ico('id-card')}${esc(c.cnpj)}</p><div class="opc">${[['circle-check','Ativo','ativo'],['circle-question-mark','Responsável inativo','inativo'],['circle-x','Sem registro','sem']].map(([i,t,k])=>`<button data-a="consOk" data-k="${k}" data-t="${t}">${ico(i)}${t}</button>`).join('')}</div>`);el.disabled=false},
 consOk(el){const c=B.emp(sel().emp);fecha();muda('landmark','Consulta registrada',()=>{B.emp(c.id).reg=el.dataset.k;segue()},{log:c.nome+' no CREA-'+c.uf+': '+el.dataset.t+' (consulta simulada)'})},
 empAbrir(el){UI.emp=el.dataset.id;UI.q='';vai('montadoras')},empSel(el){UI.emp=el.dataset.id;render()},empNova(){empForm()},empEdit(el){empForm(B.emp(el.dataset.id))},
 avSel(el){UI.emp=el.dataset.id;render()},
 avEnviar(){const c=B.emp(UI.emp),e=ev(),txt=$('#txt').textContent.trim();muda('send','Aviso enviado',()=>{const h=B.hoje(e);B.D.avisos.push({emp:c.id,ev:e.id,txt,h:B.agora(),env:h,prazo:B.soma(h,UI.pz[c.id]||10)})},{log:'Aviso enviado a '+c.nome+', prazo de '+(UI.pz[c.id]||10)+' dias (simulado)'})},
 avPz(el){UI.pz[UI.emp]=Math.min(30,Math.max(5,(UI.pz[UI.emp]||10)+ +el.dataset.v));render()},
 passaTempo(){const e=ev();muda('flask-conical','Passaram 5 dias',()=>{const x=B.evento(e.id);x.hoje=B.soma(B.hoje(x),5)},{log:'Simulação: passaram 5 dias'})},
 avMais(){const c=B.emp(UI.emp),e=ev(),p=B.soma(B.hoje(e),5);muda('calendar-range','Novo prazo: '+dia(p),()=>{B.aviso(c.id,e.id).prazo=p},{log:'Novo prazo para '+c.nome+': '+dia(p)})},
 avNot(){const c=B.emp(UI.emp),e=ev();abre(`${topo('gavel','Encaminhar para notificação')}<p class="mtx">A notificação sai pelo SICCAU. Aqui fica o registro do caso.</p><form id="nF"><label class="cp"><span>${ico('file-text')}Número no SICCAU, se já tiver</span><input name="num" maxlength="40"></label><div class="mp"><button type="button" class="btn" data-a="fecha">Cancelar</button><button class="btn primary">${ico('gavel')}Encaminhar</button></div></form>`);$('#nF').onsubmit=x=>{x.preventDefault();const num=x.target.num.value.trim();fecha();muda('gavel',c.nome+' em notificação',()=>{B.aviso(c.id,e.id).fim={t:'not',num,h:B.agora(),q:B.D.user.nome}},{log:c.nome+' encaminhada para notificação'+(num?', '+num:'')})}},
 avConf(){const c=B.emp(UI.emp),e=ev(),l=B.doEv(e.id).filter(s=>s.emp===c.id&&B.resolvidos(s).length);abre(`${topo('circle-check','A resposta resolve?')}<ul class="tab">${l.map(s=>`<li>${etiqueta(s.n,B.estado(s))}<div class="tn"><b>${esc(s.exp)}</b><span>${B.resolvidos(s).map(k=>B.T[k][1]).join(', ')}</span></div>${ib('chevron-right','Abrir os documentos',`data-a="abrirEst" data-id="${s.id}"`)}</li>`).join('')}</ul><div class="mp"><button class="btn" data-a="fecha">Ainda não</button><button class="btn primary" id="cfOk">${ico('check')}Encerrar caso</button></div>`);$('#cfOk').onclick=()=>{fecha();muda('circle-check',c.nome+': caso encerrado',()=>{B.aviso(c.id,e.id).fim={t:'ok',h:B.agora(),q:B.D.user.nome}})}},
 avReabre(){const c=B.emp(UI.emp),e=ev();muda('undo-2','Caso reaberto',()=>{delete B.aviso(c.id,e.id).fim},{log:'Caso reaberto: '+c.nome})},
 avCopiar(){const c=B.emp(UI.emp),a=B.aviso(c.id,ev().id);copia('Para: '+c.email+'\n\n'+$('#txt').textContent.trim()+'\n\n'+B.doEv(ev().id).filter(s=>s.emp===c.id).flatMap(s=>B.confirmados(s).map(a=>'Estande '+s.n+': '+a.t)).join('\n')+'\n\nResponder até '+dia(a?a.prazo:B.soma(B.hoje(ev()),UI.pz[c.id]||10))+'\n\n'+c.fiscal)},
 portal(){UI.pemp=UI.emp;UI.de='avisar';UI.pt={};vai('portal')},
 ptSair(){if(UI.de){const d=UI.de;UI.de=null;vai(d)}else A.sair()},
 ptSel(el){if(UI.pt.lendo)return;UI.pt={s:el.dataset.id};render()},
 async ptEnviar(el){await enviaUm(el.dataset.t);const s=B.est(UI.pt.s);if(['planta','rrt','exec'].every(t=>B.doc(s,t))&&!UI.pt.er)toast('Estande '+s.n+' completo')},
 async ptTudo(){const s=B.est(UI.pt.s),l=[...document.querySelectorAll('[data-a=ptEnviar]')].map(b=>b.dataset.t);for(const t of l){if(rota()!=='portal'||UI.pt.s!==s.id)return;if(!await enviaUm(t))return;await espera(RAPIDO?0:350)}toast('Estande '+s.n+' completo')},
 async ptReg(el){const c=B.emp(UI.pemp);await consulta(el,'<b>Conferindo</b>');B.emp(c.id).reg='ativo';B.log('building-2','Enviou o registro da empresa',B.D.ev,c.nome);B.salvar();render();toast('Registro recebido')},
 relatorio(){const t=relatorio();abre(`${topo('file-text','Relatório')}<pre>${esc(t)}</pre><div class="mp"><button class="btn primary" id="rB">${ico('copy')}Copiar</button></div>`);$('#rB').onclick=()=>copia(t)},
 evFim(){const e=ev(),ab=B.fila(e.id).length;const f=()=>muda('flag','Evento encerrado',()=>{const x=B.evento(e.id);x.fim2=B.agora();B.avisar(e.id).forEach(c=>{const l=B.doEv(e.id).filter(s=>s.emp===c.id&&(B.confirmados(s).length||B.resolvidos(s).length)),p=l.filter(s=>B.confirmados(s).length).length;B.emp(c.id).hist.push({ev:e.nome,de:e.id,q:datas(e)+' '+e.ini.slice(0,4),t:(B.aviso(c.id,e.id)||{}).fim?.t==='not'?pl(p,'estande em notificação','estandes em notificação'):p?pl(p,'estande em aberto','estandes em aberto'):pl(l.length,'estande regularizado','estandes regularizados'),res:!p})})},{log:'Evento encerrado: '+e.nome});if(ab)pergunta('flag','Encerrar assim mesmo?',pl(ab,'estande ainda espera','estandes ainda esperam')+' decisão.','Encerrar',f);else f()},
 evReabrir(){const e=ev();muda('undo-2','Evento reaberto',()=>{delete B.evento(e.id).fim2;B.D.empresas.forEach(c=>c.hist=c.hist.filter(h=>h.de!==e.id))},{log:'Evento reaberto: '+e.nome})}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el){const z=e.target.closest('.az');if(z){z.dataset.q=+z.dataset.q+90;z.style.transform=`rotate(${z.dataset.q}deg)`}return}if(el.tagName!=='A')e.preventDefault();A[el.dataset.a]?.(el)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')return fecha();if((e.key==='Enter'||e.key===' ')&&e.target.matches?.('.pv')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}
 if(rota()==='decidir'&&/^Arrow(Up|Down)$/.test(e.key)&&e.target.closest?.('.fila')){const b=[...document.querySelectorAll('.fila .fi')].filter(x=>x.offsetParent),i=b.indexOf(e.target.closest('.fi')),n=b[i+(e.key==='ArrowDown'?1:-1)];if(n){e.preventDefault();n.click();$('.fi[aria-current]')?.focus()}}});
/* ---------- rotas ---------- */
const DEV=PASSOS.map(p=>p[0]);
const rota=()=>{const h=location.hash.slice(1);return B.D.user?(TELA[h]&&h!=='entrar'?h:'eventos'):'entrar'};
let ant='';
const render=()=>{const r=rota(),y={};document.querySelectorAll('[data-sc]').forEach(e=>y[e.dataset.sc]=e.scrollTop);document.body.dataset.r=r;document.body.classList.toggle('nu',r==='entrar'||r==='portal');
 if(DEV.includes(r)&&!ev()){location.hash='eventos';return}
 const foco=document.activeElement?.id;view.innerHTML=DEV.includes(r)?TELA[r](ev()):TELA[r]();
 document.querySelectorAll('.trilho a[href]').forEach(a=>{const h=a.getAttribute('href').slice(1);h===r||(h==='eventos'&&DEV.includes(r))?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 const u=B.D.user;$('#av').textContent=u?u.nome.split(' ').map(x=>x[0]).join('').slice(0,2):'';$('#av').title=u?u.nome:'';
 if(ant===r)document.querySelectorAll('[data-sc]').forEach(e=>e.scrollTop=y[e.dataset.sc]||0);ant=r;
 $('.fila .fi[aria-current]')?.scrollIntoView({block:'nearest'});
 const q=$('#q');if(q){q.oninput=()=>{UI.q=q.value;const p=q.selectionStart;render();const n=$('#q');n.focus();n.setSelectionRange(p,p)};if(foco==='q')q.focus()}
 const f=$('#arq');if(f)f.onchange=()=>enviados(f.files);
 const z=$('#solta');if(z){z.ondragover=e=>{e.preventDefault();z.classList.add('sobre')};z.ondragleave=()=>z.classList.remove('sobre');z.ondrop=e=>{e.preventDefault();e.dataTransfer.files.length&&enviados(e.dataTransfer.files)}}
 const fi=$('#lis');if(fi)fi.onchange=()=>leLista(fi.files[0]);
 const zl=$('#soltaL');if(zl){zl.ondragover=e=>{e.preventDefault();zl.classList.add('sobre')};zl.ondragleave=()=>zl.classList.remove('sobre');zl.ondrop=e=>{e.preventDefault();leLista(e.dataTransfer.files[0])}}
 const t=$('#txt');if(t)t.oninput=()=>{B.emp(UI.emp).rasc=t.textContent;B.salvar()};
 const lf=$('#leF');if(lf)lf.onsubmit=async e=>{e.preventDefault();const s=sel(),v=$('#leI').value.trim().toUpperCase(),d=B.doc(s,'planta');await consulta(lf.querySelector('button'),'Consultando');if(v!==d.reg){render();$('#leI').value=v;$('#leM').textContent=v+' não existe. Veja o número borrado.';$('#leI').focus();return}muda('id-card','Registro encontrado',()=>{const x=B.doc(B.est(s.id),'planta');x.ileg=false;segue()},{log:'Leitura corrigida no estande '+s.n+': '+v})}};
window.addEventListener('hashchange',()=>{$('#toast').classList.remove('on');UI.q='';UI.ing||fecha();render();window.scrollTo(0,0)});
document.querySelectorAll('[data-i]').forEach(e=>e.insertAdjacentHTML('afterbegin',ico(e.dataset.i)));
render();
}
