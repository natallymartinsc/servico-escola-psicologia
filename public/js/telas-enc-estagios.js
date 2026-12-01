/* ----- Fluxo 2 · Encaminhamentos ----- */
function encData(){
  return [
   {nome:'Marcos A. Pereira',id:'EN-2026-112',tipo:'esp',dest:'Psiquiatria · ambulatório',via:'GERCON',por:'Beatriz Kunz',st:'semretorno',dias:'34 dias',urg:true},
   {nome:'Pedro H. Nunes',id:'EN-2026-131',tipo:'esp',dest:'Neuropediatria',via:'GERCON',por:'Tomás Ferreira',st:S.pedro,dias:'hoje',pedro:true},
   {nome:'Lucas M. Rocha',id:'EN-2026-118',tipo:'exa',dest:'Audiometria',via:'Médico de família',por:'Júlia Moraes',st:'retorno',dias:'21 dias'},
   {nome:'Rosa M. Lima',id:'EN-2026-109',tipo:'esp',dest:'Neurologia',via:'GERCON',por:'Beatriz Kunz',st:'agendadoDest',dias:'Consulta 20/10'},
   {nome:'Ana B. Costa',id:'EN-2026-124',tipo:'exa',dest:'Exames de sangue (TSH)',via:'Médico de família',por:'Beatriz Kunz',st:'regulacao',dias:'12 dias'}
  ];
}
const tipoTag=t=>t==='exa'?tag('Exame complementar','med','MED'):tag('Especialidade','psi','ESP');
V['enc']=()=>{
  let d=encData();
  if(S.filtroEnc==='validar') d=d.filter(x=>['validar','rascunho'].includes(x.st));
  if(S.filtroEnc==='retorno') d=d.filter(x=>['regulacao','semretorno','agendadoDest'].includes(x.st));
  const acao=x=>{
    if(x.pedro){const m={rascunho:['Continuar rascunho','enc:1'],validar:['Validar','enc:2'],enviar:['Registrar envio','enc:3'],regulacao:['Acompanhar','enc:3'],agendadoDest:['Acompanhar','enc:3'],retorno:['Ver','enc:3']}[x.st];const vw=FLOWS.enc.steps[+m[1].split(':')[1]][0];if(!VIEWS[vw].roles.includes(S.role)) return `<span class="small muted">Com ${PERFIS[VIEWS[vw].roles[0]].papel.split(' ·')[0].toLowerCase()}</span>`;return `<button class="btn" data-flowstep="${m[1]}">${m[0]} ${ic('seguir')}</button>`}
    if(x.st==='semretorno') return `<button class="btn sec">${ic('telefone')}Cobrar destino</button>`;
    return `<button class="btn neutro">Ver</button>`;
  };
  return cab('Fluxo 2 · Encaminhamentos','Encaminhamentos','Atendimentos especializados vão pela regulação municipal. Exames complementares são pedidos pelo médico de família da Clínica.',
     S.role==='estagiaria'?`<button class="btn" data-flowstep="enc:1">${ic('mais')}Novo encaminhamento</button>`:'')+
  `<div class="aviso vaga" style="margin-bottom:16px">${ic('alerta')}<span><b>Sem retorno há 34 dias · Marcos A. Pereira</b><br>Psiquiatria pela regulação. Ligue para o paciente e confira o protocolo no GERCON.</span><div class="acoes"><button class="btn link">Depois</button><button class="btn sec">${ic('telefone')}Ligar</button></div></div>
  <section class="card">
   <div class="row" style="justify-content:space-between;margin-bottom:12px">
    <div class="seg" role="group" aria-label="Filtro">${[['todos','Todos'],['validar','Para validar'],['retorno','Aguardando destino']].map(f=>`<button data-fe="${f[0]}" aria-pressed="${S.filtroEnc===f[0]}">${f[1]}</button>`).join('')}</div>
    <span class="muted small">${d.length} encaminhamentos</span></div>
   <table class="tabela"><thead><tr><th>Paciente</th><th>Tipo</th><th>Destino</th><th>Por</th><th>Status</th><th>Tempo</th><th></th></tr></thead><tbody>
   ${d.map(x=>`<tr class="${x.urg?'dest':''} ${x.pedro&&S.flow==='enc'?'novo':''}"><td data-l="Paciente"><div><div class="nome">${x.nome}</div><div class="muted mono">${x.id}</div></div></td>
     <td data-l="Tipo">${tipoTag(x.tipo)}</td><td data-l="Destino"><div><div>${x.dest}</div><div class="muted">via ${x.via}</div></div></td><td data-l="Por">${x.por}</td><td data-l="Status">${pill(x.st)}</td><td data-l="Tempo" class="tab ${x.urg?'cor-agir':''}" style="${x.urg?'font-weight:700':''}">${x.dias}</td><td class="acao" style="text-align:right">${acao(x)}</td></tr>`).join('')}
   </tbody></table></section>`;
};
function pacientePedro(extra=''){
  return `<div class="card" style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-bottom:16px"><div class="av">PN</div>
    <div style="flex:1 1 220px;min-width:0"><div style="font-weight:700;font-size:1.06rem">Pedro H. Nunes · 8 anos</div><div class="muted small mono">EN-2026-131 · responsável Márcia Nunes · (51) *****-2087</div></div>
    <div class="row">${tag('Consulta infantil')}${pill(S.pedro)}${extra}</div></div>`;
}
V['enc-novo']=()=>{
  const exa=S.encTipo==='exa';
  return voltar('enc','Voltar para encaminhamentos')+cab('Fluxo 2 · Etapa 1 de 3','Novo encaminhamento','O sistema mostra o caminho certo para cada tipo. A preceptora valida antes de sair do serviço.')+pacientePedro()+
  `<div class="grid"><div class="c8 stack"><section class="card"><div class="card-h"><div class="ic">${ic('encaminhar')}</div><div><h2>Para onde</h2><p>Escolha o tipo para ver os destinos.</p></div></div>
    <div class="seg" role="group" aria-label="Tipo de encaminhamento"><button data-tipo="esp" aria-pressed="${!exa}">Atendimento especializado</button><button data-tipo="exa" aria-pressed="${exa}">Exame complementar</button></div>
    <div class="campos" style="margin-top:16px">
     <div class="campo"><label for="e-dest">Destino *</label><select id="e-dest" class="inp">${exa?'<option>Audiometria</option><option>Avaliação oftalmológica</option><option>Exames de sangue</option>':'<option>Neuropediatria</option><option>Psiquiatria infantil · CAPSi</option><option>Fonoaudiologia</option>'}</select></div>
     <div class="campo"><label for="e-via">Caminho</label><input id="e-via" class="inp" readonly value="${exa?'Consulta médica na Clínica da Família':'Regulação municipal · GERCON'}"><span class="aj">${exa?'Psicólogos não pedem exames. O médico de família recebe o pedido e solicita.':'A recepção registra o protocolo depois da validação.'}</span></div>
     <div class="campo full"><span class="lb">Prioridade *</span><div class="opcs" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
      <label class="opc"><input type="radio" name="prio" id="prio-r" ${S.encPrio==='rotina'?'checked':''} data-prio="rotina"><div><b>Rotina</b><span class="muted">Fila comum do destino</span></div></label>
      <label class="opc"><input type="radio" name="prio" id="prio-p" ${S.encPrio==='prio'?'checked':''} data-prio="prio"><div><b>Prioritário</b><span class="muted">Exige justificativa abaixo</span></div></label></div></div>
     <div class="campo full"><label for="e-mot">Motivo do encaminhamento *</label><textarea id="e-mot" class="inp">Em avaliação psicológica por dificuldade de atenção relatada pela escola. Solicito avaliação neurológica para complementar a investigação.</textarea><span class="aj">Escreva só o que o destino precisa para decidir. O resto fica no prontuário. <span class="tab">142/400</span> caracteres.</span></div>
    </div></section></div>
   <aside class="c4 stack"><section class="card"><div class="card-h"><div class="ic">${ic('confirmada')}</div><div><h2>Conferência</h2></div></div>
    <dl class="kv"><dt>Tipo</dt><dd>${exa?'Exame complementar':'Especialidade'}</dd><dt>Caminho</dt><dd>${exa?'Médico de família':'GERCON'}</dd><dt>Prioridade</dt><dd>${S.encPrio==='prio'?'Prioritário':'Rotina'}</dd><dt>Valida</dt><dd>Dra. Helena Prates</dd></dl>
    <hr class="sep"><button class="btn full" id="enviar-validacao">${ic('assinar')}Enviar para validação</button><button class="btn neutro full" style="margin-top:8px">Salvar rascunho</button>
   </section></aside></div>`;
};
V['enc-validar']=()=>{
  return voltar('enc','Voltar para encaminhamentos')+cab('Fluxo 2 · Etapa 2 de 3','Validar encaminhamento','Confira destino, caminho e o que vai escrito. Depois de validado, a recepção envia.')+pacientePedro()+
  `<div class="grid"><section class="card c7"><div class="card-h"><div class="ic">${ic('encaminhar')}</div><div><h2>Pedido de Tomás Ferreira</h2><p>Criado hoje às 10:12</p></div></div>
   <dl class="kv" style="font-size:.95rem"><dt>Tipo</dt><dd>${tipoTag('esp')}</dd><dt>Destino</dt><dd>Neuropediatria</dd><dt>Caminho</dt><dd>Regulação municipal · GERCON</dd><dt>Prioridade</dt><dd>Rotina</dd><dt>Motivo</dt><dd>Em avaliação psicológica por dificuldade de atenção relatada pela escola. Solicito avaliação neurológica para complementar a investigação.</dd><dt>Vínculo</dt><dd><span class="mono">AV-2026-034</span> · avaliação em testagem</dd></dl></section>
   <aside class="c5 stack"><section class="card"><div class="card-h"><div><h2>Checagem</h2><p>Marque o que conferiu.</p></div></div>
    <div class="opcs"><label class="opc"><input type="checkbox" id="v1" checked><span>Destino e caminho corretos</span></label><label class="opc"><input type="checkbox" id="v2" checked><span>Motivo sem informação além do necessário</span></label><label class="opc"><input type="checkbox" id="v3" checked><span>Prioridade coerente</span></label></div>
    <hr class="sep"><div class="stack"><button class="btn full" id="validar-enc">${ic('confirmar')}Validar e liberar envio</button><button class="btn sec full">${ic('devolver')}Devolver ao estagiário</button></div></section></aside></div>`;
};
V['enc-detalhe']=()=>{
  const st=S.pedro, ord={enviar:0,regulacao:1,agendadoDest:2,retorno:3}[st]??0;
  const passo=(n,feito,atual,t,q,x)=>`<li><span class="b ${feito?'ok':atual?'at':'pend'}">${ic(feito?'confirmar':atual?'relogio':'agendada')}</span><div><b>${t}</b><div class="x">${x}</div></div><span class="q tab">${q}</span></li>`;
  let form='';
  if(st==='enviar') form=`<section class="card"><div class="card-h"><div class="ic">${ic('encaminhar')}</div><div><h2>Registrar envio</h2><p>Depois de inserir no GERCON, anote o protocolo.</p></div></div>
     <div class="campo"><label for="prot">Protocolo GERCON *</label><input id="prot" class="inp mono" placeholder="Ex.: 2026-0458812" value="${S.protocolo}">${S.protErro?`<span class="erro">${ic('alerta')}Confira o protocolo. São 4 dígitos do ano, hífen e 7 números.</span>`:'<span class="aj">Formato: ano, hífen e 7 números.</span>'}</div>
     <button class="btn full" style="margin-top:12px" id="reg-envio">${ic('confirmar')}Registrar envio</button></section>`;
  else if(st==='regulacao') form=`<section class="card"><div class="card-h"><div class="ic">${ic('calendario')}</div><div><h2>Destino marcou a consulta?</h2><p>Registre quando a regulação devolver data.</p></div></div>
     <div class="campos"><div class="campo"><label for="dd">Data no destino</label><input id="dd" class="inp tab" value="03/11/2026 · 08:30"></div><div class="campo"><label for="dl">Local</label><input id="dl" class="inp" value="HCPA · Neuropediatria"></div></div>
     <button class="btn full" style="margin-top:12px" id="reg-agenda">${ic('calendario')}Registrar e avisar família</button></section>`;
  else if(st==='agendadoDest') form=`<section class="card"><div class="card-h"><div class="ic">${ic('mensagem')}</div><div><h2>Contrarreferência</h2><p>Quando o destino responder, registre o retorno.</p></div></div>
     <button class="btn full" id="reg-retorno">${ic('confirmada')}Registrar retorno recebido</button></section>`;
  else form=`<div class="aviso ok">${ic('confirmada')}<span><b>Encaminhamento concluído.</b> O retorno foi anexado e Tomás Ferreira foi avisado.</span></div>`;
  return voltar('enc','Voltar para encaminhamentos')+cab('Fluxo 2 · Etapa 3 de 3','Envio e retorno','A recepção registra cada passo fora do serviço. Sem retorno em 30 dias, o encaminhamento vira alerta.')+pacientePedro()+
  `<div class="grid"><section class="card c7"><div class="titulo-placa">Linha do tempo</div><ol class="tl">
    ${passo(0,true,false,'Criado','05/10 · 10:12','Tomás Ferreira · Neuropediatria, rotina')}
    ${passo(1,true,false,'Validado','05/10 · 11:20','Dra. Helena Prates conferiu destino e motivo')}
    ${passo(2,ord>=1,ord===0,'Enviado à regulação',ord>=1?'05/10 · 14:02':'pendente',ord>=1?`Protocolo GERCON <span class="mono">${S.protocolo||'2026-0458812'}</span> · Sônia Duarte`:'Aguardando registro do protocolo')}
    ${passo(3,ord>=2,ord===1,'Agendado no destino',ord>=2?'05/10 · 14:10':'—',ord>=2?'03/11 às 08:30 · HCPA · família avisada pela Central de Lembretes':'Alerta automático se passar de 30 dias')}
    ${passo(4,ord>=3,ord===2,'Retorno recebido',ord>=3?'05/11 · 09:00':'—',ord>=3?'Contrarreferência anexada ao prontuário':'Contrarreferência do destino')}
   </ol></section>
   <aside class="c5 stack">${form}<div class="aviso">${ic('info')}<span>O sistema não se conecta ao GERCON. A recepção copia o protocolo à mão e o histórico guarda quem registrou.</span></div></aside></div>`;
};

