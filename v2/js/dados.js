/* Dados fictícios, regras e armazenamento. Tudo fica neste navegador. */
window.DB=(()=>{
const CHAVE='mesa_campanha_2';
const EXP=['Verde Vivo','Raiz Orgânica','Ponte Digital','Estúdio Norte','Vértice Solar','Trama Brasil','Casa Aurora','Pausa Boa','Lumen Saúde','Mar Aberto','Grão Fino','Nuvem Clara','Pedra Lisa','Atlas Educação','Órbita','Fio de Ouro','Rota Sul','Brisa Móveis','Ciclo Verde','Prumo','Selo Azul','Horizonte Agro','Lince','Folha Nova','Tinta Viva','Polo Têxtil','Cais Logística','Âmbar','Faro Seguros','Vila Doce','Onda Sonora','Marco Zero','Ipê Florestal','Quinta Arte','Rede Viva','Sabiá','Bússola','Cume Outdoor','Lótus','Trilha Bikes','Barro Cru','Janela Alta','Doca Nove','Sal Marinho','Pátio Azul','Vento Leste','Oca Design','Farol Verde','Jardim Sete','Lã e Linho','Cobre Vivo','Mirante','Papel Pardo','Luz Mansa','Serra Clara','Boa Prosa','Tijolo Só','Ladrilho','Rio Manso','Mesa Posta','Fruta Rara','Couro Bom','Telha Nova','Casa Exemplo'];
const AUT=['Caio Nogueira','Nina Carvalho','Rafael Costa','Marina Duarte','Theo Almeida','Lia Martins','Bruno Siqueira','Helena Prado','Davi Rocha','Clara Menezes','Igor Pacheco','Sofia Ramos','Pedro Vasques','Ana Lobo','Gustavo Faria','Isabela Teles','Leo Barros','Júlia Freire','Mateus Pinho','Laura Quintana','Otávio Reis','Beatriz Melo','Renan Dias','Carla Vidal','Hugo Sales','Paula Brito','Vitor Lemos','Elisa Moura','Samuel Cruz','Manu Teixeira','Diego Aguiar','Tânia Rezende','Fábio Sena','Rita Calado','Alan Ferraz','Bianca Luz','Ciro Matos','Dora Nunes','Enzo Paiva','Flávia Gouveia'];
const FISCAIS=['Marina Alves','Camila Azevedo','Rafael Lima','Beatriz Souza'];
const EMP=[['xyz','XYZ Montagens','inativo'],['forma','Forma Expo','ativo'],['atelie','Ateliê Modular','ativo'],['linha','Linha Cenografia','ativo'],['ponto','Ponto Estruturas','ativo'],['nexo','Nexo Montagens','sem'],['cubo','Cubo Stands','ativo'],['arco','Arco Feiras','ativo'],['prisma','Prisma Montagens','ativo'],['vela','Vela Cenografia','ativo'],['duna','Duna Estruturas','consultar'],['sol','Sol Nascente Stands','ativo']];
/* o que cada alerta quer dizer: ícone, texto e gravidade */
const T={semdoc:['folder-x','Sem documentos','cri'],semrrt:['file-x-2','Falta o RRT de projeto','cri'],semexec:['hard-hat','Falta o RRT de execução','cri'],autor:['user-x','Autor sem registro','cri'],empsem:['building-2','Montadora sem registro','cri',1],
 ilegivel:['scan-search','Registro ilegível','duv'],local:['map-pin-off','Endereço não bate','duv'],atividade:['git-compare','RRT trocado','duv'],emprt:['hard-hat','Responsável inativo','duv',1],empcons:['landmark','Consultar o CREA-RS','duv',1]};
const DOC={planta:['ruler','Planta'],rrt:['file-badge','RRT de projeto'],exec:['hard-hat','RRT de execução'],foto:['camera','Foto'],outro:['file-text','Outro']};
const LOTE1={101:'forma',102:'ponto',103:'atelie',104:'linha',105:'xyz',106:'xyz',107:'forma',108:'nexo',109:'cubo',110:'arco',111:'prisma',112:'nexo',113:'vela',114:'sol',115:'xyz',116:'forma',117:'ponto',118:'duna',119:'atelie',120:'cubo',121:'xyz',122:'arco',123:'sol',124:'nexo',125:'forma',126:'ponto',127:'linha',128:'xyz',129:'cubo',130:'duna',131:'prisma',132:'vela',133:'nexo',134:'atelie',135:'arco',136:'xyz',137:'duna',138:'prisma',139:'sol',140:'xyz'};
const reg=n=>'A'+(10000+n*37)+'-'+(n%9);
let D,seq=0;
const id=p=>p+(++D.seq).toString(36);
const agora=()=>new Date().toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}).replace(',','');
const estandes=(ev,n,base,emps)=>{for(let i=0;i<n;i++)D.estandes.push({id:id('s'),ev,n:base+i,exp:emps?EXP[(i+(base%7)*(base>200?5:0))%EXP.length]:'',emp:emps?emps(i,base+i):null,prob:null})};
const semente=()=>{D={v:3,seq:0,user:null,ev:'e1',eventos:[],empresas:[],estandes:[],docs:[],dec:{},avisos:[],off:[],offline:false,log:[]};
 EMP.forEach(([i,nome,rg],k)=>D.empresas.push({id:i,nome,cnpj:'00.000.000/0001-'+(10+k),uf:i==='duna'?'RS':'SP',reg:rg,fiscal:FISCAIS[(k+1)%4],email:'contato@'+i+'.exemplo',hist:[]}));
 emp('nexo').hist.push({ev:'Mostra Exemplo 2026',q:'out 2026',t:'3 estandes sem registro',res:false});
 emp('xyz').hist.push({ev:'Mostra Exemplo 2026',q:'out 2026',t:'5 estandes, corrigidos em 12 dias',res:true});
 D.eventos.push({id:'e1',nome:'Feira Fictícia 2027',local:'São Paulo Expo',ini:'2027-03-18',fim:'2027-03-21',org:'Expo Exemplo'},{id:'e2',nome:'Mostra Exemplo 2027',local:'Expo Center Norte',ini:'2027-04-08',fim:'2027-04-11',org:'Organizadora Nova',nova:true},{id:'e3',nome:'Salão Modelo da Construção',local:'Distrito Anhembi',ini:'2027-05-20',fim:'2027-05-23',org:'Expo Exemplo'},{id:'e4',nome:'Expo Teste de Turismo',local:'Expo Center Norte',ini:'2027-06-02',fim:'2027-06-04',org:'Turismo Exemplo'});
 estandes('e1',40,101,(i,n)=>LOTE1[n]);
 const limpas=['forma','atelie','cubo','arco','prisma','vela','sol','ponto'];
 estandes('e2',64,301,i=>limpas[(i*3)%8]);
 estandes('e3',36,201,(i,n)=>n===214?'forma':i%6===1?'duna':i%9===4?'linha':limpas[(i*5)%8]);
 estandes('e4',24,401,i=>limpas[(i*3+1)%8]);
 const P={104:'semrrt',106:'ilegivel',112:'semdoc',115:'local',118:'semdoc',124:'atividade',127:'autor',130:'nada',133:'semdoc',137:'atividade'};
 Object.keys(P).forEach(n=>est1('e1',+n).prob=P[n]);
 const c=est1('e3',214);c.exp='Casa Exemplo';c.trocado=true;
 /* no terceiro evento, parte das montadoras já enviou */
 D.estandes.filter(s=>s.ev==='e3'&&s.n!==214).slice(0,22).forEach(s=>['planta','rrt','exec'].forEach(t=>D.docs.push(fazDoc(s,t,'Montadora'))));
 D.log.push([agora(),'Mesa','calendar-range','4 eventos cadastrados',null])};
