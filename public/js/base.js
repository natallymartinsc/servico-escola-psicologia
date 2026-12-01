/* ============ Ícones (traço 2, grade 24, pontas redondas) ============ */
const P={
 calendario:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 relogio:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 lembrete:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
 confirmar:'<path d="M5 12l5 5L20 7"/>',
 confirmada:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
 cancelar:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
 remarcar:'<path d="M4 8h15l-3-3M20 16H5l3 3"/>',
 naoveio:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
 agendada:'<circle cx="12" cy="12" r="7"/>',
 mensagem:'<path d="M4 5h16v11H9l-5 4z"/>',
 telefone:'<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
 paciente:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 fila:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M18 14a6 6 0 0 1 4 7"/>',
 lista:'<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
 vaga:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>',
 local:'<path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 buscar:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 filtrar:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
 alerta:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
 sincronizar:'<path d="M20 11a8 8 0 0 0-14-5L4 8M4 4v4h4M4 13a8 8 0 0 0 14 5l2-2M20 20v-4h-4"/>',
 texto:'<path d="M3 19l5-14 5 14M5 14h6M15 19l3-8 3 8M16 16.5h4"/>',
 contraste:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 5a7 7 0 0 1 0 14z" fill="currentColor"/>',
 laudo:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 encaminhar:'<path d="M4 12h11M11 6l6 6-6 6M20 4v16"/>',
 estagio:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
 assinar:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/>',
 psi:'<path d="M12 3v18M6 6v3a6 6 0 0 0 12 0V6M9 21h6"/>',
 voltar:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 seguir:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 mais:'<path d="M12 5v14M5 12h14"/>',
 cadeado:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 devolver:'<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
 hoje:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><rect x="7" y="13" width="4" height="4" rx=".5"/>',
 supervisao:'<circle cx="7" cy="9" r="3"/><circle cx="17" cy="9" r="3"/><path d="M2 20a5 5 0 0 1 10 0M12 20a5 5 0 0 1 10 0"/>',
 teste:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>'
};
const ic=(n,cls='')=>`<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n]||''}</svg>`;

/* ============ Dados de exemplo (fictícios) ============ */
const PERFIS={
 recepcao:{nome:'Sônia Duarte',papel:'Recepção',login:'sonia.duarte',ini:'SD'},
 estagiaria:{nome:'Júlia Moraes',papel:'Estagiária de Psicologia',login:'julia.moraes',ini:'JM'},
 preceptora:{nome:'Dra. Helena Prates',papel:'Preceptora · CRP 07/12345',login:'helena.prates',ini:'HP'},
 paciente:{nome:'Carla M. Rocha',papel:'Paciente (responsável)',login:'carla.rocha',ini:'CR'}
};
const SENHA_DEMO='ufcspa123';
const STATUS={
 agendada:['p-agendada','agendada','Agendada'],
 lembrete:['p-lembrete','lembrete','Lembrete enviado'],
 confirmada:['p-ok','confirmada','Confirmada'],
 remarcacao:['p-agir','remarcar','Remarcação pedida'],
 cancelada:['p-cancel','cancelar','Cancelada'],
 naoveio:['p-naoveio','naoveio','Não compareceu'],
 // laudos
 solicitada:['p-agendada','agendada','Solicitada'],
 testagem:['p-lembrete','teste','Em testagem'],
 redacao:['p-lembrete','laudo','Em redação'],
 revisao:['p-agir','assinar','Aguardando revisão'],
 ajustes:['p-agir','devolver','Ajustes pedidos'],
 aprovado:['p-ok','confirmada','Aprovado · agendar devolutiva'],
 entregue:['p-ok','confirmada','Entregue na devolutiva'],
 // encaminhamentos
 rascunho:['p-agendada','laudo','Rascunho'],
 validar:['p-agir','assinar','Aguardando validação'],
 enviar:['p-lembrete','encaminhar','Validado · enviar'],
 regulacao:['p-lembrete','relogio','Na regulação'],
 semretorno:['p-agir','alerta','Sem retorno'],
 agendadoDest:['p-ok','calendario','Agendado no destino'],
 retorno:['p-ok','confirmada','Retorno recebido']
};
const pill=k=>{const s=STATUS[k];return `<span class="pill ${s[0]}">${ic(s[1])}${s[2]}</span>`};
const tag=(txt,t='psi',sg='PSI')=>`<span class="tag t-${t}"><span class="sg">${sg}</span>${txt}</span>`;

