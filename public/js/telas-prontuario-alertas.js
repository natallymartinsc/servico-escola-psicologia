/* ============ Prontuário de atendimentos e alertas em três níveis ============ */
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const JULIA=PERFIS.estagiaria.nome, HELENA=PERFIS.preceptora.nome, HOJE_DATA='05/10/2026';

Object.assign(STATUS,{
 aguardsup:['p-lembrete','assinar','Aguardando supervisão'],
 validado:['p-ok','confirmada','Validado'],
 devolvido:['p-agir','devolver','Devolvido para ajuste'],
 falta:['p-cancel','naoveio','Falta'],
 faltaj:['p-naoveio','naoveio','Falta justificada'],
 concluida:['p-ok','confirmada','Concluída'],
 correcao:['p-atencao','teste','Correção pendente'],
 emtestagem:['p-lembrete','teste','Em testagem'],
 critico:['p-cancel','alerta','Crítico'],
 atencao:['p-atencao','bandeira','Atenção'],
 info:['p-lembrete','info','Informativo']
});
P.bandeira='<path d="M5 21V4h12l-2.5 4L17 12H5"/>';
P.sino=P.lembrete;
P.anexo='<path d="M20 11l-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7"/>';
P.prontuario='<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 3v3h6V3M8 11h8M8 15h5"/>';