const emp=i=>D.empresas.find(e=>e.id===i)||{id:null,nome:'A informar',reg:'ativo',hist:[],fiscal:'',cnpj:'',email:''};
const est=i=>D.estandes.find(s=>s.id===i);
const est1=(ev,n)=>D.estandes.find(s=>s.ev===ev&&s.n===n);
const evento=i=>D.eventos.find(e=>e.id===i);
const doEv=ev=>D.estandes.filter(s=>s.ev===ev);
const docsDe=s=>D.docs.filter(d=>d.est===s.id&&!d.dup);
const doc=(s,t)=>docsDe(s).find(d=>d.tipo===t);
/* documento correto, ou com o problema do estande */
const fazDoc=(s,tipo,origem,prob)=>{const a=AUT[s.n%AUT.length===0?0:(s.n-1)%AUT.length===0?0:(s.n-101+400)%40],d={id:id('d'),ev:s.ev,est:s.id,tipo,nome:({planta:'planta',rrt:'rrt_projeto',exec:'rrt_execucao',foto:'IMG_0',outro:'memorial'})[tipo]+(tipo==='foto'?'':'_')+s.n+(tipo==='foto'?'.jpg':'.pdf'),origem,quando:agora()};
 if(tipo==='planta'){d.autor=a;d.reg=reg(s.n);if(prob==='autor')d.semreg=true;if(prob==='ilegivel'){d.ileg=true;d.lido='A13922-7';d.reg='A13822-7'}}
 if(tipo==='rrt'){d.autor=a;d.reg=s.n===106?'A13822-7':reg(s.n);d.ativ='Projeto';d.local=prob==='local'?'Pavilhão B, rua 3':'Pavilhão A'}
 if(tipo==='exec'){d.autor=AUT[(s.n*7)%40];d.reg=reg(s.n+50);d.ativ=prob==='atividade'?'Projeto':'Execução';d.local='Pavilhão A'}
 return d};
