/* ============ Telas ============ */
const V={};

V['hoje']=()=>{
  const r=S.role;
  let tiles='',lateral='';
  if(r==='preceptora'){
    tiles=`
     <div class="tile alerta"><div class="t cor-agir">${ic('assinar')}Laudos para revisar</div><div class="n">2</div><div class="d">1 com prazo em 5 dias</div></div>
     <div class="tile"><div class="t cor-lembrete">${ic('prontuario')}Registros para validar</div><div class="n">${aguardandoValidacao().length}</div><div class="d">sessões enviadas pelos estagiários</div></div>
     <div class="tile"><div class="t cor-agir">${ic('encaminhar')}Encaminhamentos para validar</div><div class="n">1</div><div class="d">Criado hoje por Júlia Moraes</div></div>
     <div class="tile"><div class="t cor-lembrete">${ic('fila')}Casos sem estagiário</div><div class="n">2</div><div class="d">Mais antigo há 9 dias</div></div>`;
    lateral=`<div class="card"><div class="card-h"><div class="ic">${ic('alerta')}</div><div><h2>Pedem sua decisão</h2><p>Ordenado por prazo.</p></div></div>
      <div class="stack">
      ${aguardandoValidacao().map(({p,r})=>`<div class="nota" style="border-color:var(--st-lembrete)"><b>Registro para validar · ${p.nome}</b><div class="q">${r.t==='acolhimento'?'Acolhimento':'Sessão '+r.n} de ${r.data} · ${p.estag}${r.risco?' · risco sinalizado':''}</div><div class="row" style="margin-top:8px"><button class="btn sec" data-abrir-pac="${p.id}">Abrir prontuário</button></div></div>`).join('')}
      <div class="nota"><b>Laudo AV-2026-029 · Fernanda T. Alves</b><div class="q">Entrega em 5 dias · Beatriz Kunz</div><div class="row" style="margin-top:8px"><button class="btn sec" data-go="laudos">Ver laudos</button></div></div>
      <div class="nota"><b>Encaminhamento sem retorno há 34 dias</b><div class="q">Marcos A. Pereira · Psiquiatria (ambulatório)</div><div class="row" style="margin-top:8px"><button class="btn sec" data-go="enc">Ver encaminhamentos</button></div></div>
      <div class="nota" style="border-color:var(--linha-forte)"><b>Camila R. Duarte aguarda estagiário</b><div class="q">Consulta familiar · triagem em 26/09</div><div class="row" style="margin-top:8px"><button class="btn sec" data-flowstep="est:1">Alocar caso</button></div></div>
      </div></div>`;
  } else if(r==='recepcao'){
    tiles=`
     <div class="tile"><div class="t cor-ok">${ic('confirmada')}Confirmadas</div><div class="n">18</div><div class="d">de 26 consultas de Psicologia hoje</div></div>
     <div class="tile"><div class="t cor-lembrete">${ic('lembrete')}Sem resposta</div><div class="n">5</div><div class="d">lembrete entregue ontem</div></div>
     <div class="tile alerta"><div class="t cor-agir">${ic('remarcar')}Remarcação pedida</div><div class="n">2</div><div class="d">a recepção precisa agir</div></div>
     <div class="tile"><div class="t cor-psi">${ic('laudo')}Devolutivas para agendar</div><div class="n">1</div><div class="d">laudo aprovado pela preceptora</div></div>`;
    lateral=`<div class="card"><div class="card-h"><div class="ic">${ic('encaminhar')}</div><div><h2>Encaminhamentos para enviar</h2><p>Registrar protocolo da regulação.</p></div></div>
      <div class="lista"><div class="li" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="nome">Pedro H. Nunes</div><div class="meta">Neuropediatria · validado hoje</div></div><div class="fim">${pill('enviar')}</div></div>
      <div class="li" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="nome">Marcos A. Pereira</div><div class="meta">Psiquiatria · 34 dias</div></div><div class="fim">${pill('semretorno')}</div></div></div>
      <button class="btn sec full" style="margin-top:12px" data-go="enc">Abrir encaminhamentos</button></div>`;
  } else {
    const e=ESTAG[0];
    lateral=`<div class="card"><div class="card-h"><div class="ic">${ic('supervisao')}</div><div><h2>Próxima supervisão</h2><p>Grupo infantil · Dra. Helena Prates</p></div></div>
      <div class="hora" style="font-family:var(--f-display);font-weight:800;font-size:2.4rem;line-height:1">10:00</div><p class="muted">Hoje · Sala de reuniões 2</p>
      <hr class="sep"><div class="small" style="font-weight:700;display:flex;justify-content:space-between">Horas de prática<span class="tab">${e.horas}/${META}</span></div><div class="prog" style="margin:6px 0 14px"><span style="width:${e.horas/META*100}%"></span></div>
      <button class="btn sec full" data-go="est-semana">Ver minha semana</button></div>`;
  }
  const ag=[
   ['08:00','Ana B. Costa','Consulta adulta','Beatriz Kunz','Sala 1','confirmada'],
   ['09:00','Lucas M. Rocha','Testagem · WISC-IV','Júlia Moraes','Sala 3','confirmada'],
   ['10:30','Família Duarte Silva','Familiar/coletiva','Rafael Teixeira','Sala 4','lembrete'],
   ['13:30','Henrique S. Prado','Consulta infantil','Tomás Ferreira','Sala 3','remarcacao'],
   ['14:00','Marcos A. Pereira','Consulta adulta','Beatriz Kunz','Sala 1','agendada'],
   ['15:00','Joana L. Vieira','Consulta adulta','Júlia Moraes','Sala 2','cancelada']
  ];
  const confirmadas=18,lemb=5,rem=2,canc=1;
  return cab('Segunda, 5 de outubro de 2026',r==='estagiaria'?'Meu painel':'Psicologia hoje',
     r==='preceptora'?'O que pede sua decisão e como está a agenda do serviço.':r==='recepcao'?'Confirmações da agenda de Psicologia e o que a recepção precisa fazer.':'Seus pacientes, o que pede atenção e a agenda de hoje.')+
   (r==='recepcao'?'':faixaAtencao())+(r==='estagiaria'?painelPacientes():`<div class="tiles">${tiles}</div>`)+
   `<div class="grid">
    <section class="card c8"><div class="titulo-placa">Agenda de hoje<div class="acoes"><button class="ibtn" aria-label="Buscar">${ic('buscar')}</button><button class="ibtn" aria-label="Filtrar">${ic('filtrar')}</button></div></div>
     <div class="barra-dia" aria-hidden="true"><span style="flex:${confirmadas};background:var(--st-ok)"></span><span style="flex:${lemb};background:var(--st-lembrete)"></span><span style="flex:${rem};background:var(--st-agir)"></span><span style="flex:${canc};background:var(--st-cancel)"></span></div>
     <div class="row small" style="margin-bottom:6px">${pill('confirmada')}<span class="tab">18</span> ${pill('lembrete')}<span class="tab">5</span> ${pill('remarcacao')}<span class="tab">2</span> ${pill('cancelada')}<span class="tab">1</span></div>
     <div class="lista">${ag.map(a=>`<div class="li"><time class="hora">${a[0]}</time><div><div class="nome">${a[1]}</div><div class="meta">${tag(a[2])}<span>${ic('paciente')} ${a[3]}</span><span>${ic('local')} ${a[4]}</span></div></div><div class="fim">${pill(a[5])}</div></div>`).join('')}</div>
    </section>
    <aside class="c4 stack">${lateral}</aside>
   </div>`;
};