const ESTAG=[
 {id:'julia',nome:'Júlia Moraes',sem:'9º semestre',ad:3,inf:2,fam:0,av:2,horas:142,disp:'Seg e qua · tarde',sup:'Seg 05/10 · 10:00'},
 {id:'rafael',nome:'Rafael Teixeira',sem:'8º semestre',ad:2,inf:0,fam:1,av:0,horas:96,disp:'Ter e qui · manhã e tarde',sup:'Ter 06/10 · 16:00'},
 {id:'beatriz',nome:'Beatriz Kunz',sem:'9º semestre',ad:4,inf:1,fam:1,av:1,horas:171,disp:'Seg a sex · manhã',sup:'Qua 07/10 · 10:00'},
 {id:'tomas',nome:'Tomás Ferreira',sem:'8º semestre',ad:1,inf:2,fam:0,av:1,horas:88,disp:'Qua e sex · tarde',sup:'Seg 05/10 · 10:00'}
];
const LIMITE=7, META=200;
const carga=e=>e.ad+e.inf+e.fam+e.av;

/* ============ Estado ============ */
const S={
 role:'preceptora', view:'hoje', flow:null, step:0, logado:false, login:{user:'',erro:'',ver:false},
 lucas:'redacao',               // etapa do laudo do Lucas (começa em redação, com as 3 sessões feitas)
 sessoes:[{reg:true,pres:'sim'},{reg:true,pres:'sim'},{reg:true,pres:'sim'}],
 sec:4, secsOk:[true,true,true,true,false,true],
 conclusao:'Os resultados indicam desempenho intelectual global na média para a idade, com desempenho abaixo do esperado em memória operacional. O quadro é compatível com as dificuldades relatadas pela escola. Recomenda-se acompanhamento psicopedagógico e reavaliação em 12 meses.',
 revisaoModo:null, slot:1, pacienteAcao:null, pacienteConfirma:false,
 pedro:'rascunho', encTipo:'esp', protocolo:'', encPrio:'rotina',
 alocar:'rafael', alocado:false, supReg:false, sup:{julia:true,tomas:true},
 filtroLaudos:'todas', filtroEnc:'todos', camilaAlocada:false
};

/* ============ Roteiros (fluxos) ============ */
const FLOWS={
 laudos:{nome:'Laudos e testagens',steps:[
  ['laudos','estagiaria'],['laudo-plano','estagiaria'],['laudo-sessoes','estagiaria'],['laudo-redacao','estagiaria'],['laudo-revisao','preceptora'],['laudo-entrega','recepcao'],['paciente','paciente']]},
 enc:{nome:'Encaminhamentos',steps:[
  ['enc','estagiaria'],['enc-novo','estagiaria'],['enc-validar','preceptora'],['enc-detalhe','recepcao']]},
 est:{nome:'Estágios e supervisão',steps:[
  ['est','preceptora'],['est-alocar','preceptora'],['est-supervisao','preceptora'],['est-semana','estagiaria']]}
};
const ETAPA_POR_VIEW={'laudo-plano':'solicitada','laudo-sessoes':'testagem','laudo-redacao':'redacao','laudo-revisao':'revisao','laudo-entrega':'aprovado','paciente':'entregue'};
const PEDRO_POR_VIEW={'enc-novo':'rascunho','enc-validar':'validar','enc-detalhe':'enviar'};

const VIEWS={
 'hoje':{aba:'hoje',roles:['recepcao','estagiaria','preceptora']},
 'pront':{aba:'pront',roles:['recepcao','estagiaria','preceptora']},
 'prontuario':{aba:'pront',roles:['recepcao','estagiaria','preceptora']},
 'alertas':{aba:null,roles:['estagiaria','preceptora']},
 'laudos':{aba:'laudos',roles:['recepcao','estagiaria','preceptora']},
 'laudo-plano':{aba:'laudos',roles:['estagiaria','preceptora']},
 'laudo-sessoes':{aba:'laudos',roles:['estagiaria','preceptora']},
 'laudo-redacao':{aba:'laudos',roles:['estagiaria']},
 'laudo-revisao':{aba:'laudos',roles:['preceptora']},
 'laudo-entrega':{aba:'laudos',roles:['recepcao']},
 'paciente':{aba:null,roles:['paciente']},
 'enc':{aba:'enc',roles:['recepcao','estagiaria','preceptora']},
 'enc-novo':{aba:'enc',roles:['estagiaria']},
 'enc-validar':{aba:'enc',roles:['preceptora']},
 'enc-detalhe':{aba:'enc',roles:['recepcao','preceptora']},
 'est':{aba:'est',roles:['preceptora']},
 'est-alocar':{aba:'est',roles:['preceptora']},
 'est-supervisao':{aba:'est',roles:['preceptora']},
 'est-semana':{aba:'est',roles:['estagiaria','preceptora']}
};
const ABAS=[['hoje','Hoje','hoje','Hoje'],['pront','Prontuários','prontuario','Prontuários'],['laudos','Laudos e testagens','laudo','Laudos'],['enc','Encaminhamentos','encaminhar','Encaminhar'],['est','Estágios e supervisão','estagio','Estágios']];
const HOME_ABA={hoje:'hoje',pront:'pront',laudos:'laudos',enc:'enc',est:'est'};

