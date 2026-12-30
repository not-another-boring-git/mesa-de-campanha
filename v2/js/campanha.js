/* Regras da v2: lista oficial, equipe, provas e prazo. Só calculam ou mudam os dados; as telas ficam em telas.js */
{
const B=DB,SLOT=['planta','rrt','exec'];
const simples=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
const digitos=t=>String(t||'').replace(/\D/g,'');

/* ---------- lista oficial ---------- */
const COL=[['n',/^(n[º°o.]?|numero|num|estande|stand)(\s|$)/],['exp',/^expositor/],['cnpj',/cnpj/],['emp',/^montadora/],['sit',/^(situacao|status|liberacao)/]];
/* uma linha de CSV, com aspas */
const campos=(l,sep)=>{const r=[];let v='',q=false;for(let i=0;i<l.length;i++){const c=l[i];if(c==='"'){if(q&&l[i+1]==='"'){v+='"';i++}else q=!q}else if(c===sep&&!q){r.push(v.trim());v=''}else v+=c}r.push(v.trim());return r};
const lerLista=t=>{const ls=t.replace(/^\uFEFF/,'').split(/\r?\n/).filter(l=>l.trim());if(ls.length<2)return {erro:'A lista está vazia.'};
 const sep=[';','\t',','].sort((a,b)=>ls[0].split(b).length-ls[0].split(a).length)[0],cab=campos(ls[0],sep).map(simples),ix={};
 COL.forEach(([k,re])=>{const i=cab.findIndex((c,j)=>re.test(c)&&!Object.values(ix).includes(j));if(i>=0)ix[k]=i});
 if(ix.n===undefined)return {erro:'Falta a coluna com o número do estande.'};
 const linhas=[],visto=new Set(),rep=[];let semN=0;
 ls.slice(1).forEach(l=>{const c=campos(l,sep),n=+digitos(c[ix.n]);if(!n){semN++;return}if(visto.has(n)){rep.push(n);return}visto.add(n);const g=k=>ix[k]===undefined?'':c[ix[k]]||'';linhas.push({n,exp:g('exp'),emp:g('emp'),cnpj:g('cnpj'),sit:g('sit')})});
 return linhas.length?{linhas,rep,semN}:{erro:'Nenhum número de estande foi encontrado.'}};
const achaEmp=x=>B.D.empresas.find(e=>digitos(x.cnpj)&&digitos(e.cnpj)===digitos(x.cnpj))||B.D.empresas.find(e=>x.emp&&simples(e.nome)===simples(x.emp));
const importar=(ev,linhas,nome)=>{const e=B.evento(ev),novos=[];B.doEv(ev).forEach(s=>{delete s.lis;delete s.divOk;delete s.foraOk});
 linhas.forEach(x=>{let c=achaEmp(x);if(!c&&x.emp){c={id:B.id('m'),nome:x.emp,cnpj:x.cnpj||'A informar',uf:'SP',reg:'consultar',fiscal:B.FISCAIS[B.D.empresas.length%4],email:'A informar',hist:[]};B.D.empresas.push(c)}
  let s=B.est1(ev,x.n);if(!s){s={id:B.id('s'),ev,n:x.n,exp:x.exp,emp:c?c.id:null,prob:null};B.D.estandes.push(s);novos.push(s.id)}
  s.lis={emp:c?c.id:null,sit:x.sit};if(!s.exp)s.exp=x.exp;if(!s.emp&&c)s.emp=c.id});
 B.D.estandes.sort((a,b)=>a.ev===b.ev?a.n-b.n:0);e.lista={nome,n:linhas.length,q:B.agora(),novos}};
/* a lista de exemplo é um CSV de verdade e passa pela mesma leitura */
const listaExemplo=ev=>{const pri=ev.id==='e1',l=B.doEv(ev.id),fora=pri?138:0,div=pri?{122:'cubo',134:'vela'}:l[6]?{[l[6].n]:l[6].emp==='cubo'?'arco':'cubo'}:{},ult=l.length?Math.max(...l.map(s=>s.n)):100;
 const EX=['Quintal Aberto','Norte Claro','Fio e Trama','Baía Formosa'],EM=['ponto','nexo','linha','xyz'],cel=t=>/[;"]/.test(t)?'"'+t.replace(/"/g,'""')+'"':t;
 const r=l.filter(s=>s.n!==fora).map((s,i)=>{const c=B.emp(div[s.n]||s.emp),sem=['semdoc','nada'].includes(s.prob);return [s.n,s.exp,c.id?c.nome:'',c.cnpj,sem?(s.n%2?'Liberado':'Não liberado'):i%11===4?'Com ressalva':'Liberado']});
 for(let i=0;i<(pri?4:2);i++){const c=B.emp(EM[i]);r.push([ult+1+i,EX[i],c.id?c.nome:'',c.cnpj,i%2?'Não liberado':'Liberado'])}
 return ['Estande;Expositor;Montadora;CNPJ da montadora;Situação',...r.map(x=>x.map(v=>cel(String(v))).join(';'))].join('\n')};
const temDocs=s=>SLOT.filter(t=>B.doc(s,t)).length;
/* em que grupo do cruzamento o estande cai */
const cruz=s=>{const e=B.evento(s.ev);if(!e.lista)return null;if(!s.lis&&!s.foraOk)return 'fora';if(s.lis&&s.lis.emp&&s.lis.emp!==s.emp&&!s.divOk)return 'div';const n=temDocs(s);return n===0?'sem':n<3?'par':'ok'};
const grupo=(ev,k)=>B.doEv(ev).filter(s=>cruz(s)===k);
const diferencas=ev=>B.doEv(ev).filter(s=>['div','fora'].includes(cruz(s)));

/* ---------- equipe ---------- */
const EQ={f:B.FISCAIS.slice(0,2),d:2,p:9,fix:{}};
const equipe=e=>({...EQ,...(e.eq||{})});
const prioridade=s=>B.risco(s)+(temDocs(s)?0:300);
const cobertura=e=>{const q=equipe(e),l=B.doEv(e.id),cada=q.d*q.p,cap=q.f.length*cada,por={},dono={};q.f.forEach(f=>por[f]=[]);
 const ordem=l.slice().sort((a,b)=>prioridade(b)-prioridade(a)||a.n-b.n);
 /* o que já foi visto ou escolhido à mão fica com quem está */
 ordem.forEach(s=>{const f=s.vis&&s.fis?s.fis:q.fix[s.id];if(f&&por[f]){por[f].push(s);dono[s.id]=f}});
 const livres=ordem.filter(s=>!dono[s.id]&&q.fix[s.id]!=='-'),vagas=Math.max(0,cap-Object.keys(dono).length),g={};
 livres.slice(0,vagas).forEach(s=>(g[s.emp||'?']=g[s.emp||'?']||[]).push(s));
 const menos=()=>q.f.slice().sort((a,b)=>por[a].length-por[b].length)[0];
 Object.values(g).sort((a,b)=>b.length-a.length).forEach(x=>{const f=menos();if(por[f].length+x.length<=cada)por[f].push(...x);else x.forEach(s=>por[menos()].push(s))});
 q.f.forEach(f=>{por[f].sort((a,b)=>prioridade(b)-prioridade(a)||a.n-b.n);por[f].forEach(s=>dono[s.id]=f)});
 const fora=ordem.filter(s=>!dono[s.id]),pri=l.filter(s=>prioridade(s)>0);
 return {q,cap,por,dono,fora,dentro:l.length-fora.length,pri:pri.length,priOk:pri.filter(s=>dono[s.id]).length,
  mais:fora.length&&q.f.length?Math.ceil(l.length/(q.f.length*q.p))-q.d:0}};
const distribuir=ev=>{const e=B.evento(ev),c=cobertura(e);e.eq={...c.q,ok:true};B.doEv(ev).forEach(s=>{delete s.fis;delete s.dia});
 c.q.f.forEach(f=>c.por[f].forEach((s,i)=>{const x=B.est(s.id);x.fis=f;x.dia=Math.min(c.q.d,Math.floor(i/c.q.p)+1)}))};
const roteiro=(ev,f)=>B.doEv(ev).filter(s=>s.fis===f).sort((a,b)=>a.dia-b.dia||a.n-b.n);

/* ---------- provas ---------- */
const KP={frente:['camera','Estande montado'],placa:['building-2','Placa da montadora'],resp:['hard-hat','Responsável no local'],papel:['file-text','Documento no local'],lugar:['map','Localização']};
const PEDE={semdoc:['placa','resp'],semrrt:['papel','resp'],semexec:['papel','resp'],autor:['papel'],ilegivel:['papel'],local:['lugar'],atividade:['papel'],empsem:['placa'],emprt:['placa'],empcons:['placa']};
const pede=s=>{const k=B.alertas(s).flatMap(a=>PEDE[a.k]);if(!temDocs(s))k.push('placa','resp');return ['frente',...Object.keys(KP).filter(x=>x!=='frente'&&k.includes(x))]};
const temProva=(s,k)=>k==='frente'?!!s.vis:!!(s.prov||{})[k];
const faltaProva=s=>pede(s).filter(k=>!temProva(s,k)&&!(s.disp||{})[k]);

/* ---------- prazo ---------- */
const soma=(iso,n)=>new Date(Date.parse(iso+'T00:00Z')+n*864e5).toISOString().slice(0,10);
const dif=(a,b)=>Math.round((Date.parse(b+'T00:00Z')-Date.parse(a+'T00:00Z'))/864e5);
const hoje=e=>e.hoje||e.ini;
/* por avisar, no prazo, vencido, respondido ou encerrado */
const situacao=(emp,ev)=>{const a=B.aviso(emp,ev),ab=B.doEv(ev).some(s=>s.emp===emp&&B.confirmados(s).length);if(!a)return 'nov';if(a.fim&&(a.fim.t==='not'||!ab))return 'enc';if(!ab)return 'resp';return hoje(B.evento(ev))>a.prazo?'venc':'prazo'};
const comSit=(ev,k)=>B.avisar(ev).filter(c=>situacao(c.id,ev)===k);

Object.assign(DB,{SLOT,KP,lerLista,importar,listaExemplo,temDocs,cruz,grupo,diferencas,equipe,cobertura,distribuir,roteiro,pede,temProva,faltaProva,soma,dif,hoje,situacao,comSit});
}