/* pasta de exemplo de um evento: documentos, repetidos e arquivos sem estande */
const pasta=ev=>{const l=doEv(ev.id),f=[],pri=ev.id==='e1';let r=ev.id.length*7+l.length;const sorte=k=>(r=(r*9301+49297)%233280)%k;
 if(!pri)l.forEach((s,i)=>{if(!s.prob&&!docsDe(s).length&&i%5===2)s.prob=['semrrt','ilegivel','semdoc','local','autor','atividade'][Math.floor(i/5)%6];if(!s.exp)s.exp=EXP[(i*3+l.length)%EXP.length];if(!s.emp)s.emp=EMP[sorte(12)][0];});
 l.forEach(s=>{if(docsDe(s).length)return;const p=s.prob;
  if(p!=='nada'&&p!=='semdoc'){f.push(fazDoc(s,'planta','Pendrive',p));if(p!=='semrrt')f.push(fazDoc(s,'rrt','Pendrive',p));f.push(fazDoc(s,'exec','Nuvem',p))}
  if(p!=='nada')f.push(fazDoc(s,'foto','Pendrive'))});
 l.filter(s=>!s.prob).slice(0,pri?13:4).forEach(s=>f.push(fazDoc(s,'outro','Nuvem')));
 const bons=f.slice();for(let i=0;i<(pri?22:Math.round(l.length/5));i++){const o=bons[(i*17+3)%bons.length];if(o)f.push({...o,id:id('d'),dup:o.id,origem:'Nuvem'})}
 const solto=(nome,tipo,sug)=>f.push({id:id('d'),ev:ev.id,est:null,tipo,nome,origem:'Pendrive',sug:sug?sug.id:null,quando:agora()});
 const c=l.find(s=>s.prob==='nada')||l[3];if(c)solto('IMG_0231.jpg','foto',c);if(l[25])solto('memorial_assinado.pdf','outro',l[25]);solto('planta_final.pdf','outro',null);
 return f};