/* ----- Fluxo 3 · Estágios ----- */
function estagCard(e){
  const c=carga(e)+(S.alocado&&e.id===S.alocar?1:0), cheio=c>=LIMITE;
  const h=e.horas+(S.supReg&&S.sup[e.id]?2:0);
  return `<article class="card"><div class="row" style="gap:12px;flex-wrap:nowrap"><div class="av">${e.nome.split(' ').map(x=>x[0]).join('')}</div><div style="min-width:0"><b>${e.nome}</b><div class="small muted">${e.sem}</div>${cheio?`<span class="pill p-agir" style="margin-top:6px">${ic('alerta')}No limite</span>`:''}</div></div>
   <hr class="sep">
   <div class="row small" style="justify-content:space-between"><span><b>Casos ativos</b></span><span class="tab ${cheio?'cor-agir':''}" style="font-weight:700">${c} de ${LIMITE}</span></div>
   <div class="prog ${cheio?'agir':''}" style="margin:6px 0 8px"><span style="width:${c/LIMITE*100}%"></span></div>
   <div class="row">${e.ad?`<span class="chip">Adulto ${e.ad}</span>`:''}${e.inf?`<span class="chip">Infantil ${e.inf}</span>`:''}${e.fam+(S.alocado&&e.id===S.alocar?1:0)?`<span class="chip">Familiar ${e.fam+(S.alocado&&e.id===S.alocar?1:0)}</span>`:''}${e.av?`<span class="chip">Avaliação ${e.av}</span>`:''}</div>
   <div class="row small" style="justify-content:space-between;margin-top:14px"><span><b>Horas de prática</b></span><span class="tab" style="font-weight:700">${h} de ${META}</span></div>
   <div class="prog ok" style="margin-top:6px"><span style="width:${h/META*100}%"></span></div>
   <dl class="kv" style="margin-top:14px"><dt>Atende</dt><dd>${e.disp}</dd><dt>Supervisão</dt><dd class="tab">${e.sup}</dd></dl>
  </article>`;
}
V['est']=()=>{
  const casos=ESTAG.reduce((a,e)=>a+carga(e),0)+(S.alocado?1:0);
  return cab('Fluxo 3 · Estágios e supervisão','Estagiários','Carga de casos, horas de prática e supervisões de cada estagiário. Serve para distribuir casos com justiça e fechar as horas do semestre.')+
  `<div class="tiles">
   <div class="tile"><div class="t cor-prim">${ic('estagio')}Estagiários</div><div class="n">4</div><div class="d">2026/2 · Psicologia</div></div>
   <div class="tile"><div class="t cor-prim">${ic('fila')}Casos ativos</div><div class="n tab">${casos}</div><div class="d">limite de ${LIMITE} por estagiário</div></div>
   <div class="tile ${S.camilaAlocada?'':'alerta'}"><div class="t cor-agir">${ic('paciente')}Aguardam estagiário</div><div class="n">${S.camilaAlocada?1:2}</div><div class="d">mais antigo há 9 dias</div></div>
   <div class="tile"><div class="t cor-ok">${ic('supervisao')}Supervisões na semana</div><div class="n">5</div><div class="d">${S.supReg?'1 registrada hoje':'nenhuma registrada ainda'}</div></div>
  </div>
  ${S.camilaAlocada?'':`<div class="aviso vaga" style="margin-bottom:16px">${ic('vaga')}<span><b>Camila R. Duarte aguarda estagiário · Consulta familiar</b><br>Triagem em 26/09. Disponível às terças à tarde.</span><div class="acoes"><button class="btn link">Depois</button><button class="btn sec" data-flowstep="est:1">Alocar caso</button></div></div>`}
  <div class="est-cards">${ESTAG.map(estagCard).join('')}</div>
  <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn sec" data-flowstep="est:2">${ic('supervisao')}Agenda de supervisão</button></div>`;
};
V['est-alocar']=()=>{
  const sug=[
   {id:'rafael',motivo:'Atende às terças à tarde · 3 de 7 casos · já acompanha 1 caso familiar',ok:true,rec:true},
   {id:'tomas',motivo:'4 de 7 casos · não atende às terças',ok:false},
   {id:'julia',motivo:'7 de 7 casos com as avaliações · não atende às terças',ok:false},
   {id:'beatriz',motivo:'No limite: 7 de 7 casos',ok:false}
  ];
  const e=ESTAG.find(x=>x.id===S.alocar);
  return voltar('est','Voltar para estagiários')+cab('Fluxo 3 · Etapa 1 de 2','Alocar caso','O sistema cruza a disponibilidade do paciente, a agenda e a carga de cada estagiário. A preceptora decide.')+
  `<div class="card" style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;margin-bottom:16px"><div class="av">CD</div>
    <div style="flex:1 1 220px;min-width:0"><div style="font-weight:700;font-size:1.06rem">Camila R. Duarte e filha · família</div><div class="muted small mono">TR-2026-208 · triagem em 26/09 · (51) *****-7731</div></div>
    <div class="row">${tag('Familiar/coletiva')}<span class="chip">${ic('relogio')}Terças · tarde</span><span class="pill p-agir">${ic('relogio')}9 dias aguardando</span></div></div>
  <div class="grid"><section class="card c7"><div class="card-h"><div class="ic">${ic('fila')}</div><div><h2>Estagiários sugeridos</h2><p>Ordem: disponibilidade, depois menor carga.</p></div></div>
   <div class="opcs">${sug.map(s=>{const x=ESTAG.find(y=>y.id===s.id);return `<label class="opc ${s.ok?'':'off'}"><input type="radio" name="aloc" data-aloc="${s.id}" ${S.alocar===s.id?'checked':''} ${s.ok?'':'disabled'}><div style="min-width:0"><b>${x.nome} ${s.rec?'<span class="pill p-ok" style="margin-left:6px">'+ic('confirmada')+'Sugerido</span>':''}</b><span class="muted">${s.motivo}</span></div></label>`}).join('')}</div>
  </section>
  <aside class="c5 stack">${S.alocado?`<div class="aviso ok">${ic('confirmada')}<span><b>Caso alocado a ${e.nome}.</b> Primeira consulta proposta para terça, 13/10, às 14:00. A família recebe o lembrete quando ${e.nome.split(' ')[0]} confirmar.</span></div><button class="btn full" data-flowstep="est:2">Ir para supervisão ${ic('seguir')}</button>`:
   `<div class="confirma azul"><h3>Alocar a ${e.nome}?</h3><p class="small muted">O caso entra na agenda de ${e.nome.split(' ')[0]}, que fica com ${carga(e)+1} de ${LIMITE} casos. A troca de estagiário fica registrada no histórico.</p>
    <div class="campo" style="margin-top:12px"><label for="prim">Primeira consulta</label><input id="prim" class="inp tab" value="Ter 13/10/2026 · 14:00 · Sala 4"></div>
    <div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn neutro" data-go="est">Cancelar</button><button class="btn" id="conf-alocar">${ic('confirmar')}Alocar caso</button></div></div>`}
  </aside></div>`;
};
V['est-supervisao']=()=>{
  const dias=[
   ['Seg 05','hoje',[['sup','10:00','Grupo · infantil','Júlia, Tomás'],['sup','16:00','Individual','Beatriz']]],
   ['Ter 06','',[['sup','16:00','Individual','Rafael']]],
   ['Qua 07','',[['sup','10:00','Grupo · adulto','Beatriz, Rafael']]],
   ['Qui 08','',[['sup','14:00','Grupo · avaliação','Júlia, Beatriz, Tomás']]],
   ['Sex 09','',[]]
  ];
  return voltar('est','Voltar para estagiários')+cab('Fluxo 3 · Etapa 2 de 2','Supervisão','Agenda da semana e registro de presença. As horas de supervisão entram no total do estagiário.')+
  `<div class="semana" style="margin-bottom:16px">${dias.map(d=>`<div class="dia ${d[1]}"><h4><span>${d[0]}</span>${d[1]?'<span class="pill p-lembrete" style="font-family:var(--f-texto);text-transform:none">Hoje</span>':''}</h4>${d[2].length?d[2].map(e=>`<div class="ev sup"><time class="tab">${e[1]}</time><b>${e[2]}</b>${e[3]}</div>`).join(''):'<p class="small muted">Sem supervisão</p>'}</div>`).join('')}</div>
  <div class="grid"><section class="card c7"><div class="card-h"><div class="ic">${ic('supervisao')}</div><div><h2>Registrar · Seg 05/10 · 10:00 · grupo infantil</h2><p>Sala de reuniões 2 · 2 horas</p></div></div>
   ${S.supReg?`<div class="aviso ok">${ic('confirmada')}<span><b>Supervisão registrada.</b> 2 horas somadas para ${Object.entries(S.sup).filter(x=>x[1]).map(x=>ESTAG.find(e=>e.id===x[0]).nome).join(' e ')}.</span></div>`:`
   <span class="lb" style="font-weight:700;font-size:.875rem">Presença</span>
   <div class="opcs" style="margin-top:6px">${['julia','tomas'].map(id=>{const e=ESTAG.find(x=>x.id===id);return `<label class="opc"><input type="checkbox" data-sup="${id}" ${S.sup[id]?'checked':''}><div><b>${e.nome}</b><span class="muted">${e.horas} de ${META} horas</span></div></label>`}).join('')}</div>
   <div class="campos" style="margin-top:14px"><div class="campo"><label for="sc">Casos discutidos</label><input id="sc" class="inp mono" value="AV-2026-031, AV-2026-034"><span class="aj">Só os códigos. A discussão fica no registro de supervisão em papel.</span></div>
   <div class="campo"><label for="sd">Duração</label><select id="sd" class="inp"><option>2 horas</option><option>1 hora</option></select></div></div>
   <button class="btn" style="margin-top:14px" id="reg-sup">${ic('confirmar')}Registrar e somar horas</button>`}
  </section>
  <aside class="c5 stack"><section class="card"><div class="card-h"><div class="ic">${ic('estagio')}</div><div><h2>Horas do grupo</h2><p>Meta do semestre: ${META} h</p></div></div>
   ${['julia','tomas'].map(id=>{const e=ESTAG.find(x=>x.id===id),h=e.horas+(S.supReg&&S.sup[id]?2:0);return `<div class="row small" style="justify-content:space-between;margin-top:10px"><b>${e.nome}</b><span class="tab">${h} h</span></div><div class="prog ok" style="margin-top:6px"><span style="width:${h/META*100}%"></span></div>`}).join('')}
  </section><button class="btn sec" data-flowstep="est:3">Ver semana de Júlia ${ic('seguir')}</button></aside></div>`;
};
V['est-semana']=()=>{
  const e=ESTAG[0], h=e.horas+(S.supReg&&S.sup.julia?2:0);
  const dias=[
   ['Seg 05','hoje',[['sup','10:00','Supervisão em grupo','Sala de reuniões 2'],['psi','14:00','Ana B. Costa','Consulta adulta · Sala 2'],['psi','15:00','Joana L. Vieira','Cancelada pela paciente']]],
   ['Ter 06','',[]],
   ['Qua 07','',[['psi','14:00','Lucas M. Rocha','Entrevista com responsável'],['psi','15:30','Bruno C. Melo','Consulta adulta · Sala 2']]],
   ['Qui 08','',[['sup','14:00','Supervisão · avaliação','Sala de reuniões 2']]],
   ['Sex 09','',[['psi','09:00','Lucas M. Rocha','Testagem · WISC-IV']]]
  ];
  return cab('Fluxo 3 · Visão da estagiária','Minha semana','Atendimentos, testagens e supervisões em um lugar, com as horas do semestre.')+
  `<div class="tiles">
   <div class="tile"><div class="t cor-psi">${ic('estagio')}Horas de prática</div><div class="n tab">${h}<span style="font-size:1.2rem;color:var(--tinta-3)">/${META}</span></div><div class="prog ok" style="margin-top:8px"><span style="width:${h/META*100}%"></span></div></div>
   <div class="tile"><div class="t">${ic('paciente')}Atendimento</div><div class="n tab">98 h</div><div class="d">consultas adultas e infantis</div></div>
   <div class="tile"><div class="t">${ic('teste')}Avaliação</div><div class="n tab">24 h</div><div class="d">testagens e laudos</div></div>
   <div class="tile"><div class="t">${ic('supervisao')}Supervisão</div><div class="n tab">${20+(S.supReg&&S.sup.julia?2:0)} h</div><div class="d">validadas pela preceptora</div></div>
  </div>
  <div class="semana">${dias.map(d=>`<div class="dia ${d[1]}"><h4><span>${d[0]}</span>${d[1]?'<span class="pill p-lembrete" style="font-family:var(--f-texto);text-transform:none">Hoje</span>':''}</h4>${d[2].length?d[2].map(x=>`<div class="ev ${x[0]}"><time class="tab">${x[1]}</time><b>${x[2]}</b>${x[3]}</div>`).join(''):'<p class="small muted">Sem atendimentos. Dia de estudo.</p>'}</div>`).join('')}</div>
  <div class="aviso" style="margin-top:16px">${ic('info')}<span>Horas só contam depois que a preceptora registra a supervisão ou a sessão. Você vê, mas não edita o total.</span></div>`;
};