/* ----- Pacientes em acompanhamento (fictícios) ----- */
// t: acolhimento | sessao | falta | testagem   ·   st: rascunho | aguardsup | devolvido | validado | falta | faltaj | concluida | correcao
const R=(t,data,st,o={})=>Object.assign({t,data,st,mod:'Individual',comp:'Presente',dem:'',int:'',evo:'',prox:'',risco:false,coment:'',por:''},o);
Object.assign(S,{
 pac:'ls', prontAba:'atend', sel:null, draft:null, modalAlerta:null, alertaNivel:'todos', alertaPac:'todos', saida:{},
 pacs:[
  {id:'rm',nome:'Renato M. Souza',ini:'RS',idade:'34 anos',tipo:'Psicoterapia individual',estag:JULIA,desde:'03/08/2026',proxima:'Seg 05/10 · 16:00',
   plano:{obj:'Reduzir o isolamento social e retomar atividades de lazer.',estr:'Ativação comportamental e registro semanal de atividades.',freq:'Semanal, 50 min',reav:'03/11/2026'},
   reg:[R('acolhimento','03/08','validado',{dem:'Procurou o serviço por desânimo desde a perda do emprego.',int:'Escuta e acolhimento. Explicado o contrato terapêutico.',evo:'Vínculo inicial estabelecido.',prox:'Iniciar psicoterapia semanal.',por:'Validado por '+HELENA+' em 05/08'}),
    R('sessao','14/09','validado',{n:5,dem:'Rotina sem atividades fora de casa.',int:'Planejamento de atividades da semana.',evo:'Aceitou caminhar duas vezes na semana.',prox:'Revisar o registro de atividades.',por:'Validado por '+HELENA+' em 16/09'}),
    R('falta','21/09','falta',{n:6,comp:'Falta sem justificativa',dem:'Sem contato do paciente.'}),
    R('falta','28/09','falta',{n:6,comp:'Falta sem justificativa',dem:'Duas tentativas de contato por telefone sem resposta.'})]},
  {id:'ap',nome:'Ana P. Mendes',ini:'AM',idade:'12 anos',tipo:'Avaliação psicológica',estag:JULIA,desde:'14/09/2026',proxima:'Qui 08/10 · 15:00',
   plano:{obj:'Responder à pergunta da escola sobre a atenção em sala de aula.',estr:'Entrevista com responsável, BPA-2 e observação.',freq:'Semanal, 50 min',reav:'—'},
   reg:[R('acolhimento','14/09','validado',{dem:'Escola relata distração frequente.',int:'Acolhimento da mãe e da paciente.',evo:'Demanda definida.',prox:'Entrevista com a responsável.',por:'Validado por '+HELENA+' em 16/09'}),
    R('sessao','21/09','validado',{n:2,dem:'Entrevista com a responsável.',int:'Anamnese.',evo:'Desenvolvimento sem intercorrências.',prox:'Aplicar BPA-2.',por:'Validado por '+HELENA+' em 23/09'}),
    R('sessao','01/10','aguardsup',{n:3,dem:'Aplicação da BPA-2.',int:'Aplicação padronizada e rapport.',evo:'Colaborativa. Cansaço no fim da tarefa de atenção alternada.',prox:'Corrigir a BPA-2 e marcar devolutiva parcial.'}),
    R('testagem','01/10','correcao',{inst:'BPA-2 · Bateria Psicológica para Avaliação da Atenção',dem:'Aplicado. Falta a correção.'})]},
  {id:'ls',nome:'Laura S. Brito',ini:'LB',idade:'27 anos',tipo:'Psicoterapia individual',estag:JULIA,desde:'28/08/2026',proxima:'Sex 09/10 · 14:00',
   plano:{obj:'Reduzir a ansiedade ligada ao trabalho e melhorar o sono.',estr:'Psicoeducação sobre ansiedade, técnicas de respiração e registro de pensamentos.',freq:'Semanal, 50 min',reav:'30/10/2026'},
   reg:[R('acolhimento','28/08','validado',{dem:'Ansiedade desde a mudança de emprego.',int:'Escuta e acolhimento.',evo:'Indicação de psicoterapia individual.',prox:'Contrato terapêutico.',por:'Validado por '+HELENA+' em 31/08'}),
    R('sessao','04/09','validado',{n:2,dem:'Rotina de trabalho e sono.',int:'Contrato terapêutico e escuta.',evo:'Relata dormir 5 h por noite.',prox:'Psicoeducação sobre ansiedade.',por:'Validado por '+HELENA+' em 08/09'}),
    R('falta','11/09','faltaj',{n:3,comp:'Falta justificada',dem:'Justificada por telefone (consulta médica).'}),
    R('sessao','18/09','validado',{n:4,dem:'Preocupação constante com prazos.',int:'Psicoeducação sobre ansiedade.',evo:'Identificou gatilhos no início da semana.',prox:'Aplicar BAI.',por:'Validado por '+HELENA+' em 21/09'}),
    R('testagem','22/09','concluida',{inst:'BAI · Inventário de Ansiedade de Beck',dem:'Instrumento aplicado e corrigido. Ansiedade moderada.'}),
    R('sessao','25/09','validado',{n:5,dem:'Resultado do BAI e rotina de sono.',int:'Devolutiva do BAI e técnica de respiração.',evo:'Praticou a respiração três vezes na semana.',prox:'Registro de pensamentos.',coment:'Bom manejo da devolutiva. Na próxima, retome a rotina de sono.',por:'Validado por '+HELENA+' em 27/09'}),
    R('sessao','02/10','rascunho',{n:6,dem:'Relato sobre dificuldades de adaptação à nova rotina de trabalho.',int:'Escuta, psicoeducação.'})]},
  {id:'cf',nome:'Carlos F. Dias',ini:'CD',idade:'45 anos',tipo:'Psicoterapia individual',estag:JULIA,desde:'10/07/2026',proxima:'Qua 07/10 · 10:00',
   plano:{obj:'Elaborar o luto pela morte do pai e retomar a rotina.',estr:'Escuta, ritual de despedida e retomada gradual de atividades.',freq:'Semanal, 50 min',reav:'20/10/2026'},
   reg:[R('acolhimento','10/07','validado',{dem:'Luto recente.',int:'Acolhimento.',evo:'Indicação de psicoterapia.',prox:'Iniciar sessões semanais.',por:'Validado por '+HELENA+' em 13/07'}),
    R('testagem','24/07','concluida',{inst:'BDI-II · Inventário de Depressão de Beck',dem:'Aplicado e corrigido. Sintomas leves.'}),
    R('sessao','23/09','validado',{n:11,dem:'Aniversário do pai.',int:'Escuta.',evo:'Conseguiu visitar a família.',prox:'Planejar retomada do futebol.',por:'Validado por '+HELENA+' em 25/09'}),
    R('sessao','30/09','validado',{n:12,dem:'Retomada de atividades.',int:'Planejamento de atividades.',evo:'Voltou a jogar futebol no sábado.',prox:'Preparar a reavaliação do plano.',por:'Validado por '+HELENA+' em 02/10'})]},
  {id:'lr',nome:'Lucas M. Rocha',ini:'LR',idade:'9 anos',tipo:'Avaliação psicológica',estag:JULIA,desde:'07/10/2026',proxima:'Sex 09/10 · 09:00',lucas:true,
   plano:{obj:'Avaliar funcionamento cognitivo e indicar apoios pedagógicos para a escola.',estr:'Entrevista com responsável, WISC-IV e Figuras Complexas de Rey.',freq:'3 sessões',reav:'—'},
   reg:[R('sessao','07/10','validado',{n:1,dem:'Entrevista com a responsável.',int:'Anamnese.',evo:'Dificuldade de leitura desde o 2º ano.',prox:'WISC-IV parte 1.',por:'Validado por '+HELENA+' em 08/10'}),
    R('testagem','09/10','concluida',{inst:'WISC-IV · subtestes 1 a 8',dem:'Aplicado e corrigido.'}),
    R('testagem','14/10','concluida',{inst:'WISC-IV · subtestes 9 a 15 · Figuras de Rey',dem:'Aplicado e corrigido.'})]},
  {id:'to',nome:'Tiago O. Ramos',ini:'TR',idade:'19 anos',tipo:'Psicoterapia individual',estag:'Tomás Ferreira',desde:'01/09/2026',proxima:'Ter 06/10 · 09:00',
   plano:{obj:'Fortalecer a rede de apoio e manejar crises.',estr:'Plano de segurança, escuta e articulação com a rede.',freq:'Semanal, 50 min',reav:'01/12/2026'},
   reg:[R('acolhimento','01/09','validado',{dem:'Tristeza e isolamento após mudança de cidade.',int:'Acolhimento.',evo:'Indicação de psicoterapia.',prox:'Sessões semanais.',por:'Validado por '+HELENA+' em 03/09'}),
    R('sessao','05/10','aguardsup',{n:4,risco:true,dem:'Relata pensamentos de morte nas últimas duas semanas, sem plano estruturado.',int:'Avaliação de risco, plano de segurança e contato com a irmã.',evo:'Aceitou o plano de segurança e retorno em 48 h.',prox:'Revisar o plano de segurança e avaliar encaminhamento à psiquiatria.'})]},
  {id:'fa',nome:'Fernanda T. Alves',ini:'FA',idade:'41 anos',tipo:'Avaliação psicológica',estag:'Beatriz Kunz',desde:'03/09/2026',proxima:'Qui 08/10 · 08:00',
   plano:{obj:'Avaliação para cirurgia bariátrica.',estr:'Entrevistas e instrumentos de rastreio.',freq:'4 sessões',reav:'—'},
   reg:[R('acolhimento','03/09','validado',{dem:'Pedido da equipe de cirurgia.',int:'Acolhimento.',evo:'Demanda definida.',prox:'Entrevista.',por:'Validado por '+HELENA+' em 05/09'}),
    R('sessao','24/09','aguardsup',{n:3,dem:'Hábitos alimentares e expectativas sobre a cirurgia.',int:'Entrevista semiestruturada.',evo:'Expectativas realistas e boa rede de apoio.',prox:'Devolutiva.'})]}
 ],
 // nível: critico | atencao | info   ·   st: aberto | lido | resolvido
 alertas:[
  {id:'a1',nivel:'critico',pac:'to',estag:'Tomás Ferreira',titulo:'Sinal de risco registrado',texto:'Tomás Ferreira sinalizou risco no atendimento de Tiago O. Ramos hoje, às 09:42.',quando:'Hoje, 09:42',para:['preceptora'],st:'aberto'},
  {id:'a2',nivel:'critico',pac:'rm',estag:JULIA,titulo:'2 faltas seguidas sem justificativa',texto:'Renato M. Souza faltou em 21/09 e 28/09 sem justificar. A última sessão foi em 14/09.',quando:'Ontem, 18:00',para:['estagiaria','preceptora'],st:'aberto'},
  {id:'a3',nivel:'critico',pac:'fa',estag:'Beatriz Kunz',titulo:'Registro sem validação há 11 dias',texto:'A sessão 3 de Fernanda T. Alves aguarda validação desde 24/09.',quando:'Hoje, 07:00',para:['preceptora'],st:'aberto'},
  {id:'a4',nivel:'atencao',pac:'ls',estag:JULIA,titulo:'Sessão sem registro após 48 h',texto:'A sessão 6 de 02/10 continua em rascunho.',quando:'Hoje, 07:00',para:['estagiaria'],st:'aberto'},
  {id:'a5',nivel:'atencao',pac:'ap',estag:JULIA,titulo:'Correção de teste pendente',texto:'BPA-2 aplicada em 01/10 ainda sem correção.',quando:'Sáb, 07:00',para:['estagiaria','preceptora'],st:'aberto'},
  {id:'a6',nivel:'atencao',pac:'cf',estag:JULIA,titulo:'Reavaliação do plano terapêutico',texto:'Reavaliação prevista para 20/10.',quando:'Sex, 07:00',para:['estagiaria','preceptora'],st:'aberto'},
  {id:'a7',nivel:'info',pac:'ls',estag:JULIA,titulo:'Comentário da supervisora',texto:HELENA+' comentou a sessão 5 de Laura S. Brito.',quando:'27/09',para:['estagiaria'],st:'aberto'},
  {id:'a8',nivel:'info',pac:null,estag:JULIA,titulo:'Lembrete de agenda',texto:'Supervisão em grupo hoje, às 10:00, na sala de reuniões 2.',quando:'Hoje, 07:00',para:['estagiaria'],st:'aberto'},
  {id:'a9',nivel:'info',pac:'to',estag:'Tomás Ferreira',titulo:'Novo paciente atribuído',texto:'Tiago O. Ramos foi atribuído a Tomás Ferreira.',quando:'01/09',para:['preceptora'],st:'lido'}
 ]
});

