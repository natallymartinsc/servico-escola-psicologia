import { useState } from 'react'
import { ArrowRight, ArrowRightToLine, Check, Clock, Info, Pencil, Phone, Plus, TriangleAlert, Undo2, CircleCheck, Circle } from 'lucide-react'
import { go } from '../app/router'
import { useApp } from '../app/store'
import { CardHead, ChipEnc, PageHead, Paciente, Select, Tag } from '../app/ui'

const PEDRO_META = 'EN-2026-131 · responsável Márcia Nunes · (51) *****-2087'
const VOLTAR = { href: '/encaminhamentos', label: 'Voltar para encaminhamentos' }

/* ---------- 08 Lista ---------- */
export function EncLista() {
  const { encaminhamentos, setToast, perfil } = useApp()
  const [aba, setAba] = useState<'todos' | 'validar' | 'destino'>('todos')
  const [banner, setBanner] = useState(true)
  const lista = encaminhamentos.filter((e) =>
    aba === 'validar' ? e.status === 'validacao' || e.status === 'rascunho' : aba === 'destino' ? e.status === 'sem-retorno' || e.status === 'regulacao' || e.status === 'validado' : true,
  )

  function acao(id: string) {
    const e = encaminhamentos.find((x) => x.id === id)!
    if (e.status === 'rascunho') go('/encaminhamentos/novo')
    else if (e.status === 'validacao') go(perfil === 'recepcao' ? '/encaminhamentos/envio' : '/encaminhamentos/validar')
    else if (e.status === 'validado' || id === 'EN-2026-131') go('/encaminhamentos/envio')
    else setToast(`${e.id} · ${e.destino}: ${e.status === 'retorno' ? 'contrarreferência recebida' : 'acompanhando no destino'}.`)
  }

  return (
    <>
      <PageHead
        eyebrow="Fluxo 2 · Encaminhamentos"
        title="Encaminhamentos"
        sub="Atendimentos especializados vão pela regulação municipal. Exames complementares são pedidos pelo médico de família da Clínica."
        action={
          <a className="btn btn-primary" href="#/encaminhamentos/novo">
            <Plus size={18} /> Novo encaminhamento
          </a>
        }
      />
      {banner && (
        <div className="alert-banner" role="alert">
          <TriangleAlert size={18} />
          <div className="ab-text">
            <strong>Sem retorno há 34 dias · Marcos A. Pereira</strong>
            <br />
            Psiquiatria pela regulação. Ligue para o paciente e confira o protocolo no GERCON.
          </div>
          <button className="link-btn" onClick={() => setBanner(false)}>
            Depois
          </button>
          <button className="btn btn-outline" onClick={() => setToast('Ligando para Marcos A. Pereira · (51) *****-3318')}>
            <Phone size={17} /> Ligar
          </button>
        </div>
      )}
      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="seg" role="group" aria-label="Filtrar encaminhamentos">
            {(
              [
                ['todos', 'Todos'],
                ['validar', 'Para validar'],
                ['destino', 'Aguardando destino'],
              ] as const
            ).map(([id, l]) => (
              <button key={id} aria-pressed={aba === id} onClick={() => setAba(id)}>
                {l}
              </button>
            ))}
          </div>
          <span className="small muted">{lista.length} encaminhamentos</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 130 }}>Paciente</th>
              <th style={{ width: 185 }}>Tipo</th>
              <th>Destino</th>
              <th>Por</th>
              <th>Status</th>
              <th>Tempo</th>
              <th>
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.map((e) => (
              <tr key={e.id} className={e.status === 'sem-retorno' ? 'row-orange' : e.status === 'rascunho' ? 'row-blue' : ''}>
                <td>
                  <p className="cell-strong">{e.paciente}</p>
                  <p className="cell-code">{e.id}</p>
                </td>
                <td>
                  {e.tipo === 'ESP' ? (
                    <Tag code="ESP">Especialidade</Tag>
                  ) : (
                    <Tag code="MED" teal>
                      Exame complementar
                    </Tag>
                  )}
                </td>
                <td>
                  <p>{e.destino}</p>
                  <p className="small muted">{e.via}</p>
                </td>
                <td>{e.por}</td>
                <td>
                  <ChipEnc status={e.status} />
                </td>
                <td className={e.status === 'sem-retorno' ? 'c-orange cell-strong' : ''}>{e.tempo}</td>
                <td className="td-actions">
                  {e.status === 'sem-retorno' ? (
                    <button className="btn btn-outline" onClick={() => setToast('Cobrança registrada. A recepção vai ligar para o GERCON.')}>
                      <Phone size={17} /> Cobrar destino
                    </button>
                  ) : e.status === 'rascunho' ? (
                    <button className="btn btn-primary" onClick={() => acao(e.id)}>
                      Continuar rascunho <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button className="btn btn-neutral" onClick={() => acao(e.id)}>
                      Ver<span className="sr-only"> encaminhamento de {e.paciente}</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  )
}

/* ---------- 09 Novo ---------- */
const DESTINOS = {
  esp: { opcoes: ['Neuropediatria', 'Psiquiatria · ambulatório', 'Neurologia', 'Fonoaudiologia'], caminho: 'Regulação municipal · GERCON', tipo: 'Especialidade', curto: 'GERCON' },
  med: { opcoes: ['Audiometria', 'Exames de sangue (TSH)', 'Eletroencefalograma'], caminho: 'Médico de família da Clínica', tipo: 'Exame complementar', curto: 'Médico de família' },
}

export function EncNovo() {
  const { atualizarEncaminhamento, setToast } = useApp()
  const [tipo, setTipo] = useState<'esp' | 'med'>('esp')
  const [destino, setDestino] = useState('Neuropediatria')
  const [prio, setPrio] = useState<'Rotina' | 'Prioritário'>('Rotina')
  const [motivo, setMotivo] = useState(
    'Em avaliação psicológica por dificuldade de atenção relatada pela escola. Solicito avaliação neurológica para complementar a investigação.',
  )
  const [just, setJust] = useState('')
  const [erro, setErro] = useState('')
  const d = DESTINOS[tipo]

  function enviar() {
    if (!motivo.trim()) return setErro('Escreva o motivo do encaminhamento.')
    if (prio === 'Prioritário' && !just.trim()) return setErro('Prioridade exige justificativa.')
    setErro('')
    atualizarEncaminhamento('EN-2026-131', { status: 'validacao', destino, tempo: 'hoje' })
    setToast('Enviado para validação da Dra. Helena Prates.')
    go('/encaminhamentos')
  }

  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 2 · Etapa 1 de 3" title="Novo encaminhamento" sub="O sistema mostra o caminho certo para cada tipo. A preceptora valida antes de sair do serviço." />
      <Paciente sigla="PN" nome="Pedro H. Nunes · 8 anos" meta={PEDRO_META}>
        <Tag>Consulta infantil</Tag>
        <ChipEnc status="rascunho" />
      </Paciente>
      <div className="grid-main">
        <section className="card">
          <CardHead icon={<ArrowRightToLine size={18} />} title="Para onde" sub="Escolha o tipo para ver os destinos." />
          <div className="seg" role="radiogroup" aria-label="Tipo de encaminhamento" style={{ marginBottom: 22 }}>
            <button
              role="radio"
              aria-checked={tipo === 'esp'}
              onClick={() => {
                setTipo('esp')
                setDestino(DESTINOS.esp.opcoes[0])
              }}
            >
              Atendimento especializado
            </button>
            <button
              role="radio"
              aria-checked={tipo === 'med'}
              onClick={() => {
                setTipo('med')
                setDestino(DESTINOS.med.opcoes[0])
              }}
            >
              Exame complementar
            </button>
          </div>
          <div className="form-grid">
            <Select id="destino" label="Destino" required value={destino} onChange={setDestino} options={d.opcoes} />
            <div className="field">
              <label className="field-label" htmlFor="caminho">
                Caminho
              </label>
              <input id="caminho" className="input" readOnly value={d.caminho} />
              <span className="hint">{tipo === 'esp' ? 'A recepção registra o protocolo depois da validação.' : 'O médico de família faz o pedido no prontuário dele.'}</span>
            </div>
            <fieldset className="span-2" style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="field-label" style={{ marginBottom: 8 }}>
                Prioridade *
              </legend>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 9 }}>
                {(
                  [
                    ['Rotina', 'Fila comum do destino'],
                    ['Prioritário', 'Exige justificativa abaixo'],
                  ] as const
                ).map(([p, sub]) => (
                  <label key={p} className={`check-card ${prio === p ? 'on' : ''}`}>
                    <input type="radio" name="prio" checked={prio === p} onChange={() => setPrio(p)} />
                    <span>
                      <span className="cc-title" style={{ display: 'block' }}>
                        {p}
                      </span>
                      <span className="cc-sub" style={{ display: 'block' }}>
                        {sub}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {prio === 'Prioritário' && (
              <div className="field span-2">
                <label className="field-label" htmlFor="just">
                  Justificativa da prioridade *
                </label>
                <input id="just" className="input" value={just} onChange={(e) => setJust(e.target.value)} />
              </div>
            )}
            <div className="field span-2">
              <label className="field-label" htmlFor="motivo">
                Motivo do encaminhamento *
              </label>
              <textarea id="motivo" className="textarea" maxLength={400} value={motivo} onChange={(e) => setMotivo(e.target.value)} aria-describedby="motivo-hint" />
              <span id="motivo-hint" className="hint">
                Escreva só o que o destino precisa para decidir. O resto fica no prontuário. <span className="mono">{motivo.length}/400</span> caracteres.
              </span>
            </div>
          </div>
        </section>
        <aside className="card">
          <CardHead icon={<CircleCheck size={18} />} title="Conferência" />
          <dl className="dl" style={{ gridTemplateColumns: '82px 1fr' }}>
            <dt>Tipo</dt>
            <dd>{d.tipo}</dd>
            <dt>Caminho</dt>
            <dd>{d.curto}</dd>
            <dt>Prioridade</dt>
            <dd>{prio}</dd>
            <dt>Valida</dt>
            <dd>Dra. Helena Prates</dd>
          </dl>
          <hr className="divider" />
          {erro && (
            <p className="erro" role="alert" style={{ marginBottom: 10 }}>
              {erro}
            </p>
          )}
          <button className="btn btn-primary btn-block" onClick={enviar}>
            <Pencil size={18} /> Enviar para validação
          </button>
          <button className="btn btn-neutral btn-block" style={{ marginTop: 8 }} onClick={() => setToast('Rascunho salvo.')}>
            Salvar rascunho
          </button>
        </aside>
      </div>
    </>
  )
}

/* ---------- 10 Validar ---------- */
export function EncValidar() {
  const { atualizarEncaminhamento, setToast } = useApp()
  const [checks, setChecks] = useState([true, true, true])
  const itens = ['Destino e caminho corretos', 'Motivo sem informação além do necessário', 'Prioridade coerente']
  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 2 · Etapa 2 de 3" title="Validar encaminhamento" sub="Confira destino, caminho e o que vai escrito. Depois de validado, a recepção envia." />
      <Paciente sigla="PN" nome="Pedro H. Nunes · 8 anos" meta={PEDRO_META}>
        <Tag>Consulta infantil</Tag>
        <ChipEnc status="validacao" />
      </Paciente>
      <div className="grid-half">
        <section className="card" style={{ minHeight: 402 }}>
          <CardHead icon={<ArrowRightToLine size={18} />} title="Pedido de Tomás Ferreira" sub="Criado hoje às 10:12" />
          <dl className="dl" style={{ gridTemplateColumns: '94px 1fr', fontSize: 15, rowGap: 12 }}>
            <dt>Tipo</dt>
            <dd>
              <Tag code="ESP">Especialidade</Tag>
            </dd>
            <dt>Destino</dt>
            <dd>Neuropediatria</dd>
            <dt>Caminho</dt>
            <dd>Regulação municipal · GERCON</dd>
            <dt>Prioridade</dt>
            <dd>Rotina</dd>
            <dt>Motivo</dt>
            <dd style={{ lineHeight: 1.55 }}>Em avaliação psicológica por dificuldade de atenção relatada pela escola. Solicito avaliação neurológica para complementar a investigação.</dd>
            <dt>Vínculo</dt>
            <dd>
              <span className="mono">AV-2026-034</span> · avaliação em testagem
            </dd>
          </dl>
        </section>
        <aside className="card">
          <h2 className="card-title">Checagem</h2>
          <p className="card-sub" style={{ marginBottom: 16 }}>
            Marque o que conferiu.
          </p>
          <div className="checks">
            {itens.map((c, i) => (
              <label key={c} className={`check-card ${checks[i] ? 'on' : ''}`}>
                <input type="checkbox" checked={checks[i]} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} />
                <span>{c}</span>
              </label>
            ))}
          </div>
          <hr className="divider" />
          <button
            className="btn btn-primary btn-block"
            disabled={!checks.every(Boolean)}
            onClick={() => {
              atualizarEncaminhamento('EN-2026-131', { status: 'validado' })
              setToast('Encaminhamento validado. A recepção já pode enviar.')
              go('/encaminhamentos/envio')
            }}
          >
            <Check size={18} /> Validar e liberar envio
          </button>
          <button
            className="btn btn-outline btn-block"
            style={{ marginTop: 16 }}
            onClick={() => {
              atualizarEncaminhamento('EN-2026-131', { status: 'rascunho' })
              setToast('Devolvido a Tomás Ferreira para ajustes.')
              go('/encaminhamentos')
            }}
          >
            <Undo2 size={18} /> Devolver ao estagiário
          </button>
        </aside>
      </div>
    </>
  )
}