/* ----- Fluxo 1 · Laudos ----- */
const ETAPAS=['solicitada','testagem','redacao','revisao','entregue'];
const ETAPA_NOME={solicitada:'Solicitada',testagem:'Testagem',redacao:'Redação',revisao:'Revisão',aprovado:'Devolutiva',entregue:'Entregue',ajustes:'Ajustes'};
function etapas(k){
  const ordem={solicitada:0,testagem:1,redacao:2,revisao:3,ajustes:3,aprovado:4,entregue:5}[k];
  if(k==='entregue') return `<div class="etapas ok" aria-hidden="true">${'<i></i>'.repeat(5)}</div>`;
  return `<div class="etapas" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i<ordem?'f':''} ${i===ordem?'at':''}"></i>`).join('')}</div>`;
}
function laudosData(){
  return [
   {id:'AV-2026-031',nome:'Lucas M. Rocha',idade:'9 anos',fin:'Laudo para a escola',resp:'Júlia Moraes',st:S.lucas,prazo:S.lucas==='entregue'?'Entregue 15/10':'Entrega até 04/11',lucas:true},
   {id:'AV-2026-029',nome:'Fernanda T. Alves',idade:'41 anos',fin:'Laudo para cirurgia bariátrica',resp:'Beatriz Kunz',st:'revisao',prazo:'Entrega até 10/10',urg:true},
   {id:'AV-2026-034',nome:'Pedro H. Nunes',idade:'8 anos',fin:'Relatório para a escola',resp:'Tomás Ferreira',st:'testagem',prazo:'Entrega até 12/11'},
   {id:'AV-2026-036',nome:'Rosa M. Lima',idade:'68 anos',fin:'Relatório para médico de família',resp:'Beatriz Kunz',st:'ajustes',prazo:'Entrega até 20/10'},
   {id:'AV-2026-022',nome:'Caio B. Freitas',idade:'27 anos',fin:'Laudo para concurso',resp:'Júlia Moraes',st:'entregue',prazo:'Entregue 28/09'}
  ];
}
V['laudos']=()=>{
  let d=laudosData();
  if(S.filtroLaudos==='minhas') d=d.filter(x=>x.resp==='Júlia Moraes');
  if(S.filtroLaudos==='revisao') d=d.filter(x=>x.st==='revisao'||x.st==='ajustes');
  const cont=k=>laudosData().filter(x=>x.st===k||(k==='revisao'&&x.st==='ajustes')).length;
  const acao=x=>{
    if(x.lucas){
      const m={solicitada:['Planejar avaliação','laudos:1'],testagem:['Registrar sessões','laudos:2'],redacao:['Continuar laudo','laudos:3'],revisao:['Revisar laudo','laudos:4'],aprovado:['Agendar devolutiva','laudos:5'],entregue:['Ver registro','laudos:6']}[x.st];
      const vw=FLOWS.laudos.steps[+m[1].split(':')[1]][0];
      if(!VIEWS[vw].roles.includes(S.role)) return `<span class="small muted">Com ${PERFIS[VIEWS[vw].roles[0]].papel.split(' ·')[0].toLowerCase()}</span>`;
      return `<button class="btn ${x.st==='entregue'?'neutro':''}" data-flowstep="${m[1]}">${m[0]} ${ic('seguir')}</button>`;
    }
    return `<button class="btn neutro">Ver avaliação</button>`;
  };
  return cab('Fluxo 1 · Laudos e testagens','Avaliações e laudos','Cada avaliação segue as etapas da Resolução CFP nº 06/2019: planejar, testar, redigir, revisar e entregar na devolutiva.',
    S.role==='estagiaria'?`<button class="btn" data-flowstep="laudos:1">${ic('mais')}Nova avaliação</button>`:'')+
  `<div class="tiles">
    <div class="tile"><div class="t">${ic('agendada')}Solicitadas</div><div class="n">${cont('solicitada')}</div><div class="d">aguardam plano</div></div>
    <div class="tile"><div class="t cor-lembrete">${ic('teste')}Em testagem</div><div class="n">${cont('testagem')}</div><div class="d">sessões em andamento</div></div>
    <div class="tile"><div class="t cor-lembrete">${ic('laudo')}Em redação</div><div class="n">${cont('redacao')}</div><div class="d">com o estagiário</div></div>
    <div class="tile ${cont('revisao')?'alerta':''}"><div class="t cor-agir">${ic('assinar')}Revisão ou ajustes</div><div class="n">${cont('revisao')}</div><div class="d">com a preceptora</div></div>
  </div>
  <section class="card">
   <div class="row" style="justify-content:space-between;margin-bottom:12px">
    <div class="seg" role="group" aria-label="Filtro">${[['todas','Todas'],['minhas','Minhas'],['revisao','Revisão e ajustes']].map(f=>`<button data-fl="${f[0]}" aria-pressed="${S.filtroLaudos===f[0]}">${f[1]}</button>`).join('')}</div>
    <span class="muted small">${d.length} avaliações · ordenadas por prazo</span>
   </div>
   <table class="tabela"><thead><tr><th>Paciente</th><th>Documento</th><th>Responsável</th><th style="width:200px">Etapa</th><th>Prazo</th><th></th></tr></thead><tbody>
   ${d.map(x=>`<tr class="${x.urg?'dest':''} ${x.lucas&&S.flow==='laudos'?'novo':''}">
     <td data-l="Paciente"><div><div class="nome">${x.nome}</div><div class="muted mono">${x.id} · ${x.idade}</div></div></td>
     <td data-l="Documento">${x.fin}</td>
     <td data-l="Responsável">${x.resp}</td>
     <td data-l="Etapa"><div style="min-width:150px">${etapas(x.st)}${pill(x.st)}</div></td>
     <td data-l="Prazo" style="white-space:nowrap" class="tab ${x.urg?'cor-agir':''}" style="${x.urg?'font-weight:700':''}">${x.prazo}</td>
     <td class="acao" style="text-align:right">${acao(x)}</td></tr>`).join('')}
   </tbody></table>
  </section>`;
};

function pacienteLucas(extra=''){
  return `<div class="card" style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-bottom:16px">
    <div class="av">LR</div>
    <div style="flex:1 1 220px;min-width:0"><div style="font-weight:700;font-size:1.06rem">Lucas M. Rocha · 9 anos</div><div class="muted small mono">AV-2026-031 · responsável Carla M. Rocha · (51) *****-4410</div></div>
    <div class="row">${tag('Avaliação infantil')}${pill(S.lucas)}${extra}</div></div>`;
}

V['laudo-plano']=()=>{
  const inst=[
   ['WISC-IV','Escala Wechsler de Inteligência para Crianças','6 a 16 anos',true],
   ['Figuras Complexas de Rey','Memória e percepção visual','5 a 88 anos',true],
   ['BPA-2','Bateria Psicológica para Avaliação da Atenção','6 a 94 anos',false],
   ['HTP','Casa-Árvore-Pessoa','a partir de 8 anos',false],
   ['WASI','Escala Wechsler Abreviada de Inteligência','6 a 89 anos',false]
  ];
  return voltar('laudos','Voltar para avaliações')+cab('Fluxo 1 · Etapa 1 de 5','Planejar avaliação','Defina o documento que será entregue, os instrumentos e as sessões. O plano fica visível para a preceptora.')+
  pacienteLucas()+
  `<div class="grid"><div class="c8 stack">
   <section class="card"><div class="card-h"><div class="ic">${ic('laudo')}</div><div><h2>Demanda e documento</h2><p>Quem pediu, para quê e o que será entregue.</p></div></div>
    <div class="campos">
     <div class="campo"><label for="f-orig">Quem solicitou *</label><select id="f-orig" class="inp"><option>Escola · E.M.E.F. Porto Novo</option><option>Médico de família</option><option>Demanda espontânea</option></select></div>
     <div class="campo"><label for="f-doc">Documento a entregar *</label><select id="f-doc" class="inp"><option>Laudo psicológico</option><option>Relatório psicológico</option><option>Declaração</option><option>Atestado psicológico</option><option>Parecer psicológico</option></select><span class="aj">Tipos previstos na Resolução CFP nº 06/2019.</span></div>
     <div class="campo full"><label for="f-dem">Pergunta da avaliação *</label><textarea id="f-dem" class="inp">A escola relata dificuldade para acompanhar leitura e cálculo no 4º ano. Avaliar funcionamento cognitivo e indicar apoios pedagógicos.</textarea><span class="aj">Escreva a pergunta que o documento vai responder. Detalhes clínicos ficam no prontuário.</span></div>
    </div></section>
   <section class="card"><div class="card-h"><div class="ic">${ic('teste')}</div><div><h2>Instrumentos</h2><p>Lista do serviço filtrada pela idade do paciente.</p></div></div>
    <div class="aviso" style="margin-bottom:12px">${ic('info')}<span>Confira a situação de cada teste no <b>SATEPSI</b> antes de aplicar. Só testes com parecer favorável podem embasar o laudo.</span></div>
    <div class="opcs">${inst.map((t,i)=>`<label class="opc"><input type="checkbox" id="inst-${i}" ${t[3]?'checked':''}><div><b>${t[0]}</b><span class="muted">${t[1]} · ${t[2]}</span></div></label>`).join('')}</div>
   </section>
   <section class="card"><div class="card-h"><div class="ic">${ic('calendario')}</div><div><h2>Sessões</h2><p>As datas entram na agenda e geram lembrete para o responsável.</p></div></div>
    <div class="campos">
     <div class="campo"><label for="s1">Sessão 1 · Entrevista com responsável</label><input id="s1" class="inp tab" value="07/10/2026 · 14:00"></div>
     <div class="campo"><label for="s2">Sessão 2 · WISC-IV (parte 1)</label><input id="s2" class="inp tab" value="09/10/2026 · 14:00"></div>
     <div class="campo"><label for="s3">Sessão 3 · WISC-IV (parte 2) e Rey</label><input id="s3" class="inp tab" value="14/10/2026 · 14:00"></div>
     <div class="campo"><label for="s4">Prazo de entrega *</label><input id="s4" class="inp tab" value="04/11/2026"><span class="aj">30 dias após a solicitação, regra do serviço.</span></div>
    </div></section>
  </div>
  <aside class="c4 stack"><section class="card" style="position:sticky;top:16px"><div class="card-h"><div class="ic">${ic('confirmada')}</div><div><h2>Conferência</h2><p>Antes de salvar.</p></div></div>
   <dl class="kv"><dt>Documento</dt><dd>Laudo psicológico para a escola</dd><dt>Testes</dt><dd>WISC-IV, Figuras de Rey</dd><dt>Sessões</dt><dd>3, de 07/10 a 14/10</dd><dt>Responsável</dt><dd>Júlia Moraes · Estagiária</dd><dt>Supervisão</dt><dd>Dra. Helena Prates</dd></dl>
   <hr class="sep"><button class="btn full" id="salvar-plano">${ic('confirmar')}Salvar plano e agendar</button>
  </section></aside></div>`;
};

V['laudo-sessoes']=()=>{
  const ses=[['Entrevista com responsável','07/10 · 14:00','Anamnese'],['WISC-IV (parte 1)','09/10 · 14:00','WISC-IV · subtestes 1 a 8'],['WISC-IV (parte 2) e Rey','14/10 · 14:00','WISC-IV · subtestes 9 a 15 · Figuras de Rey']];
  const stConsulta=['confirmada','confirmada','lembrete'];
  const feitas=S.sessoes.filter(s=>s.reg).length;
  return voltar('laudos','Voltar para avaliações')+cab('Fluxo 1 · Etapa 2 de 5','Sessões de testagem','Registre a presença e o que foi aplicado em cada sessão. Respostas e protocolos ficam no arquivo físico do serviço.')+
  pacienteLucas()+
  `<div class="grid"><section class="card c8"><div class="titulo-placa">Sessões do plano <span class="muted small" style="font-family:var(--f-texto);text-transform:none;font-weight:400;margin-left:auto">${feitas} de 3 registradas</span></div>
   <div class="lista">${ses.map((s,i)=>{const R=S.sessoes[i];return `<div class="li" style="grid-template-columns:96px minmax(0,1fr) auto">
     <time class="hora" style="font-size:1.1rem">${s[1]}</time>
     <div><div class="nome">Sessão ${i+1} · ${s[0]}</div><div class="meta">${tag(s[2])}<span>${ic('local')} Sala 3</span></div>
      ${R.reg?`<div class="small" style="margin-top:6px;color:var(--st-ok);font-weight:700">${ic('confirmada')} Aplicação registrada por Júlia Moraes</div>`:
       `<div class="row" style="margin-top:10px"><span class="small muted">Presença:</span><div class="seg" role="group" aria-label="Presença na sessão ${i+1}"><button data-pres="${i}:sim" aria-pressed="${R.pres==='sim'}">Compareceu</button><button data-pres="${i}:nao" aria-pressed="${R.pres==='nao'}">Não compareceu</button></div></div>`}
     </div>
     <div class="fim">${R.reg?pill(R.pres==='nao'?'naoveio':'confirmada'):pill(stConsulta[i])}${!R.reg?`<button class="btn sec" data-reg="${i}" ${R.pres?'':'disabled'}>Registrar</button>`:''}</div></div>`}).join('')}</div>
  </section>
  <aside class="c4 stack">
   <section class="card"><div class="card-h"><div class="ic">${ic('teste')}</div><div><h2>Progresso</h2><p>Instrumentos do plano</p></div></div>
    <div class="prog ${feitas===3?'ok':''}"><span style="width:${feitas/3*100}%"></span></div>
    <ul class="small" style="padding-left:18px;margin:12px 0 0;color:var(--tinta-2)"><li>Anamnese ${S.sessoes[0].reg?'· feita':''}</li><li>WISC-IV ${S.sessoes[2].reg?'· completo':S.sessoes[1].reg?'· parte 1 feita':''}</li><li>Figuras de Rey ${S.sessoes[2].reg?'· feita':''}</li></ul>
    <hr class="sep">
    <button class="btn full" id="ir-redacao" ${feitas<3?'disabled':''}>${ic('laudo')}Iniciar redação do laudo</button>
    ${feitas<3?`<p class="small muted" style="margin-top:8px">Libera quando as 3 sessões estiverem registradas.</p>`:''}
   </section>
   <div class="aviso">${ic('cadeado')}<span>Os escores e as anotações das sessões ficam na tela de redação do laudo, visíveis só para quem atende o paciente.</span></div>
  </aside></div>`;
};

const SECOES=[
 ['Identificação','Lucas M. Rocha, 9 anos. Solicitante: E.M.E.F. Porto Novo. Finalidade: orientar apoios pedagógicos. Autora: Júlia Moraes, estagiária, sob supervisão de Dra. Helena Prates (CRP 07/12345).'],
 ['Descrição da demanda','A escola relata dificuldade para acompanhar leitura e cálculo no 4º ano. A responsável confirma a queixa e informa bom convívio com colegas.'],
 ['Procedimento','Três sessões entre 07/10 e 14/10/2026: entrevista com a responsável, Escala Wechsler de Inteligência para Crianças (WISC-IV) e Figuras Complexas de Rey.'],
 ['Análise','Os resultados foram interpretados com base nas normas brasileiras dos instrumentos, integrando entrevista, observação e testes.'],
 ['Conclusão',null],
 ['Referências','Conselho Federal de Psicologia. Resolução CFP nº 06/2019. Manuais técnicos do WISC-IV e das Figuras Complexas de Rey.']
];

const RESP_LUCAS='Júlia Moraes';
function podeVerDados(){return PERFIS[S.role].nome===RESP_LUCAS}
function botaoDados(){
  if(!podeVerDados()) return `<div class="aviso">${ic('cadeado')}<span>Testes e dados do atendimento visíveis só para ${RESP_LUCAS}, responsável pelo atendimento.</span></div>`;
  return `<section class="card restrito"><div class="card-h"><div class="ic">${ic('cadeado')}</div><div><h2>Dados do atendimento</h2><p>Sessões e resultados dos testes. Acesso restrito.</p></div></div>
   <button class="btn sec full" id="abrir-dados" aria-haspopup="dialog">${ic('teste')}Ver testes e dados</button></section>`;
}
function dadosAtendimento(){
  if(!podeVerDados()) return '';
  const ses=[['07/10','Entrevista com responsável','Compareceu','Carla relata dificuldade de leitura desde o 2º ano. Gestação e desenvolvimento sem intercorrências. Bom convívio com colegas.'],
   ['09/10','WISC-IV · subtestes 1 a 8','Compareceu','Colaborativo. Cansaço após 40 min; pausa de 5 min. Hesitou em Dígitos e Sequência de Números e Letras.'],
   ['14/10','WISC-IV · subtestes 9 a 15 · Rey','Compareceu','Atento na cópia da figura. Pediu para repetir instruções em Aritmética.']];
  const wisc=[['Compreensão verbal (ICV)','102','Média',false],['Organização perceptual (IOP)','98','Média',false],['Memória operacional (IMO)','79','Limítrofe',true],['Velocidade de processamento (IVP)','94','Média',false],['QI total (QIT)','93','Média',false]];
  return `<dialog class="modal restrito" id="dlg-dados" aria-labelledby="dlg-dados-t">
   <div class="modal-h"><div class="ic">${ic('cadeado')}</div><div><h2 id="dlg-dados-t">Testes e dados do atendimento</h2><p>Só ${RESP_LUCAS}, que atende Lucas, vê este painel. Não vai para o laudo nem para a escola.</p></div><span class="pill p-lembrete">${ic('cadeado')}Acesso restrito</span><button class="btn neutro fechar" id="fechar-dados" aria-label="Fechar">${ic('cancelar')}</button></div>
   <div class="grid">
    <div class="c7 stack">
     <div><h3>Sessões</h3><table class="tabela"><thead><tr><th>Data</th><th>Procedimento</th><th>Presença</th><th>Anotações</th></tr></thead><tbody>
      ${ses.map(x=>`<tr><td class="tab" style="white-space:nowrap">${x[0]}</td><td><b>${x[1]}</b></td><td>${pill('confirmada')}</td><td class="small">${x[3]}</td></tr>`).join('')}
     </tbody></table></div>
    </div>
    <div class="c5 stack">
     <div><h3>WISC-IV · pontuações compostas</h3><table class="tabela"><thead><tr><th>Índice</th><th style="text-align:right">Escore</th><th>Classificação</th></tr></thead><tbody>
      ${wisc.map(x=>`<tr><td>${x[0]}</td><td class="tab ${x[3]?'baixo':''}" style="text-align:right">${x[1]}</td><td class="${x[3]?'baixo':''}">${x[2]}</td></tr>`).join('')}
     </tbody></table></div>
     <div><h3>Figuras Complexas de Rey</h3><table class="tabela"><tbody>
      <tr><td>Cópia</td><td class="tab" style="text-align:right">percentil 50</td><td>Média</td></tr>
      <tr><td>Reprodução de memória</td><td class="tab" style="text-align:right">percentil 30</td><td>Média inferior</td></tr>
     </tbody></table></div>
     <p class="small muted" style="margin:0">Protocolos de resposta originais ficam no arquivo físico do serviço, sala 2.</p>
    </div>
   </div></dialog>`;
}
V['laudo-redacao']=()=>{
  const i=S.sec, txt=i===4?S.conclusao:SECOES[i][1], prontas=S.secsOk.filter(Boolean).length;
  const dicas=['Quem é avaliado, quem pediu, finalidade e autoria.','O motivo da avaliação, nas palavras de quem pediu.','Instrumentos, número de encontros e pessoas ouvidas.','Interpretação integrada. Só o necessário para responder à demanda.','Responda à pergunta da avaliação e indique encaminhamentos.','Fontes científicas e normas usadas.'];
  return voltar('laudos','Voltar para avaliações')+cab('Fluxo 1 · Etapa 3 de 5','Redigir laudo','Estrutura obrigatória do laudo psicológico. Marque cada seção como pronta para enviar à preceptora.')+
  pacienteLucas()+
  `<div class="grid">
   <nav class="card c3" aria-label="Seções do laudo"><div class="secs">${SECOES.map((s,k)=>`<button data-sec="${k}" aria-current="${k===i}"><span class="n">${k+1}</span><span>${s[0]}</span><span class="st">${S.secsOk[k]?`<span class="cor-ok" aria-label="pronta">${ic('confirmada')}</span>`:`<span class="cor-agir" aria-label="pendente">${ic('relogio')}</span>`}</span></button>`).join('')}</div>
    <hr class="sep"><div class="small muted">${prontas} de 6 seções prontas</div><div class="prog ${prontas===6?'ok':''}" style="margin-top:6px"><span style="width:${prontas/6*100}%"></span></div></nav>
   <section class="card c6"><div class="card-h"><div class="ic">${ic('laudo')}</div><div><h2>${i+1}. ${SECOES[i][0]}</h2><p>${dicas[i]}</p></div></div>
    <div class="campo"><label for="txt-sec" class="lb">Texto da seção</label><textarea id="txt-sec" class="inp" style="min-height:220px">${txt}</textarea><span class="aj">Use linguagem que a escola e a família entendam. Evite termos técnicos sem explicação.</span></div>
    <div class="row" style="margin-top:14px;justify-content:flex-end">${S.secsOk[i]?`<span class="pill p-ok">${ic('confirmada')}Seção pronta</span><button class="btn neutro" data-desmarcar="${i}">Reabrir</button>`:`<button class="btn sec" data-pronta="${i}">${ic('confirmar')}Marcar seção como pronta</button>`}</div>
   </section>
   <aside class="c3 stack">${botaoDados()}<section class="card"><div class="card-h"><div><h2>Antes de enviar</h2></div></div>
    <div class="opcs small">
     <label class="opc"><input type="checkbox" id="ck1" checked><span>Responde à pergunta da avaliação</span></label>
     <label class="opc"><input type="checkbox" id="ck2" checked><span>Sem informação além da finalidade</span></label>
     <label class="opc"><input type="checkbox" id="ck3" checked><span>Linguagem acessível ao destinatário</span></label>
    </div><hr class="sep">
    <button class="btn full" id="enviar-revisao" ${prontas<6?'disabled':''}>${ic('assinar')}Enviar para revisão</button>
    ${prontas<6?`<p class="small muted" style="margin-top:8px">Falta: ${SECOES.filter((s,k)=>!S.secsOk[k]).map(s=>s[0]).join(', ')}.</p>`:''}
   </section></aside></div>`+dadosAtendimento();
};

V['laudo-revisao']=()=>{
  const m=S.revisaoModo;
  return voltar('laudos','Voltar para avaliações')+cab('Fluxo 1 · Etapa 4 de 5','Revisar laudo','Leia, comente e decida. Só a preceptora assina; a estagiária vê os comentários na hora.')+
  pacienteLucas(`<span class="chip">${ic('relogio')} enviado hoje 11:42 por Júlia Moraes</span>`)+
  `<div class="grid"><div class="c8"><article class="folha" aria-label="Prévia do laudo">
    <div class="cab-doc"><div><div class="eyebrow" style="color:var(--tinta-3)">Laudo psicológico</div><div style="font-family:var(--f-display);font-weight:800;font-size:1.6rem;text-transform:uppercase;line-height:1">Lucas M. Rocha</div></div><div class="mono small muted" style="text-align:right">AV-2026-031<br>Serviço-escola de Psicologia · CSCF</div></div>
    ${SECOES.map((s,k)=>`<h3>${k+1}. ${s[0]}</h3><p>${k===4?`<span class="coment">${S.conclusao.split('. ')[0]}.</span> ${S.conclusao.split('. ').slice(1).join('. ')}`:s[1]}</p>`).join('')}
  </article></div>
  <aside class="c4 stack">
   <div class="nota"><div class="row" style="justify-content:space-between"><b>Comentário · Conclusão</b><span class="q">hoje 12:05</span></div><p style="margin-top:6px">Troque “na média” por “dentro do esperado para a idade”. A escola lê o laudo e “média” confunde com nota.</p><div class="q" style="margin-top:6px">Dra. Helena Prates</div></div>
   ${m==='devolver'?`<div class="confirma"><h3>Devolver com ajustes?</h3><p class="small muted">A estagiária recebe o laudo de volta com seus comentários. O prazo de entrega não muda.</p>
      <div class="campo" style="margin-top:12px"><label for="obs-dev">Recado para a estagiária</label><textarea id="obs-dev" class="inp" style="min-height:80px">Ajuste a conclusão e me reenvie até quarta.</textarea></div>
      <div class="row" style="margin-top:12px;justify-content:flex-end"><button class="btn neutro" data-rev="">Cancelar</button><button class="btn" id="conf-devolver">${ic('devolver')}Devolver</button></div></div>`:
    m==='assinar'?`<div class="confirma azul"><h3>Aprovar e assinar?</h3><p class="small muted">O laudo fica bloqueado para edição e a recepção é avisada para agendar a devolutiva com a família.</p>
      <dl class="kv" style="margin-top:12px"><dt>Assina</dt><dd>Dra. Helena Prates · CRP 07/12345</dd><dt>Coautora</dt><dd>Júlia Moraes · estagiária</dd></dl>
      <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn neutro" data-rev="">Voltar</button><button class="btn" id="conf-assinar">${ic('assinar')}Sim, assinar</button></div></div>`:
    `<section class="card"><div class="card-h"><div class="ic">${ic('assinar')}</div><div><h2>Sua decisão</h2><p>1 comentário aberto</p></div></div>
      <div class="stack"><button class="btn full" data-rev="assinar">${ic('assinar')}Aprovar e assinar</button><button class="btn sec full" data-rev="devolver">${ic('devolver')}Devolver com ajustes</button></div></section>`}
   <div class="aviso">${ic('cadeado')}<span>O laudo não sai do sistema por e-mail. É entregue impresso na entrevista devolutiva.</span></div>
  </aside></div>`;
};

V['laudo-entrega']=()=>{
  const slots=['Qua 14/10 · 10:00','Qui 15/10 · 14:30','Sex 16/10 · 09:00'];
  return voltar('laudos','Voltar para avaliações')+cab('Fluxo 1 · Etapa 5 de 5','Agendar devolutiva','O laudo foi aprovado. Marque a entrevista devolutiva com a família, a estagiária e a preceptora.')+
  pacienteLucas()+
  `<div class="aviso ok" style="margin-bottom:16px">${ic('confirmada')}<span><b>Laudo aprovado e assinado</b> por Dra. Helena Prates hoje às 12:31. Status mudou para “Aprovado · agendar devolutiva”.</span></div>
  <div class="grid"><div class="c7 stack">
   <section class="card"><div class="card-h"><div class="ic">${ic('calendario')}</div><div><h2>Horário</h2><p>Horários em que Júlia, a preceptora e a Sala 4 estão livres.</p></div></div>
    <div class="seg" role="group" aria-label="Horários disponíveis">${slots.map((s,i)=>`<button data-slot="${i}" aria-pressed="${S.slot===i}" class="tab">${s}</button>`).join('')}</div>
    <div class="campos" style="margin-top:16px">
     <div class="campo"><label for="d-local">Local</label><select id="d-local" class="inp"><option>Clínica da Família · Sala 4</option><option>Clínica da Família · Sala 3</option></select></div>
     <div class="campo"><label for="d-dur">Duração</label><select id="d-dur" class="inp"><option>50 minutos</option><option>80 minutos</option></select></div>
     <div class="campo full"><span class="lb">Participantes</span><div class="row">${['Carla M. Rocha · responsável','Júlia Moraes · estagiária','Dra. Helena Prates · preceptora'].map(p=>`<span class="chip">${ic('paciente')}${p}</span>`).join('')}</div></div>
    </div></section>
  </div>
  <aside class="c5 stack"><section class="card"><div class="card-h"><div class="ic">${ic('lembrete')}</div><div><h2>Lembrete para a família</h2><p>Enviado pela Central de Lembretes</p></div></div>
    <div style="background:var(--superficie-2);border-radius:10px;padding:14px;font-size:.92rem;line-height:1.6">Olá, Carla. A devolutiva da avaliação de Lucas está marcada para <b>${slots[S.slot].replace(' · ',', às ')}</b>, na Clínica da Família · Sala 4. Nela você recebe o laudo impresso. Confirme pelo link: <span class="mono" style="color:var(--primario)">cscf.ufcspa.edu.br/c/A031</span></div>
    <p class="small muted" style="margin-top:8px">Para (51) *****-4410 · número mascarado</p>
    <hr class="sep"><button class="btn full" id="enviar-devolutiva">${ic('lembrete')}Agendar e enviar lembrete</button>
  </section></aside></div>`;
};

V['paciente']=()=>{
  const a=S.pacienteAcao;
  const stp=a==='confirmada'?'confirmada':a==='remarcacao'?'remarcacao':a==='cancelada'?'cancelada':'lembrete';
  return cab('Visão do paciente · link do lembrete','Tela da família','O que a família vê ao abrir o link do lembrete, no celular ou no computador. Uma consulta e três escolhas, em letra de 18 px e botões de 52 px.')+
  `<div class="paciente-wrap"><div class="cel" role="region" aria-label="Página da consulta">
    <div class="senha" style="margin-bottom:18px"><div class="a">A031<small>SENHA</small></div><div class="b"><b>Devolutiva</b>Serviço-escola de Psicologia</div></div>
    <div class="row" style="justify-content:space-between"><span class="eb">Paciente</span>${pill(stp)}</div>
    <div class="data">Quinta, 15 de outubro</div>
    <div class="hr tab">14:30</div>
    <div style="margin-top:10px">${tag('Psicologia · devolutiva')}</div>
    <div class="linha">${ic('local')}<span>Clínica da Família · Sala 4</span></div>
    <div class="linha">${ic('paciente')}<span>Avaliação de Lucas, com Júlia Moraes e Dra. Helena Prates</span></div>
    <div class="linha">${ic('info')}<span>Você recebe o laudo nesta consulta. Traga um documento com foto.</span></div>
    ${a?`<div class="aviso ${a==='confirmada'?'ok':a==='remarcacao'?'agir':''}" style="margin-top:20px;font-size:1rem">${ic(a==='confirmada'?'confirmada':a==='remarcacao'?'remarcar':'cancelar')}<span>${a==='confirmada'?'Presença confirmada. Até quinta, às 14h30.':a==='remarcacao'?'Pedido de remarcação enviado à recepção. Vamos ligar para você.':'Consulta cancelada. Para marcar de novo, fale com a recepção.'}</span></div>
      <button class="btn link" style="margin-top:12px;min-height:44px" id="p-desfazer">Voltar para as opções</button>`:
    S.pacienteConfirma?`<div class="confirma" style="margin-top:20px"><h3>Cancelar esta consulta?</h3><p style="font-size:1rem">A vaga será liberada para outra pessoa. Para marcar de novo, fale com a recepção.</p><div class="btns"><button class="btn neutro g" id="p-manter">Manter consulta</button><button class="btn perigo g" id="p-cancelar-sim">Sim, cancelar</button></div></div>`:
    `<div class="btns"><button class="btn g" data-pac="confirmada">${ic('confirmar')}Confirmar presença</button><button class="btn sec g" data-pac="remarcacao">${ic('remarcar')}Preciso remarcar</button><button class="btn link g" style="color:var(--st-cancel)" id="p-cancelar">Cancelar consulta</button></div>`}
   </div>
   <div class="stack" style="min-width:0">
    <section class="card"><div class="card-h"><div class="ic">${ic('sincronizar')}</div><div><h2>O que a recepção vê</h2><p>A resposta muda a agenda na hora.</p></div></div>
     <div class="lista"><div class="li"><time class="hora">14:30</time><div><div class="nome">Lucas M. Rocha</div><div class="meta">${tag('Devolutiva')}<span>${ic('local')} Sala 4</span></div></div><div class="fim">${pill(stp)}</div></div></div>
    </section>
    <div class="aviso">${ic('cadeado')}<span><b>Acesso da família.</b> Entra com login ou pelo link do lembrete. O link abre só esta consulta, expira depois do horário e não mostra dados de outras pessoas.</span></div>
   </div></div>`;
};