/* ----- Consultas ----- */
const pacPor=id=>S.pacs.find(p=>p.id===id);
const podeVerPront=p=>S.role==='preceptora'||(S.role==='estagiaria'&&p.estag===JULIA);
const pacsVisiveis=()=>S.role==='estagiaria'?S.pacs.filter(p=>p.estag===JULIA):S.pacs;
const ehRegistro=r=>r.t==='sessao'||r.t==='acolhimento';
function ultimaSessao(p){const r=[...p.reg].reverse().find(ehRegistro);return r?r.data:'—'}
function statusPront(p){const r=[...p.reg].reverse().find(ehRegistro);return r?r.st:null}
function statusTestagem(p){
  if(p.lucas) return ['solicitada','testagem'].includes(S.lucas)?'emtestagem':'concluida';
  const t=[...p.reg].reverse().find(r=>r.t==='testagem');return t?t.st:null;
}
const alertasVisiveis=()=>S.alertas.filter(a=>a.para.includes(S.role)&&(S.role!=='estagiaria'||a.estag===JULIA));
const alertaAberto=a=>a.st!=='resolvido'&&!(a.nivel==='info'&&a.st==='lido');
const alertasAbertos=()=>alertasVisiveis().filter(alertaAberto);
const criticosAbertos=()=>alertasVisiveis().filter(a=>a.nivel==='critico'&&a.st!=='resolvido');
function alertaDoPac(p){const l=alertasAbertos().filter(a=>a.pac===p.id);return l.find(a=>a.nivel==='critico')||l.find(a=>a.nivel==='atencao')||null}
function resolverAlerta(id,acao){const a=S.alertas.find(x=>x.id===id); if(a&&a.st!=='resolvido'){a.st='resolvido';a.acao=acao}}
function proxNumero(p){return Math.max(0,...p.reg.filter(r=>r.n).map(r=>r.n))+1}
const aguardandoValidacao=()=>S.pacs.flatMap(p=>p.reg.filter(r=>r.st==='aguardsup').map(r=>({p,r})));

/* ----- Alertas: faixa crítica, faixa de atenção, sino e janela ----- */
function sinoHTML(){
  if(!['estagiaria','preceptora'].includes(S.role)) return '';
  const n=alertasAbertos().length;
  return `<button class="ibtn sino" data-go="alertas" aria-label="Alertas: ${n} abertos" title="Central de alertas">${ic('sino')}${n?`<span class="badge" aria-hidden="true">${n}</span>`:''}</button>`;
}
function faixaCritica(){
  if(!['estagiaria','preceptora'].includes(S.role)) return '';
  const l=criticosAbertos(); if(!l.length) return '';
  const mais=l.length-1;
  return `<section class="faixa critico" aria-label="Alertas críticos">${l.slice(0,1).map(a=>{const p=pacPor(a.pac);return `<div class="faixa-li">
    ${ic('alerta')}<div class="faixa-tx"><b>Alerta crítico:</b> ${a.titulo}${p?` · paciente <b>${p.nome}</b>`:''}${S.role==='preceptora'?` <span class="faixa-q">(estag. ${a.estag})</span>`:''}${a.st==='lido'?' <span class="faixa-q">· leitura confirmada, falta registrar a ação</span>':''}</div>
    <div class="faixa-ac">${p?`<button class="btn branco" data-abrir-pac="${p.id}">Ver paciente</button>`:''}<button class="btn perigo" data-tratar="${a.id}">Tratar alerta</button></div></div>`}).join('')}
    ${mais?`<div class="faixa-li faixa-mais"><span>Mais ${mais} alerta${mais>1?'s':''} crítico${mais>1?'s':''} aguardando ação.</span><button class="btn branco" data-crit-todos>Ver todos os críticos</button></div>`:''}</section>`;
}
function faixaAtencao(){
  const l=alertasAbertos().filter(a=>a.nivel==='atencao'); if(!l.length) return '';
  return `<div class="faixa atencao">${ic('bandeira')}<div class="faixa-tx"><b>Atenção:</b> ${l.map(a=>{const p=pacPor(a.pac);return `${a.titulo.toLowerCase().replace(/^./,c=>c.toUpperCase())}${p?` (${p.nome})`:''}`}).join(' · ')}</div><div class="faixa-ac"><button class="btn neutro" data-go="alertas">Ver alertas</button></div></div>`;
}
function acaoCritica(a){
  if(S.role==='estagiaria') return 'Agendar supervisão extra';
  return a.estag===JULIA||a.estag==='Tomás Ferreira'||a.estag==='Beatriz Kunz'?'Contatar estagiário':'Registrar ação';
}
function modalAlertaHTML(){
  const a=S.alertas.find(x=>x.id===S.modalAlerta); if(!a) return '';
  const p=pacPor(a.pac), lido=a.st!=='aberto';
  return `<dialog class="modal modal-alerta" id="dlg-alerta" aria-labelledby="dlg-alerta-t">
   <div class="modal-h"><div class="ic">${ic('alerta')}</div><div><h2 id="dlg-alerta-t">Alerta crítico</h2><p>${a.quando}${S.role==='preceptora'?` · estagiário ${a.estag}`:''}</p></div></div>
   <p style="font-size:1.02rem"><b>${a.titulo}.</b> ${a.texto}</p>
   <p class="small muted" style="margin-top:10px">Este aviso fica no topo do sistema até alguém confirmar a leitura e registrar uma ação.</p>
   <label class="opc" style="margin-top:16px"><input type="checkbox" id="ck-leitura" ${lido?'checked':''}><span><b>Confirmo a leitura deste alerta</b></span></label>
   <div class="row" style="margin-top:16px;justify-content:flex-end">
    <button class="btn link" id="alerta-depois">Ver depois</button>
    ${p?`<button class="btn sec" data-abrir-pac="${p.id}" data-fecha-alerta>Ver paciente</button>`:''}
    <button class="btn perigo" id="alerta-acao" ${lido?'':'disabled'}>${acaoCritica(a)}</button>
   </div>
   ${lido?'':'<p class="small muted" id="alerta-dica" style="margin-top:8px;text-align:right">Marque a confirmação de leitura para registrar a ação.</p>'}
  </dialog>`;
}

