/* ============ Render ============ */
function bloqueio(){
  const pode=VIEWS[S.view].roles, quem=pode.map(r=>PERFIS[r].papel.split(' ·')[0]).join(' ou ');
  return `<div class="bloq card"><div class="ic">${ic('cadeado')}</div><h1 class="h1" style="font-size:1.6rem">Tela restrita</h1><p class="sub" style="margin:8px auto 16px">Esta tela é para ${quem}. Você entrou como ${PERFIS[S.role].papel.split(' ·')[0]}. Cada perfil vê só o que precisa.</p>
   <button class="btn" id="b-sair2">Sair e entrar com outro perfil</button></div>`;
}
function loginHTML(){
  const L=S.login, contr=document.documentElement.dataset.contraste==='alto', maior=document.documentElement.dataset.texto==='maior';
  return `<div class="login">
   <section class="login-lado">
    <div class="marca"><div class="logo">${ic('psi')}</div><div><b>Serviço-escola de Psicologia</b><small>Clínica da Família · Centro de Saúde UFCSPA</small></div></div>
    <div><div class="lbl" style="margin-bottom:12px">Acesso da equipe e das famílias</div><h1>Entrar no<br>serviço-escola</h1>
     <p>Agenda, laudos, encaminhamentos e estágios em um só lugar. Cada perfil vê só o que precisa para o seu trabalho.</p></div>
    <div class="row" style="gap:10px"><button class="ibtn" id="b-texto" aria-pressed="${maior}" aria-label="Texto maior" title="Texto maior">${ic('texto')}</button><button class="ibtn" id="b-contraste" aria-pressed="${contr}" aria-label="Alto contraste" title="Alto contraste">${ic('contraste')}</button><span class="small" style="color:var(--anil-100)">Ajustes de leitura</span></div>
    <p class="small" style="display:flex;gap:8px;align-items:center">${ic('cadeado')}Protótipo · dados fictícios · contatos sempre mascarados.</p>
   </section>
   <main class="login-form" id="main"><div class="login-box">
    <form class="card" id="f-login" novalidate>
     <div class="eyebrow">Login</div><h2 class="h1" style="font-size:1.8rem;margin-bottom:20px">Acesse sua conta</h2>
     <div class="campos">
      <div class="campo"><label for="l-user">Usuário</label><input id="l-user" class="inp" autocomplete="username" placeholder="nome.sobrenome" value="${L.user}" ${L.erro?'aria-invalid="true" aria-describedby="l-erro"':''}></div>
      <div class="campo"><label for="l-senha">Senha</label><div class="senha-wrap"><input id="l-senha" class="inp" type="${L.ver?'text':'password'}" autocomplete="current-password" ${L.erro?'aria-invalid="true" aria-describedby="l-erro"':''}><button type="button" id="l-ver" aria-pressed="${L.ver}">${L.ver?'Ocultar':'Mostrar'}</button></div></div>
      ${L.erro?`<div class="erro" id="l-erro" role="alert" style="font-size:.86rem;color:var(--st-cancel);font-weight:700;display:flex;gap:6px;align-items:center">${ic('alerta')}${L.erro}</div>`:''}
      <button class="btn full" type="submit">Entrar</button>
     </div>
    </form>
    <section style="margin-top:20px"><div class="small" style="font-weight:700">Contas de demonstração</div><div class="small muted">Dados fictícios. Senha de todos os perfis: <b class="mono" style="color:var(--tinta)">${SENHA_DEMO}</b>. Toque em um perfil para preencher.</div>
     <div class="contas">${Object.entries(PERFIS).map(([k,v])=>`<button type="button" class="conta" data-conta="${k}" aria-pressed="${L.user===v.login}"><div class="av" aria-hidden="true">${v.ini}</div><div><b>${v.nome}</b><span>${v.papel}</span></div><code>${v.login}</code></button>`).join('')}</div>
    </section>
   </div></main></div>`;
}
function entrar(user,senha){
  const u=user.trim().toLowerCase(), k=Object.keys(PERFIS).find(r=>PERFIS[r].login===u);
  S.login.user=user.trim();
  if(!u||!senha){S.login.erro='Preencha usuário e senha.';render();document.getElementById(u?'l-senha':'l-user').focus();return}
  if(!k||senha!==SENHA_DEMO){S.login.erro='Usuário ou senha incorretos.';render();document.getElementById('l-senha').focus();return}
  S.logado=true; S.role=k; S.view=k==='paciente'?'paciente':'hoje'; S.flow=null; S.login={user:'',erro:'',ver:false}; alertaAoEntrar();
  try{sessionStorage.setItem('sep-perfil',k)}catch(e){}
  render(); window.scrollTo({top:0,behavior:'instant'});
  toast('Bem-vinda, '+PERFIS[k].nome.replace('Dra. ','').split(' ')[0]+'.','info','confirmada');
}
function sair(){S.logado=false; S.flow=null; S.login={user:PERFIS[S.role].login,erro:'',ver:false}; try{sessionStorage.removeItem('sep-perfil')}catch(e){} render(); window.scrollTo({top:0,behavior:'instant'})}
function render(){
  if(!S.logado){document.getElementById('app').innerHTML=loginHTML(); bind(); return}
  const v=VIEWS[S.view], ok=v.roles.includes(S.role);
  document.getElementById('app').innerHTML=topoHTML()+`<main id="main">${ok?faixaCritica()+V[S.view]():bloqueio()}</main>${modalAlertaHTML()}
   <footer class="rodape">${ic('cadeado')}<span>Protótipo · dados fictícios · uso exclusivo da equipe do Serviço-escola. Contatos sempre mascarados.</span></footer>`;
  bind();
}
function bind(){
  const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
  const on=(s,f)=>{const e=$(s); if(e) e.addEventListener('click',f)};
  $$('[data-flowstep]').forEach(b=>b.onclick=()=>{const [f,i]=b.dataset.flowstep.split(':');irPasso(f,+i)});
  $$('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  $$('[data-aba]').forEach(b=>b.onclick=()=>{S.flow=null; go(HOME_ABA[b.dataset.aba]); });
  bindPront();
  on('#b-sair',sair); on('#b-sair2',sair);
  const fl=$('#f-login'); if(fl) fl.onsubmit=e=>{e.preventDefault(); entrar($('#l-user').value,$('#l-senha').value)};
  on('#l-ver',()=>{S.login.user=$('#l-user').value; const v=$('#l-senha').value; S.login.ver=!S.login.ver; render(); $('#l-senha').value=v; $('#l-ver').focus()});
  $$('[data-conta]').forEach(b=>b.onclick=()=>{S.login.user=PERFIS[b.dataset.conta].login; S.login.erro=''; render(); $('#l-senha').focus()});
  on('#b-contraste',()=>{const r=document.documentElement; r.dataset.contraste=r.dataset.contraste==='alto'?'':'alto'; try{localStorage.setItem('sep-contraste',r.dataset.contraste)}catch(e){} render()});
  on('#b-texto',()=>{const r=document.documentElement; r.dataset.texto=r.dataset.texto==='maior'?'':'maior'; try{localStorage.setItem('sep-texto',r.dataset.texto)}catch(e){} render()});
  // filtros
  $$('[data-fl]').forEach(b=>b.onclick=()=>{S.filtroLaudos=b.dataset.fl;render()});
  $$('[data-fe]').forEach(b=>b.onclick=()=>{S.filtroEnc=b.dataset.fe;render()});
  // laudos
  on('#salvar-plano',()=>{S.lucas='testagem';toast('Plano salvo. 3 sessões entraram na agenda e o lembrete da 1ª foi enviado.');irPasso('laudos',2)});
  $$('[data-pres]').forEach(b=>b.onclick=()=>{const [i,v]=b.dataset.pres.split(':');S.sessoes[+i].pres=v;render()});
  $$('[data-reg]').forEach(b=>b.onclick=()=>{const i=+b.dataset.reg;S.sessoes[i].reg=true;toast(`Sessão ${i+1} registrada.`);render()});
  on('#ir-redacao',()=>{S.lucas='redacao';irPasso('laudos',3)});
  $$('[data-sec]').forEach(b=>b.onclick=()=>{salvarTxt();S.sec=+b.dataset.sec;render()});
  $$('[data-pronta]').forEach(b=>b.onclick=()=>{salvarTxt();const i=+b.dataset.pronta; if(!$('#txt-sec').value.trim()){toast('Escreva o texto da seção antes de marcar como pronta.','agir','alerta');return} S.secsOk[i]=true;toast(`Seção “${SECOES[i][0]}” pronta.`);render()});
  on('#abrir-dados',()=>{const d=$('#dlg-dados'); if(d) d.showModal()});
  on('#fechar-dados',()=>$('#dlg-dados').close());
  const dlg=$('#dlg-dados'); if(dlg){dlg.addEventListener('click',e=>{if(e.target===dlg) dlg.close()}); dlg.addEventListener('close',()=>{const b=$('#abrir-dados'); if(b) b.focus()})}
  $$('[data-desmarcar]').forEach(b=>b.onclick=()=>{S.secsOk[+b.dataset.desmarcar]=false;render()});
  on('#enviar-revisao',()=>{salvarTxt();S.lucas='revisao';toast('Laudo enviado para Dra. Helena Prates.','info','assinar');irPasso('laudos',4)});
  $$('[data-rev]').forEach(b=>b.onclick=()=>{S.revisaoModo=b.dataset.rev||null;render()});
  on('#conf-devolver',()=>{S.revisaoModo=null;S.lucas='ajustes';toast('Laudo devolvido a Júlia Moraes com 1 comentário.','agir','devolver');go('laudos')});
  on('#conf-assinar',()=>{S.lucas='aprovado';S.revisaoModo=null;toast('Laudo aprovado e assinado. A recepção foi avisada.');irPasso('laudos',5)});
  $$('[data-slot]').forEach(b=>b.onclick=()=>{S.slot=+b.dataset.slot;render()});
  on('#enviar-devolutiva',()=>{toast('Devolutiva agendada. Lembrete enviado para (51) *****-4410.','info','lembrete');irPasso('laudos',6)});
  $$('[data-pac]').forEach(b=>b.onclick=()=>{S.pacienteAcao=b.dataset.pac;render()});
  on('#p-cancelar',()=>{S.pacienteConfirma=true;render()});
  on('#p-manter',()=>{S.pacienteConfirma=false;render()});
  on('#p-cancelar-sim',()=>{S.pacienteConfirma=false;S.pacienteAcao='cancelada';render()});
  on('#p-desfazer',()=>{S.pacienteAcao=null;render()});
  // encaminhamentos
  $$('[data-tipo]').forEach(b=>b.onclick=()=>{S.encTipo=b.dataset.tipo;render()});
  $$('[data-prio]').forEach(b=>b.onchange=()=>{S.encPrio=b.dataset.prio;render()});
  on('#enviar-validacao',()=>{S.pedro='validar';toast('Enviado para validação da preceptora.','info','assinar');irPasso('enc',2)});
  on('#validar-enc',()=>{S.pedro='enviar';toast('Encaminhamento validado. A recepção já pode enviar.');irPasso('enc',3)});
  on('#reg-envio',()=>{const v=$('#prot').value.trim(); S.protocolo=v; if(!/^\d{4}-\d{7}$/.test(v)){S.protErro=true;render();$('#prot').focus();return} S.protErro=false;S.pedro='regulacao';toast('Envio registrado com o protocolo '+v+'.');render()});
  on('#reg-agenda',()=>{S.pedro='agendadoDest';toast('Consulta no destino registrada. Família avisada pela Central de Lembretes.','info','lembrete');render()});
  on('#reg-retorno',()=>{S.pedro='retorno';toast('Retorno registrado. Tomás Ferreira foi avisado.');render()});
  // estágios
  $$('[data-aloc]').forEach(b=>b.onchange=()=>{S.alocar=b.dataset.aloc;render()});
  on('#conf-alocar',()=>{S.alocado=true;S.camilaAlocada=true;toast('Caso alocado a '+ESTAG.find(x=>x.id===S.alocar).nome+'.');render()});
  $$('[data-sup]').forEach(b=>b.onchange=()=>{S.sup[b.dataset.sup]=b.checked});
  on('#reg-sup',()=>{S.supReg=true;toast('Supervisão registrada. Horas somadas.');render()});
}
function salvarTxt(){const t=document.querySelector('#txt-sec'); if(t&&S.sec===4) S.conclusao=t.value}

/* ============ Início ============ */
try{const c=localStorage.getItem('sep-contraste'),t=localStorage.getItem('sep-texto'); if(c) document.documentElement.dataset.contraste=c; if(t) document.documentElement.dataset.texto=t}catch(e){}
(function(){
  try{const k=sessionStorage.getItem('sep-perfil'); if(k&&PERFIS[k]){S.logado=true;S.role=k;S.view=k==='paciente'?'paciente':'hoje';alertaAoEntrar()}}catch(e){}
  render();
})();