/* ---------- 11 Envio e retorno ---------- */
export function EncEnvio() {
  const { protocolo, setProtocolo, atualizarEncaminhamento, setToast } = useApp()
  const [valor, setValor] = useState('')
  const [erro, setErro] = useState('')
  const passos = [
    { t: 'Criado', d: 'Tomás Ferreira · Neuropediatria, rotina', q: '05/10 · 10:12', s: 'ok' },
    { t: 'Validado', d: 'Dra. Helena Prates conferiu destino e motivo', q: '05/10 · 11:20', s: 'ok' },
    { t: 'Enviado à regulação', d: protocolo ? `Protocolo ${protocolo} · Sônia Duarte` : 'Aguardando registro do protocolo', q: protocolo ? 'agora' : 'pendente', s: protocolo ? 'ok' : 'now' },
    { t: 'Agendado no destino', d: 'Alerta automático se passar de 30 dias', q: '—', s: protocolo ? 'now' : 'next' },
    { t: 'Retorno recebido', d: 'Contrarreferência do destino', q: '—', s: 'next' },
  ]
  function registrar() {
    if (!/^\d{4}-\d{7}$/.test(valor.trim())) {
      setErro('Use o formato ano, hífen e 7 números. Ex.: 2026-0458812.')
      return
    }
    setErro('')
    setProtocolo(valor.trim())
    atualizarEncaminhamento('EN-2026-131', { status: 'regulacao', tempo: '0 dias' })
    setToast(`Envio registrado com o protocolo ${valor.trim()}.`)
  }
  return (
    <>
      <PageHead
        back={VOLTAR}
        eyebrow="Fluxo 2 · Etapa 3 de 3"
        title="Envio e retorno"
        sub="A recepção registra cada passo fora do serviço. Sem retorno em 30 dias, o encaminhamento vira alerta."
      />
      <Paciente sigla="PN" nome="Pedro H. Nunes · 8 anos" meta={PEDRO_META}>
        <Tag>Consulta infantil</Tag>
        <ChipEnc status={protocolo ? 'regulacao' : 'validado'} />
      </Paciente>
      <div className="grid-half">
        <section className="card" style={{ paddingTop: 18 }}>
          <div className="section-head" style={{ marginBottom: 4 }}>
            <h2 className="section-title">Linha do tempo</h2>
          </div>
          <ol>
            {passos.map((p) => (
              <li key={p.t} className="tl-row">
                <span className={`tl-icon ${p.s}`} aria-hidden="true">
                  {p.s === 'ok' ? <Check size={17} /> : p.s === 'now' ? <Clock size={17} /> : <Circle size={14} />}
                </span>
                <div>
                  <p className="cell-strong">{p.t}</p>
                  <p className="small muted" style={{ fontSize: 13.5 }}>
                    {p.d}
                  </p>
                </div>
                <span className="small muted" style={{ fontFamily: p.q.includes('·') ? 'var(--font-body)' : undefined }}>
                  {p.q}
                </span>
              </li>
            ))}
          </ol>
        </section>
        <div className="stack">
          <section className="card">
            <CardHead icon={<ArrowRightToLine size={18} />} title="Registrar envio" sub="Depois de inserir no GERCON, anote o protocolo." />
            {protocolo ? (
              <p className="ok-line" style={{ fontSize: 15 }}>
                <CircleCheck size={18} /> Protocolo <span className="mono">{protocolo}</span> registrado por Sônia Duarte.
              </p>
            ) : (
              <>
                <div className="field">
                  <label className="field-label" htmlFor="protocolo">
                    Protocolo GERCON *
                  </label>
                  <input
                    id="protocolo"
                    className="input mono-input"
                    placeholder="Ex.: 2026-0458812"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    aria-invalid={!!erro}
                    aria-describedby="proto-hint"
                  />
                  <span id="proto-hint" className={erro ? 'erro' : 'hint'}>
                    {erro || 'Formato: ano, hífen e 7 números.'}
                  </span>
                </div>
                <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={registrar}>
                  <Check size={18} /> Registrar envio
                </button>
              </>
            )}
          </section>
          <div className="note">
            <Info size={16} />
            <span>O sistema não se conecta ao GERCON. A recepção copia o protocolo à mão e o histórico guarda quem registrou.</span>
          </div>
        </div>
      </div>
    </>
  )
}