V['alertas']=()=>{
  const todos=alertasVisiveis(), ab=todos.filter(a=>a.st!=='resolvido');
  const cont=n=>ab.filter(a=>n==='todos'||a.nivel===n).length;
  let l=ab.filter(a=>(S.alertaNivel==='todos'||a.nivel===S.alertaNivel)&&(S.alertaPac==='todos'||a.pac===S.alertaPac));
  const ordem={critico:0,atencao:1,info:2}; l.sort((x,y)=>ordem[x.nivel]-ordem[y.nivel]);
  const pacsAl=[...new Set(todos.map(a=>a.pac).filter(Boolean))].map(pacPor);
  const res=todos.filter(a=>a.st==='resolvido');
  const item=a=>{const p=pacPor(a.pac);
    const ac=a.nivel==='critico'?`<button class="btn perigo" data-tratar="${a.id}">Abrir</button>`
      :a.nivel==='atencao'?(p?`<button class="btn sec" data-abrir-pac="${p.id}">Ver paciente</button>`:'')
      :(a.st==='aberto'?`<button class="btn neutro" data-lido="${a.id}">Marcar como lido</button>`:'<span class="small muted">Lido</span>');
    return `<li class="al ${a.nivel}"><div class="al-ic">${ic(STATUS[a.nivel][1])}</div>
     <div class="al-tx"><div class="row" style="gap:8px">${pill(a.nivel)}<b>${a.titulo}</b></div>
      <div class="small">${p?`Paciente ${p.nome}`:''}${p&&S.role==='preceptora'?' · ':''}${S.role==='preceptora'?`estag. ${a.estag}`:''}</div>
      <div class="small muted">${a.texto}</div>
      <div class="small muted">${a.quando}${a.nivel==='critico'?(a.st==='lido'?' · leitura confirmada':' · não lido'):''}</div></div>
     <div class="al-ac">${ac}</div></li>`};
  return cab('Alertas',`Central de alertas`,S.role==='preceptora'?'Alertas de todos os seus estagiários. Os críticos ajudam a decidir o que levar para a supervisão.':'Seus alertas, do mais urgente ao informativo.')+
  `<div class="niveis small">
    <div><span class="pill p-cancel">${ic('alerta')}Crítico</span> Faixa vermelha no topo e janela ao entrar. Só sai com leitura confirmada e ação registrada.</div>
    <div><span class="pill p-atencao">${ic('bandeira')}Atenção</span> Faixa amarela no painel e marca na linha do paciente.</div>
    <div><span class="pill p-lembrete">${ic('info')}Informativo</span> Só no sino e nesta central.</div></div>
  <section class="card">
   <div class="row" style="justify-content:space-between;margin-bottom:14px">
    <div class="seg" role="group" aria-label="Nível">${[['todos','Todos'],['critico','Críticos'],['atencao','Atenção'],['info','Informativos']].map(f=>`<button data-anivel="${f[0]}" aria-pressed="${S.alertaNivel===f[0]}">${f[1]} (${cont(f[0])})</button>`).join('')}</div>
    <div class="campo" style="flex-direction:row;align-items:center;gap:8px"><label for="f-apac" class="small" style="font-weight:700">Paciente</label><select id="f-apac" class="inp" style="min-height:40px;width:auto">
     <option value="todos">Todos</option>${pacsAl.map(p=>`<option value="${p.id}" ${S.alertaPac===p.id?'selected':''}>${p.nome}</option>`).join('')}</select></div>
   </div>
   ${l.length?`<ul class="als">${l.map(item).join('')}</ul>`:`<p class="muted">Nenhum alerta aberto com esse filtro.</p>`}
  </section>
  ${res.length?`<details class="card" style="margin-top:16px"><summary style="cursor:pointer;font-weight:700">Resolvidos (${res.length})</summary>
   <ul class="als" style="margin-top:12px">${res.map(a=>{const p=pacPor(a.pac);return `<li class="al resolvido"><div class="al-ic">${ic('confirmada')}</div><div class="al-tx"><b>${a.titulo}</b><div class="small muted">${p?p.nome+' · ':''}${a.acao||'Resolvido'}</div></div></li>`}).join('')}</ul></details>`:''}`;
};

/* ----- Painel da estagiária: pacientes ----- */
function painelPacientes(){
  const ps=pacsVisiveis(), ag=ps.flatMap(p=>p.reg.filter(r=>r.st==='aguardsup')).length;
  const tiles=`<div class="tiles">
    <div class="tile"><div class="t cor-prim">${ic('paciente')}Pacientes ativos</div><div class="n">${ps.length}</div><div class="d">em psicoterapia ou avaliação</div></div>
    <div class="tile"><div class="t cor-prim">${ic('calendario')}Sessões nesta semana</div><div class="n">6</div><div class="d">4 hoje · 2 até sexta</div></div>
    <div class="tile"><div class="t cor-lembrete">${ic('assinar')}Aguardando supervisão</div><div class="n">${ag}</div><div class="d">registros enviados</div></div>
    <div class="tile ${criticosAbertos().length?'critico':''}"><div class="t cor-cancel">${ic('alerta')}Alertas abertos</div><div class="n">${alertasAbertos().length}</div><div class="d">${criticosAbertos().length} crítico${criticosAbertos().length===1?'':'s'}</div></div>
   </div>`;
  const linha=p=>{const a=alertaDoPac(p), st=statusPront(p), te=statusTestagem(p);
    return `<tr class="${a?a.nivel:''}"><td data-l="Paciente"><button class="nome-btn" data-abrir-pac="${p.id}"><span class="nome">${p.nome}</span><span class="muted">${p.idade}</span></button></td>
     <td data-l="Tipo">${p.tipo.replace(' individual','')}</td>
     <td data-l="Última sessão" class="tab">${ultimaSessao(p)}</td>
     <td data-l="Prontuário">${st?pill(st):'—'}</td>
     <td data-l="Testagem">${te?pill(te):'<span class="muted">—</span>'}</td>
     <td data-l="Alerta">${a?pill(a.nivel):'<span class="muted">—</span>'}</td>
     <td class="acao" style="text-align:right"><button class="btn" data-registrar="${p.id}">${ic('mais')}Registrar sessão</button></td></tr>`};
  return tiles+`<section class="card" style="margin-bottom:16px"><div class="titulo-placa">Meus pacientes<div class="acoes"><button class="btn sec" data-go="pront">${ic('prontuario')}Todos os prontuários</button></div></div>
   <table class="tabela"><thead><tr><th>Paciente</th><th>Tipo</th><th>Última sessão</th><th>Prontuário</th><th>Testagem</th><th>Alerta</th><th></th></tr></thead><tbody>${ps.map(linha).join('')}</tbody></table></section>`;
}