/* regras: calculadas a partir dos documentos e do cadastro, nunca guardadas */
const alertas=s=>{const d=docsDe(s),g=t=>d.find(x=>x.tipo===t),pl=g('planta'),rr=g('rrt'),ex=g('exec'),r=[],e=emp(s.emp),tem=pl||rr||ex;
 if(!tem){if(g('foto'))r.push('semdoc')}
 else{if(!rr&&pl)r.push('semrrt');if(!ex)r.push('semexec');if(pl&&pl.semreg)r.push('autor');if(pl&&pl.ileg)r.push('ilegivel');if(rr&&rr.local!=='Pavilhão A')r.push('local');if(ex&&ex.ativ!=='Execução')r.push('atividade')}
 if(tem||g('foto')||s.vis){if(e.reg==='sem')r.push('empsem');if(e.reg==='inativo')r.push('emprt');if(e.reg==='consultar')r.push('empcons')}
 return r.map(k=>({k,ic:T[k][0],t:k==='empcons'?'Consultar o CREA-'+e.uf:T[k][1],sev:T[k][2],emp:!!T[k][3],dec:D.dec[s.id+'|'+k]})).sort((a,b)=>(b.sev==='cri')-(a.sev==='cri')||a.emp-b.emp)};
const abertos=s=>alertas(s).filter(a=>!a.dec);
const confirmados=s=>alertas(s).filter(a=>a.dec&&a.dec.d==='sim');
const resolvidos=s=>{const at=alertas(s).map(a=>a.k);return Object.keys(D.dec).filter(k=>k.startsWith(s.id+'|')&&D.dec[k].d==='sim'&&!at.includes(k.split('|')[1])).map(k=>k.split('|')[1])};
const aviso=(e,ev)=>D.avisos.find(a=>a.emp===e&&a.ev===ev);
const estado=s=>{const a=abertos(s)[0];if(a)return a.sev;if(confirmados(s).length)return 'avi';return doc(s,'planta')||doc(s,'rrt')||doc(s,'exec')?'reg':'esp'};
const EST={cri:'Crítico',duv:'Dúvida',avi:'Avisar',reg:'Regular',esp:'Sem arquivo'};
const irmaos=(s,k)=>doEv(s.ev).filter(x=>x.emp===s.emp&&abertos(x).some(a=>a.k===k));
const risco=s=>{const a=abertos(s);return a.length?(a[0].sev==='cri'?1000:0)+30*a.length+(doc(s,'planta')?0:40)+(emp(s.emp).hist.some(h=>!h.res)?25:0)+(a.some(x=>x.emp)?5*irmaos(s,a.find(x=>x.emp).k).length:0):0};
const fila=ev=>doEv(ev).filter(s=>abertos(s).length).sort((a,b)=>risco(b)-risco(a)||a.n-b.n);
const comHist=ev=>doEv(ev).filter(s=>emp(s.emp).hist.length);
const nota=e=>comHist(e.id).reduce((t,s)=>t+(emp(s.emp).hist.some(h=>!h.res)?3:1),0)+(e.nova?8:0);
const ordem=()=>D.eventos.slice().sort((a,b)=>!!a.fim2-!!b.fim2||nota(b)-nota(a)||a.ini.localeCompare(b.ini));
const avisar=ev=>D.empresas.filter(e=>doEv(ev).some(s=>s.emp===e.id&&(confirmados(s).length||resolvidos(s).length)));
const falta=ev=>avisar(ev).filter(e=>!aviso(e.id,ev)&&doEv(ev).some(s=>s.emp===e.id&&confirmados(s).length));
const soltos=ev=>D.docs.filter(d=>d.ev===ev&&!d.est&&!d.dup);
const salvar=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(D))}catch(e){}};
const abrir=()=>{try{const x=JSON.parse(localStorage.getItem(CHAVE));if(x&&x.v===3){D=x;return}}catch(e){}semente();salvar()};
const zerar=()=>{const u=D.user;semente();D.user=u;salvar()};
const log=(ic,t,ev,quem)=>D.log.unshift([agora(),quem||(D.user?D.user.nome:'Mesa'),ic,t,ev===undefined?D.ev:ev]);
abrir();
return {get D(){return D},set D(x){D=x},T,DOC,EST,FISCAIS,id,emp,est,est1,evento,doEv,docsDe,doc,fazDoc,pasta,alertas,abertos,confirmados,resolvidos,aviso,estado,irmaos,risco,fila,comHist,nota,ordem,avisar,falta,soltos,salvar,zerar,log,agora,estandes}})();