function go(view,role){
  if(role) S.role=role;
  S.view=view;
  // mantém o roteiro sincronizado se a tela fizer parte de um fluxo
  for(const [k,f] of Object.entries(FLOWS)){
    const i=f.steps.findIndex(s=>s[0]===view);
    if(i>=0 && (S.flow===k || !S.flow)){S.flow=k;S.step=i;break}
  }
  render(); window.scrollTo({top:0,behavior:'instant'});
  const m=document.querySelector('main h1'); if(m){m.setAttribute('tabindex','-1');m.focus({preventScroll:true})}
}
function irPasso(flow,i){
  const st=FLOWS[flow].steps[i];
  if(flow==='laudos' && ETAPA_POR_VIEW[st[0]]) S.lucas=ETAPA_POR_VIEW[st[0]];
  if(flow==='enc' && PEDRO_POR_VIEW[st[0]]) S.pedro=PEDRO_POR_VIEW[st[0]];
  if(st[0]==='laudo-revisao') S.revisaoModo=null;
  // com login, o perfil não muda sozinho: se a próxima etapa é de outro perfil, volta para a lista
  let view=st[0];
  if(!VIEWS[view].roles.includes(S.role)){
    view=S.role==='paciente'?'paciente':FLOWS[flow].steps[0][0];
    if(!VIEWS[view].roles.includes(S.role)) view='hoje';
  }
  S.flow=flow; S.step=i; S.view=view; render(); window.scrollTo({top:0,behavior:'instant'});
}
let toastT;
function toast(msg,tipo='ok',icn='confirmada'){
  const box=document.getElementById('toasts');
  const el=document.createElement('div'); el.className='toast '+tipo; el.innerHTML=ic(icn)+'<span>'+msg+'</span>';
  box.appendChild(el); setTimeout(()=>el.remove(),4200);
}

/* ============ Moldura ============ */
function topoHTML(){
  const pf=PERFIS[S.role];
  const aba=VIEWS[S.view]?.aba;
  const abas=S.role==='paciente'?'':`<nav class="abas" aria-label="Seções">${ABAS.map(a=>`<button data-aba="${a[0]}" ${aba===a[0]?'aria-current="page"':''}>${ic(a[2])}<span class="l-long">${a[1]}</span><span class="l-short">${a[3]}</span></button>`).join('')}</nav>`;
  const contr=document.documentElement.dataset.contraste==='alto', maior=document.documentElement.dataset.texto==='maior';
  return `<header class="topo"><div class="topo-in">
    <div class="marca"><div class="logo">${ic('psi')}</div><div><b>Serviço-escola de Psicologia</b><small>Clínica da Família · Centro de Saúde UFCSPA</small></div></div>
    <div class="topo-acoes">
      ${sinoHTML()}<div class="usuario"><div class="av" aria-hidden="true">${pf.ini}</div><div><b>${pf.nome}</b><small>${pf.papel}</small></div><button class="btn neutro" id="b-sair">${ic('voltar')}Sair</button></div>
      <button class="ibtn" id="b-texto" aria-pressed="${maior}" aria-label="Texto maior" title="Texto maior">${ic('texto')}</button>
      <button class="ibtn" id="b-contraste" aria-pressed="${contr}" aria-label="Alto contraste" title="Alto contraste">${ic('contraste')}</button>
    </div></div>${abas}</header>`;
}
function cab(eyebrow,titulo,sub,extra=''){
  return `<div class="cab"><div><div class="eyebrow">${eyebrow}</div><h1 class="h1">${titulo}</h1>${sub?`<p class="sub">${sub}</p>`:''}</div>${extra}</div>`;
}
function voltar(view,txt){return `<button class="voltar" data-go="${view}">${ic('voltar')}${txt}</button>`}