/* ----- Lista de prontuários ----- */
V['pront']=()=>{
  const ps=pacsVisiveis();
  if(S.role==='recepcao') return cab('Prontuários','Acompanhamentos na Psicologia','Outros serviços do Centro de Saúde veem só quem está em acompanhamento. O conteúdo clínico é sigiloso.')+
   `<div class="aviso" style="margin-bottom:16px">${ic('cadeado')}<span>Registros clínicos só ficam visíveis para o estagiário responsável, a supervisão e a coordenação (Resolução CFP nº 001/2009 e LGPD).</span></div>
   <section class="card"><table class="tabela"><thead><tr><th>Paciente</th><th>Situação</th><th>Estagiário</th><th>Próxima sessão</th></tr></thead><tbody>
   ${ps.map(p=>`<tr><td data-l="Paciente"><span class="nome">${p.nome}</span></td><td data-l="Situação"><span class="pill p-ok">${ic('psi')}Em acompanhamento</span></td><td data-l="Estagiário">${p.estag}</td><td data-l="Próxima sessão" class="tab">${p.proxima}</td></tr>`).join('')}
   </tbody></table></section>`;
  return cab('Prontuários',S.role==='estagiaria'?'Meus prontuários':'Prontuários dos estagiários','Atendimentos e testagens na mesma linha do tempo. Cada registro passa pela supervisão antes de entrar no prontuário.')+
  `<section class="card"><table class="tabela"><thead><tr><th>Paciente</th><th>Tipo</th>${S.role==='preceptora'?'<th>Estagiário</th>':''}<th>Última sessão</th><th>Prontuário</th><th>Alerta</th><th></th></tr></thead><tbody>
  ${ps.map(p=>{const a=alertaDoPac(p),st=statusPront(p);return `<tr class="${a?a.nivel:''}"><td data-l="Paciente"><div><div class="nome">${p.nome}</div><div class="muted">${p.idade} · desde ${p.desde}</div></div></td>
   <td data-l="Tipo">${p.tipo}</td>${S.role==='preceptora'?`<td data-l="Estagiário">${p.estag}</td>`:''}<td data-l="Última sessão" class="tab">${ultimaSessao(p)}</td>
   <td data-l="Prontuário">${st?pill(st):'—'}</td><td data-l="Alerta">${a?pill(a.nivel):'<span class="muted">—</span>'}</td>
   <td class="acao" style="text-align:right"><button class="btn neutro" data-abrir-pac="${p.id}">Abrir prontuário ${ic('seguir')}</button></td></tr>`}).join('')}
  </tbody></table></section>`;
};

/* ----- Prontuário do paciente ----- */
const ABAS_PRONT=[['atend','Atendimentos'],['plano','Plano terapêutico'],['testes','Testagens'],['anexos','Anexos'],['saida','Encerramento / transferência']];
function rotulo(r){return r.t==='acolhimento'?'Acolhimento':r.t==='testagem'?'Testagem':`Sessão ${r.n}`}
function subRotulo(r){
  if(r.t==='testagem') return r.st==='correcao'?'Aplicado · correção pendente':'Instrumento aplicado e corrigido';
  if(r.st==='rascunho') return 'Em edição pelo estagiário';
  if(r.st==='aguardsup') return 'Enviado para a supervisão';
  if(r.st==='devolvido') return 'Devolvido com comentário da supervisão';
  if(r.st==='faltaj') return r.dem||'Falta justificada';
  if(r.st==='falta') return 'Sem justificativa';
  return r.por||'';
}
const editavel=r=>S.role==='estagiaria'&&ehRegistro(r)&&['rascunho','devolvido'].includes(r.st);

V['prontuario']=()=>{
  const p=pacPor(S.pac)||S.pacs[0];
  if(!podeVerPront(p)) return voltar('pront','Voltar para prontuários')+cab('Prontuário',p.nome,'')+
   `<section class="card" style="max-width:720px"><div class="card-h"><div class="ic">${ic('cadeado')}</div><div><h2>Em acompanhamento na Psicologia</h2><p>Você vê só a situação do acompanhamento.</p></div></div>
    <dl class="kv"><dt>Situação</dt><dd><span class="pill p-ok">${ic('psi')}Em acompanhamento</span></dd><dt>Desde</dt><dd>${p.desde}</dd><dt>Estagiário</dt><dd>${p.estag}</dd><dt>Próxima sessão</dt><dd>${p.proxima}</dd></dl>
    <div class="aviso" style="margin-top:16px">${ic('cadeado')}<span>O conteúdo clínico é sigiloso. Só o estagiário responsável, a supervisão e a coordenação acessam os registros (Resolução CFP nº 001/2009 e LGPD, que trata dados de saúde como sensíveis).</span></div></section>`;
  const a=alertaDoPac(p);
  return voltar(S.role==='estagiaria'?'hoje':'pront',S.role==='estagiaria'?'Voltar para o painel':'Voltar para prontuários')+
   cab('Prontuário de atendimentos',`Prontuário · ${p.nome}`,'')+
   `<div class="card pac-cab">
     <div class="av">${p.ini}</div>
     <div style="flex:1 1 240px;min-width:0"><div style="font-weight:700;font-size:1.06rem">${p.nome} · ${p.idade}</div><div class="muted small">Desde ${p.desde} · estagiário ${p.estag} · supervisão ${HELENA} · próxima sessão ${p.proxima}</div></div>
     <div class="row">${tag(p.tipo)}<span class="chip">${ic('cadeado')}Acesso restrito: estagiário, supervisão e coordenação</span>${a?pill(a.nivel):''}</div></div>
   <div class="subabas" role="tablist" aria-label="Partes do prontuário">${ABAS_PRONT.map(x=>`<button role="tab" data-paba="${x[0]}" aria-selected="${S.prontAba===x[0]}">${x[1]}</button>`).join('')}</div>
   <div role="tabpanel">${({atend:abaAtend,plano:abaPlano,testes:abaTestes,anexos:abaAnexos,saida:abaSaida})[S.prontAba](p)}</div>`;
};

function abaAtend(p){
  const lista=[...p.reg].map((r,i)=>[r,i]).reverse();
  if(S.sel===null){const rasc=p.reg.findIndex(r=>editavel(r)); S.sel=rasc>=0?rasc:p.reg.length-1}
  const tl=`<ol class="tl2">${S.role==='estagiaria'?`<li><button class="tl2-b novo ${S.sel==='novo'?'at':''}" data-tl="novo"><span class="dot"></span><span><b>${ic('mais')} Nova sessão</b><span class="q">Registrar o atendimento de hoje</span></span></button></li>`:''}
   ${lista.map(([r,i])=>`<li><button class="tl2-b ${r.t==='testagem'?'teste':''} ${S.sel===i?'at':''}" data-tl="${i}" aria-current="${S.sel===i}"><span class="dot"></span>
     <span><b>${rotulo(r)} · ${r.data}</b> ${pill(r.st)}${r.risco?` <span class="pill p-cancel">${ic('alerta')}Risco</span>`:''}<span class="q">${r.t==='testagem'?r.inst+' · ':''}${subRotulo(r)}</span></span></button></li>`).join('')}</ol>
   <div class="legenda small muted"><span><i class="dot"></i>Atendimento</span><span><i class="dot teste"></i>Testagem</span></div>`;
  const r=S.sel==='novo'?null:p.reg[S.sel];
  const painel=(S.sel==='novo'||(r&&editavel(r)))?formSessao(p,r):detalheReg(p,r);
  return `<div class="grid"><section class="card c5"><div class="card-h"><div class="ic">${ic('relogio')}</div><div><h2>Linha do tempo do caso</h2><p>Atendimentos e testagens, do mais recente ao mais antigo.</p></div></div>${tl}</section>
   <section class="card c7">${painel}</section></div>`;
}
function formSessao(p,r){
  const d=r||S.draft||{data:HOJE_DATA,n:proxNumero(p),mod:'Individual',comp:'Presente',dem:'',int:'',evo:'',prox:'',risco:false};
  const n=r?r.n:(d.n||proxNumero(p));
  const sel=(id,ops,v)=>`<select id="${id}" class="inp">${ops.map(o=>`<option ${o===v?'selected':''}>${o}</option>`).join('')}</select>`;
  return `<div class="card-h"><div class="ic">${ic('assinar')}</div><div><h2>Registro da sessão ${n}</h2><p>${r?pill(r.st):'Novo registro'}</p></div></div>
   ${r&&r.st==='devolvido'&&r.coment?`<div class="aviso agir" style="margin-bottom:14px">${ic('devolver')}<span><b>Comentário da supervisão:</b> ${esc(r.coment)}</span></div>`:''}
   <div class="campos campos3">
    <div class="campo"><label for="r-data">Data</label><input id="r-data" class="inp" value="${esc(r?r.data+(r.data.length===5?'/2026':''):d.data)}"></div>
    <div class="campo"><label for="r-mod">Modalidade</label>${sel('r-mod',['Individual','Familiar','Casal','Grupo','On-line'],d.mod)}</div>
    <div class="campo"><label for="r-comp">Comparecimento</label>${sel('r-comp',['Presente','Falta justificada','Falta sem justificativa'],d.comp)}</div>
   </div>
   <div class="stack" style="gap:14px;margin-top:14px">
    <div class="campo"><label for="r-dem">Demanda trabalhada na sessão *</label><textarea id="r-dem" class="inp" style="min-height:72px">${esc(d.dem)}</textarea></div>
    <div class="campo"><label for="r-int">Intervenções realizadas</label><textarea id="r-int" class="inp" style="min-height:72px">${esc(d.int)}</textarea></div>
    <div class="campo"><label for="r-evo">Evolução observada</label><textarea id="r-evo" class="inp" style="min-height:72px">${esc(d.evo)}</textarea></div>
    <div class="campo"><label for="r-prox">Plano para a próxima sessão</label><textarea id="r-prox" class="inp" style="min-height:72px">${esc(d.prox)}</textarea></div>
    <label class="opc risco"><input type="checkbox" id="r-risco" ${d.risco?'checked':''}><span><b>Sinalizar risco à supervisora</b><span class="muted" style="display:block">Gera um alerta crítico para ${HELENA}.</span></span></label>
    <div class="aviso atencao">${ic('cadeado')}<span>Este registro só entra no prontuário depois da validação da supervisora.</span></div>
   </div>
   <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn neutro" id="r-salvar">Salvar rascunho</button><button class="btn" id="r-enviar">${ic('assinar')}Enviar para supervisão</button></div>`;
}
function detalheReg(p,r){
  if(!r) return '<p class="muted">Escolha um item da linha do tempo.</p>';
  if(r.t==='testagem') return `<div class="card-h"><div class="ic">${ic('teste')}</div><div><h2>Testagem · ${r.data}</h2><p>${r.inst}</p></div></div>
    <dl class="kv"><dt>Situação</dt><dd>${pill(r.st)}</dd><dt>Registro</dt><dd>${esc(r.dem)}</dd></dl>
    <div class="row" style="margin-top:16px"><button class="btn sec" data-paba="testes">Ver testagens do paciente</button>${p.lucas?`<button class="btn neutro" data-go="laudos">Ver avaliação e laudo</button>`:''}</div>`;
  const kv=[['Comparecimento',r.comp],['Modalidade',r.mod],['Demanda trabalhada',r.dem],['Intervenções',r.int],['Evolução',r.evo],['Próxima sessão',r.prox]].filter(x=>x[1]);
  const valida=S.role==='preceptora'&&r.st==='aguardsup';
  return `<div class="card-h"><div class="ic">${ic(r.t==='falta'?'naoveio':'laudo')}</div><div><h2>${rotulo(r)} · ${r.data}</h2><p>${pill(r.st)} ${r.por?`<span class="small muted">${r.por}</span>`:''}</p></div></div>
   ${r.risco?`<div class="aviso critico" style="margin-bottom:14px">${ic('alerta')}<span><b>O estagiário sinalizou risco neste atendimento.</b> Um alerta crítico foi enviado à supervisão.</span></div>`:''}
   <dl class="kv kv-larga">${kv.map(x=>`<dt>${x[0]}</dt><dd>${esc(x[1])}</dd>`).join('')}</dl>
   ${r.coment&&r.st!=='devolvido'?`<div class="nota" style="margin-top:14px;border-color:var(--primario)"><b>Comentário da supervisão</b><div>${esc(r.coment)}</div></div>`:''}
   ${r.st==='aguardsup'&&S.role==='estagiaria'?`<div class="aviso" style="margin-top:14px">${ic('relogio')}<span>Aguardando a validação de ${HELENA}. Você recebe um aviso quando ela comentar ou validar.</span></div>`:''}
   ${valida?`<hr class="sep"><div class="campo"><label for="v-coment">Comentário para ${p.estag}</label><textarea id="v-coment" class="inp" style="min-height:80px" placeholder="Opcional para validar. Obrigatório para devolver."></textarea></div>
    <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn neutro" id="v-devolver">${ic('devolver')}Devolver com comentário</button><button class="btn" id="v-validar">${ic('confirmada')}Validar registro</button></div>`:''}`;
}
function abaPlano(p){
  const ed=S.role==='estagiaria', pl=p.plano, al=S.alertas.find(a=>a.id==='a6'&&a.pac===p.id&&a.st!=='resolvido');
  const f=(id,l,v,ta)=>`<div class="campo ${ta?'full':''}"><label for="${id}">${l}</label>${ta?`<textarea id="${id}" class="inp" ${ed?'':'readonly'} style="min-height:80px">${esc(v)}</textarea>`:`<input id="${id}" class="inp" ${ed?'':'readonly'} value="${esc(v)}">`}</div>`;
  return `<section class="card" style="max-width:860px"><div class="card-h"><div class="ic">${ic('lista')}</div><div><h2>Plano terapêutico</h2><p>Objetivos combinados com o paciente e data de reavaliação.</p></div></div>
   ${al?`<div class="aviso atencao" style="margin-bottom:14px">${ic('bandeira')}<span><b>Reavaliação perto:</b> prevista para ${pl.reav}.</span></div>`:''}
   <div class="campos">${f('pl-obj','Objetivos',pl.obj,1)}${f('pl-estr','Estratégias',pl.estr,1)}${f('pl-freq','Frequência',pl.freq)}${f('pl-reav','Data de reavaliação',pl.reav)}</div>
   ${ed?`<div class="row" style="margin-top:16px;justify-content:flex-end">${al?`<button class="btn sec" id="pl-reavaliar">Registrar reavaliação</button>`:''}<button class="btn" id="pl-salvar">Salvar plano</button></div>`:''}</section>`;
}
function abaTestes(p){
  const ts=p.reg.filter(r=>r.t==='testagem');
  return `<section class="card" style="max-width:860px"><div class="card-h"><div class="ic">${ic('teste')}</div><div><h2>Testagens</h2><p>Instrumentos aplicados neste acompanhamento. Aparecem também na linha do tempo.</p></div></div>
   ${ts.length?`<table class="tabela"><thead><tr><th>Data</th><th>Instrumento</th><th>Situação</th><th></th></tr></thead><tbody>
   ${ts.map(r=>`<tr><td data-l="Data" class="tab">${r.data}</td><td data-l="Instrumento">${r.inst}</td><td data-l="Situação">${pill(r.st)}</td>
    <td class="acao" style="text-align:right">${r.st==='correcao'&&S.role==='estagiaria'?`<button class="btn sec" data-corrigir="${p.reg.indexOf(r)}">Registrar correção</button>`:''}</td></tr>`).join('')}</tbody></table>`
   :'<p class="muted">Nenhuma testagem neste acompanhamento.</p>'}
   ${p.lucas?`<div class="row" style="margin-top:14px"><button class="btn neutro" data-go="laudos">Ver avaliação e laudo</button></div>`:''}
   <p class="small muted" style="margin-top:12px">Protocolos de resposta originais ficam no arquivo físico do serviço, sala 2.</p></section>`;
}
function abaAnexos(p){
  const an=[['Termo de consentimento livre e esclarecido','PDF · assinado em '+p.desde.slice(0,5)],['Contrato terapêutico','PDF · '+p.desde.slice(0,5)]];
  return `<section class="card" style="max-width:860px"><div class="card-h"><div class="ic">${ic('anexo')}</div><div><h2>Anexos</h2><p>Documentos do acompanhamento. Mesmo sigilo dos registros.</p></div></div>
   <ul class="anexos">${an.map(x=>`<li>${ic('laudo')}<div><b>${x[0]}</b><div class="small muted">${x[1]}</div></div></li>`).join('')}</ul>
   ${S.role==='estagiaria'?`<button class="btn sec" style="margin-top:14px" id="anexo-add">${ic('mais')}Adicionar anexo</button>`:''}</section>`;
}
function abaSaida(p){
  const s=S.saida[p.id]||{tipo:'transf',st:null,para:'rafael'};
  const outros=ESTAG.filter(e=>e.nome!==p.estag), dest=ESTAG.find(e=>e.id===s.para);
  if(s.st==='liberada') return `<section class="card" style="max-width:860px"><div class="aviso ok">${ic('confirmada')}<span>${s.tipo==='transf'?`<b>Histórico liberado para ${dest.nome}.</b> ${p.estag} não acessa mais este prontuário.`:'<b>Caso encerrado.</b> O prontuário fica arquivado no serviço.'}</span></div></section>`;
  if(s.st==='pedida') return `<section class="card" style="max-width:860px"><div class="card-h"><div class="ic">${ic('assinar')}</div><div><h2>${s.tipo==='transf'?'Transferência pedida':'Encerramento pedido'}</h2><p>Pedido por ${p.estag}. Aguarda a supervisão.</p></div></div>
    <dl class="kv">${s.tipo==='transf'?`<dt>Para</dt><dd>${dest.nome}</dd>`:''}<dt>Motivo</dt><dd>${esc(s.motivo)}</dd></dl>
    ${S.role==='preceptora'?`<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" id="saida-liberar">${ic('confirmada')}${s.tipo==='transf'?`Liberar histórico para ${dest.nome}`:'Confirmar encerramento'}</button></div>`
     :`<div class="aviso" style="margin-top:14px">${ic('relogio')}<span>Aguardando ${HELENA}.</span></div>`}</section>`;
  const tr=s.tipo==='transf';
  return `<section class="card" style="max-width:860px"><div class="card-h"><div class="ic">${ic('encaminhar')}</div><div><h2>Encerramento ou transferência</h2><p>Na troca de estagiários do fim do semestre, quem sai perde o acesso e quem chega só recebe o histórico depois que a supervisão libera.</p></div></div>
   <div class="seg" role="group" aria-label="Tipo"><button data-saida="transf" aria-pressed="${tr}">Transferir para outro estagiário</button><button data-saida="encerrar" aria-pressed="${!tr}">Encerrar acompanhamento</button></div>
   <div class="campos" style="margin-top:16px">
    ${tr?`<div class="campo"><label for="s-para">Novo estagiário</label><select id="s-para" class="inp">${outros.map(e=>`<option value="${e.id}" ${s.para===e.id?'selected':''}>${e.nome} · ${e.disp}</option>`).join('')}</select></div>`:''}
    <div class="campo"><label for="s-mot">Motivo</label><select id="s-mot" class="inp">${(tr?['Fim do semestre de estágio','Incompatibilidade de horário','Pedido do paciente']:['Alta: objetivos alcançados','Desistência do paciente','Encaminhado a outro serviço']).map(o=>`<option>${o}</option>`).join('')}</select></div>
    <div class="campo full"><label for="s-res">Resumo do caso</label><textarea id="s-res" class="inp" placeholder="O essencial para quem continua o acompanhamento."></textarea></div>
   </div>
   ${S.role==='estagiaria'?`<div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" id="saida-pedir">${tr?'Pedir transferência':'Pedir encerramento'}</button></div>`:'<p class="small muted" style="margin-top:12px">O pedido parte do estagiário responsável.</p>'}</section>`;
}

/* ----- Eventos ----- */
function abrirPac(id,aba='atend'){S.pac=id;S.prontAba=aba;S.sel=null;S.draft=null;go('prontuario')}
function lerForm(){const v=id=>document.getElementById(id)?.value??'';
  return {data:v('r-data'),mod:v('r-mod'),comp:v('r-comp'),dem:v('r-dem').trim(),int:v('r-int').trim(),evo:v('r-evo').trim(),prox:v('r-prox').trim(),risco:!!document.getElementById('r-risco')?.checked}}
function guardarRascunhoTela(){if(S.sel==='novo'&&document.getElementById('r-dem')) S.draft=lerForm()}
function salvarRegistro(enviar){
  const p=pacPor(S.pac), f=lerForm();
  if(enviar&&!f.dem){toast('Preencha a demanda trabalhada antes de enviar.','agir','alerta');document.getElementById('r-dem').focus();return}
  const data=f.data.slice(0,5), falta=f.comp!=='Presente';
  let r=S.sel==='novo'?null:p.reg[S.sel];
  if(!r){r=R(falta?'falta':'sessao',data,'rascunho',{n:proxNumero(p)}); p.reg.push(r); S.sel=p.reg.length-1}
  Object.assign(r,{data,mod:f.mod,comp:f.comp,dem:f.dem,int:f.int,evo:f.evo,prox:f.prox,risco:f.risco});
  if(r.t!=='acolhimento') r.t=falta?'falta':'sessao';
  S.draft=null;
  if(!enviar){r.st='rascunho';toast(`Rascunho da sessão ${r.n} salvo.`,'info','laudo');render();return}
  if(falta){r.st=f.comp==='Falta justificada'?'faltaj':'falta'} else {r.st='aguardsup';r.por=''}
  resolverAlerta(S.alertas.find(a=>a.id==='a4'&&a.pac===p.id)?'a4':'', 'Registro enviado para supervisão');
  if(f.risco){S.alertas.unshift({id:'r'+Date.now(),nivel:'critico',pac:p.id,estag:p.estag,titulo:'Sinal de risco registrado',texto:`${p.estag} sinalizou risco na sessão ${r.n} de ${p.nome}.`,quando:'Agora',para:['preceptora'],st:'aberto'});
    toast(`Sessão ${r.n} enviada. ${HELENA} recebeu um alerta crítico.`,'agir','alerta')}
  else toast(falta?`Falta registrada na sessão ${r.n}.`:`Sessão ${r.n} enviada para ${HELENA}.`,'info','assinar');
  render();
}
function bindPront(){
  const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
  $$('[data-abrir-pac]').forEach(b=>b.onclick=()=>{const d=$('#dlg-alerta'); if(b.hasAttribute('data-fecha-alerta')&&d){S.modalAlerta=null;d.close()} abrirPac(b.dataset.abrirPac)});
  $$('[data-registrar]').forEach(b=>b.onclick=()=>{const p=pacPor(b.dataset.registrar), i=p.reg.findIndex(r=>r.st==='rascunho'||r.st==='devolvido'); S.pac=p.id;S.prontAba='atend';S.draft=null;S.sel=i>=0?i:'novo';go('prontuario')});
  $$('[data-paba]').forEach(b=>b.onclick=()=>{guardarRascunhoTela();S.prontAba=b.dataset.paba;render()});
  $$('[data-tl]').forEach(b=>b.onclick=()=>{guardarRascunhoTela();const v=b.dataset.tl;S.sel=v==='novo'?'novo':+v;render()});
  const on=(s,f)=>{const e=$(s); if(e) e.onclick=f};
  on('#r-salvar',()=>salvarRegistro(false)); on('#r-enviar',()=>salvarRegistro(true));
  on('#v-validar',()=>{const p=pacPor(S.pac),r=p.reg[S.sel],c=$('#v-coment').value.trim(); r.st='validado';r.coment=c;r.por=`Validado por ${HELENA} em ${HOJE_DATA.slice(0,5)}`;
    if(p.id==='fa') resolverAlerta('a3','Registro validado por '+HELENA);
    S.alertas.unshift({id:'v'+Date.now(),nivel:'info',pac:p.id,estag:p.estag,titulo:c?'Comentário da supervisora':'Registro validado',texto:`${HELENA} validou a ${rotulo(r).toLowerCase()} de ${p.nome}.`,quando:'Agora',para:['estagiaria'],st:'aberto'});
    toast(`${rotulo(r)} validada. ${p.estag} foi avisado.`);render()});
  on('#v-devolver',()=>{const p=pacPor(S.pac),r=p.reg[S.sel],c=$('#v-coment').value.trim(); if(!c){toast('Escreva o comentário para devolver o registro.','agir','alerta');$('#v-coment').focus();return}
    r.st='devolvido';r.coment=c; S.alertas.unshift({id:'d'+Date.now(),nivel:'info',pac:p.id,estag:p.estag,titulo:'Registro devolvido para ajuste',texto:`${HELENA} comentou a ${rotulo(r).toLowerCase()} de ${p.nome}.`,quando:'Agora',para:['estagiaria'],st:'aberto'});
    toast(`Registro devolvido a ${p.estag}.`,'agir','devolver');render()});
  on('#pl-salvar',()=>toast('Plano terapêutico salvo.'));
  on('#pl-reavaliar',()=>{resolverAlerta('a6','Reavaliação registrada');toast('Reavaliação do plano registrada.');render()});
  $$('[data-corrigir]').forEach(b=>b.onclick=()=>{const p=pacPor(S.pac);p.reg[+b.dataset.corrigir].st='concluida';p.reg[+b.dataset.corrigir].dem='Aplicado e corrigido.';if(p.id==='ap')resolverAlerta('a5','Correção registrada');toast('Correção registrada.');render()});
  on('#anexo-add',()=>toast('Protótipo: o envio de arquivos não está disponível.','info','info'));
  $$('[data-saida]').forEach(b=>b.onclick=()=>{const p=pacPor(S.pac);S.saida[p.id]={...(S.saida[p.id]||{para:'rafael'}),tipo:b.dataset.saida,st:null};render()});
  on('#saida-pedir',()=>{const p=pacPor(S.pac),s=S.saida[p.id]||{tipo:'transf'}; S.saida[p.id]={tipo:s.tipo,para:$('#s-para')?.value||s.para||'rafael',motivo:$('#s-mot').value,st:'pedida'};toast(s.tipo==='encerrar'?'Encerramento pedido à supervisão.':'Transferência pedida à supervisão.','info','assinar');render()});
  on('#saida-liberar',()=>{const p=pacPor(S.pac);S.saida[p.id].st='liberada';toast(S.saida[p.id].tipo==='transf'?'Histórico liberado ao novo estagiário.':'Caso encerrado.');render()});
  // alertas
  $$('[data-crit-todos]').forEach(b=>b.onclick=()=>{S.alertaNivel='critico';S.alertaPac='todos';go('alertas')});
  $$('[data-anivel]').forEach(b=>b.onclick=()=>{S.alertaNivel=b.dataset.anivel;render()});
  const fp=$('#f-apac'); if(fp) fp.onchange=()=>{S.alertaPac=fp.value;render()};
  $$('[data-lido]').forEach(b=>b.onclick=()=>{S.alertas.find(a=>a.id===b.dataset.lido).st='lido';render()});
  $$('[data-tratar]').forEach(b=>b.onclick=()=>{S.modalAlerta=b.dataset.tratar;render()});
  const d=$('#dlg-alerta');
  if(d){
    if(!d.open) d.showModal();
    const ck=$('#ck-leitura'), ac=$('#alerta-acao');
    ck.onchange=()=>{ac.disabled=!ck.checked; const a=S.alertas.find(x=>x.id===S.modalAlerta); if(ck.checked&&a.st==='aberto') a.st='lido'; const dc=$('#alerta-dica'); if(dc) dc.hidden=ck.checked};
    on('#alerta-depois',()=>d.close());
    d.addEventListener('close',()=>{if(S.modalAlerta){S.modalAlerta=null;render()}});
    ac.onclick=()=>{const a=S.alertas.find(x=>x.id===S.modalAlerta); resolverAlerta(a.id,`${acaoCritica(a)} · ${PERFIS[S.role].nome}`);
      toast(S.role==='estagiaria'?'Supervisão extra pedida. O alerta saiu do topo.':`${a.estag} foi contatado. O alerta saiu do topo.`);S.modalAlerta=null;d.close();render()};
  }
}
function alertaAoEntrar(){const c=criticosAbertos().find(a=>a.st==='aberto'); S.modalAlerta=c?c.id:null}
