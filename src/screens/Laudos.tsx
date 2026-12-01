import { useState } from 'react'
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  FileText,
  FlaskConical,
  Info,
  Lock,
  MapPin,
  Pencil,
  Plus,
  RefreshCw,
  Undo2,
  User,
  ArrowLeftRight,
  Circle,
} from 'lucide-react'
import { go } from '../app/router'
import { useApp } from '../app/store'
import { CardHead, Chip, ChipAgenda, ChipEtapa, Etapas, I, PageHead, Paciente, Progresso, Select, Stat, Tag } from '../app/ui'
import type { Avaliacao } from '../app/data'

const LUCAS_META = 'AV-2026-031 · responsável Carla M. Rocha · (51) *****-4410'
const VOLTAR = { href: '/laudos', label: 'Voltar para avaliações' }

/* ---------- 01 Avaliações e laudos ---------- */
export function LaudosLista() {
  const { avaliacoes, perfil } = useApp()
  const [aba, setAba] = useState<'todas' | 'minhas' | 'revisao'>('todas')
  const conta = (f: (a: Avaliacao) => boolean) => avaliacoes.filter(f).length
  const lista = avaliacoes.filter((a) =>
    aba === 'minhas' ? a.responsavel === 'Júlia Moraes' : aba === 'revisao' ? a.etapa === 'revisao' || a.etapa === 'ajustes' : true,
  )

  function abrir(a: Avaliacao) {
    if (a.id === 'AV-2026-031') {
      const rota: Record<string, string> = {
        solicitada: '/laudos/planejar',
        testagem: '/laudos/sessoes',
        redacao: '/laudos/redigir',
        revisao: perfil === 'preceptora' ? '/laudos/revisar' : '/laudos/redigir',
        ajustes: '/laudos/redigir',
        aprovado: '/laudos/devolutiva',
        entregue: '/laudos/revisar',
      }
      go(rota[a.etapa])
    } else if (a.etapa === 'revisao' || a.etapa === 'entregue') go('/laudos/revisar')
    else if (a.etapa === 'testagem') go('/laudos/sessoes')
    else go('/laudos/redigir')
  }

  return (
    <>
      <PageHead
        eyebrow="Fluxo 1 · Laudos e testagens"
        title="Avaliações e laudos"
        sub="Cada avaliação segue as etapas da Resolução CFP nº 06/2019: planejar, testar, redigir, revisar e entregar na devolutiva."
        action={
          <a className="btn btn-primary" href="#/laudos/planejar">
            <Plus size={18} /> Nova avaliação
          </a>
        }
      />
      <div className="stats">
        <Stat icon={<Circle {...I} />} label="Solicitadas" value={conta((a) => a.etapa === 'solicitada')} cap="aguardam plano" cor="c-text" />
        <Stat icon={<FlaskConical {...I} />} label="Em testagem" value={conta((a) => a.etapa === 'testagem')} cap="sessões em andamento" />
        <Stat icon={<FileText {...I} />} label="Em redação" value={conta((a) => a.etapa === 'redacao')} cap="com o estagiário" />
        <Stat icon={<Pencil {...I} />} label="Revisão ou ajustes" value={conta((a) => a.etapa === 'revisao' || a.etapa === 'ajustes')} cap="com a preceptora" cor="c-orange" destaque />
      </div>
      <section className="card">
        <div className="row-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div className="seg" role="group" aria-label="Filtrar avaliações">
            {(
              [
                ['todas', 'Todas'],
                ['minhas', 'Minhas'],
                ['revisao', 'Revisão e ajustes'],
              ] as const
            ).map(([id, l]) => (
              <button key={id} aria-pressed={aba === id} onClick={() => setAba(id)}>
                {l}
              </button>
            ))}
          </div>
          <span className="small muted">{lista.length} avaliações · ordenadas por prazo</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th style={{ width: 200 }}>Paciente</th>
              <th>Documento</th>
              <th>Responsável</th>
              <th>Etapa</th>
              <th>Prazo</th>
              <th>
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.map((a) => {
              const urgente = a.etapa === 'revisao'
              const cls = a.etapa === 'solicitada' ? 'row-blue' : urgente ? 'row-orange' : ''
              return (
                <tr key={a.id} className={cls}>
                  <td>
                    <p className="cell-strong">{a.paciente}</p>
                    <p className="cell-code">
                      {a.id} · {a.idade}
                    </p>
                  </td>
                  <td>{a.documento}</td>
                  <td>{a.responsavel}</td>
                  <td>
                    <Etapas etapa={a.etapa} />
                    <ChipEtapa etapa={a.etapa} />
                  </td>
                  <td className={`nowrap ${urgente ? 'c-orange' : ''}`}>{a.prazo}</td>
                  <td className="td-actions">
                    {a.etapa === 'solicitada' ? (
                      <button className="btn btn-primary" onClick={() => abrir(a)}>
                        Planejar avaliação <ArrowRight size={18} />
                      </button>
                    ) : (
                      <button className="btn btn-neutral" onClick={() => abrir(a)}>
                        Ver avaliação<span className="sr-only"> de {a.paciente}</span>
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </section>
    </>
  )
}

/* ---------- 02 Planejar avaliação ---------- */
const TESTES = [
  { nome: 'WISC-IV', desc: 'Escala Wechsler de Inteligência para Crianças · 6 a 16 anos' },
  { nome: 'Figuras Complexas de Rey', desc: 'Memória e percepção visual · 5 a 88 anos' },
  { nome: 'BPA-2', desc: 'Bateria Psicológica para Avaliação da Atenção · 6 a 94 anos' },
  { nome: 'HTP', desc: 'Casa-Árvore-Pessoa · a partir de 8 anos' },
  { nome: 'WASI', desc: 'Escala Wechsler Abreviada de Inteligência · 6 a 89 anos' },
]

export function Planejar() {
  const { instrumentos, setInstrumentos, atualizarAvaliacao, setToast } = useApp()
  const [quem, setQuem] = useState('Escola · E.M.E.F. Porto Novo')
  const [doc, setDoc] = useState('Laudo psicológico')
  const [pergunta, setPergunta] = useState(
    'A escola relata dificuldade para acompanhar leitura e cálculo no 4º ano. Avaliar funcionamento cognitivo e indicar apoios pedagógicos.',
  )
  const [s1, setS1] = useState('07/10/2026 · 14:00')
  const [s2, setS2] = useState('09/10/2026 · 14:00')
  const [s3, setS3] = useState('14/10/2026 · 14:00')
  const [prazo, setPrazo] = useState('04/11/2026')
  const [erro, setErro] = useState('')

  const curtos = instrumentos.map((n) => (n === 'Figuras Complexas de Rey' ? 'Figuras de Rey' : n))
  const docCurto = doc === 'Laudo psicológico' ? 'Laudo psicológico para a escola' : `${doc} para a escola`

  function toggle(n: string) {
    setInstrumentos(instrumentos.includes(n) ? instrumentos.filter((x) => x !== n) : [...instrumentos, n])
  }
  function salvar() {
    if (!pergunta.trim() || instrumentos.length === 0) {
      setErro(!pergunta.trim() ? 'Escreva a pergunta da avaliação.' : 'Escolha ao menos um instrumento.')
      return
    }
    setErro('')
    atualizarAvaliacao('AV-2026-031', { etapa: 'testagem' })
    setToast('Plano salvo. As 3 sessões entraram na agenda e o lembrete foi programado.')
    go('/laudos/sessoes')
  }

  return (
    <>
      <PageHead
        back={VOLTAR}
        eyebrow="Fluxo 1 · Etapa 1 de 5"
        title="Planejar avaliação"
        sub="Defina o documento que será entregue, os instrumentos e as sessões. O plano fica visível para a preceptora."
      />
      <Paciente sigla="LR" nome="Lucas M. Rocha · 9 anos" meta={LUCAS_META}>
        <Tag>Avaliação infantil</Tag>
        <ChipEtapa etapa="solicitada" />
      </Paciente>
      <div className="grid-main">
        <div className="stack">
          <section className="card">
            <CardHead icon={<FileText size={18} />} title="Demanda e documento" sub="Quem pediu, para quê e o que será entregue." />
            <div className="form-grid">
              <Select id="quem" label="Quem solicitou" required value={quem} onChange={setQuem} options={['Escola · E.M.E.F. Porto Novo', 'Médico de família', 'Própria família', 'Justiça']} />
              <div className="field">
                <Select id="doc" label="Documento a entregar" required value={doc} onChange={setDoc} options={['Laudo psicológico', 'Relatório psicológico', 'Declaração', 'Parecer psicológico']} />
                <span className="hint">Tipos previstos na Resolução CFP nº 06/2019.</span>
              </div>
              <div className="field span-2">
                <label className="field-label" htmlFor="pergunta">
                  Pergunta da avaliação *
                </label>
                <textarea id="pergunta" className="textarea" value={pergunta} onChange={(e) => setPergunta(e.target.value)} />
                <span className="hint">Escreva a pergunta que o documento vai responder. Detalhes clínicos ficam no prontuário.</span>
              </div>
            </div>
          </section>
          <section className="card">
            <CardHead icon={<FlaskConical size={18} />} title="Instrumentos" sub="Lista do serviço filtrada pela idade do paciente." />
            <div className="note" style={{ marginBottom: 14 }}>
              <Info size={16} />
              <span>
                Confira a situação de cada teste no <strong>SATEPSI</strong> antes de aplicar. Só testes com parecer favorável podem embasar o laudo.
              </span>
            </div>
            <div className="checks">
              {TESTES.map((t) => {
                const on = instrumentos.includes(t.nome)
                return (
                  <label key={t.nome} className={`check-card ${on ? 'on' : ''}`}>
                    <input type="checkbox" checked={on} onChange={() => toggle(t.nome)} />
                    <span>
                      <span className="cc-title" style={{ display: 'block' }}>
                        {t.nome}
                      </span>
                      <span className="cc-sub" style={{ display: 'block' }}>
                        {t.desc}
                      </span>
                    </span>
                  </label>
                )
              })}
            </div>
          </section>
          <section className="card">
            <CardHead icon={<CalendarDays size={18} />} title="Sessões" sub="As datas entram na agenda e geram lembrete para o responsável." />
            <div className="form-grid">
              <div className="field">
                <label className="field-label" htmlFor="s1">Sessão 1 · Entrevista com responsável</label>
                <input id="s1" className="input" value={s1} onChange={(e) => setS1(e.target.value)} />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="s2">Sessão 2 · WISC-IV (parte 1)</label>
                <input id="s2" className="input" value={s2} onChange={(e) => setS2(e.target.value)} />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="s3">Sessão 3 · WISC-IV (parte 2) e Rey</label>
                <input id="s3" className="input" value={s3} onChange={(e) => setS3(e.target.value)} />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="prazo">Prazo de entrega *</label>
                <input id="prazo" className="input" value={prazo} onChange={(e) => setPrazo(e.target.value)} />
                <span className="hint">30 dias após a solicitação, regra do serviço.</span>
              </div>
            </div>
          </section>
        </div>
        <aside className="card">
          <CardHead icon={<CircleCheck size={18} />} title="Conferência" sub="Antes de salvar." />
          <dl className="dl">
            <dt>Documento</dt>
            <dd>{docCurto}</dd>
            <dt>Testes</dt>
            <dd>{curtos.join(', ') || '—'}</dd>
            <dt>Sessões</dt>
            <dd>3, de 07/10 a 14/10</dd>
            <dt>Responsável</dt>
            <dd>Júlia Moraes · Estagiária</dd>
            <dt>Supervisão</dt>
            <dd>Dra. Helena Prates</dd>
          </dl>
          <hr className="divider" />
          {erro && (
            <p className="erro" role="alert" style={{ marginBottom: 10 }}>
              {erro}
            </p>
          )}
          <button className="btn btn-primary btn-block" onClick={salvar}>
            <Check size={18} /> Salvar plano e agendar
          </button>
        </aside>
      </div>
    </>
  )
}

/* ---------- 03 Sessões de testagem ---------- */
const SESSOES = [
  { data: '07/10 · 14:00', titulo: 'Sessão 1 · Entrevista com responsável', tag: 'Anamnese', status: 'confirmada' as const },
  { data: '09/10 · 14:00', titulo: 'Sessão 2 · WISC-IV (parte 1)', tag: 'WISC-IV · subtestes 1 a 8', status: 'confirmada' as const },
  { data: '14/10 · 14:00', titulo: 'Sessão 3 · WISC-IV (parte 2) e Rey', tag: 'WISC-IV · subtestes 9 a 15 · Figuras de Rey', status: 'lembrete' as const },
]

export function Sessoes() {
  const { sessoes, setSessoes, atualizarAvaliacao, avaliacoes, setToast } = useApp()
  const feitas = sessoes.filter((s) => s.registrada).length
  const etapa = avaliacoes.find((a) => a.id === 'AV-2026-031')?.etapa
  const nomes = ['Anamnese', 'WISC-IV', 'Figuras de Rey']

  function presenca(i: number, p: 'compareceu' | 'faltou') {
    setSessoes(sessoes.map((s, j) => (j === i ? { ...s, presenca: p } : s)))
  }
  function registrar(i: number) {
    setSessoes(sessoes.map((s, j) => (j === i ? { ...s, registrada: true } : s)))
    setToast(sessoes[i].presenca === 'faltou' ? 'Falta registrada. A recepção vai remarcar.' : `Aplicação da sessão ${i + 1} registrada.`)
  }

  return (
    <>
      <PageHead
        back={VOLTAR}
        eyebrow="Fluxo 1 · Etapa 2 de 5"
        title="Sessões de testagem"
        sub="Registre a presença e o que foi aplicado em cada sessão. Respostas e protocolos ficam no arquivo físico do serviço."
      />
      <Paciente sigla="LR" nome="Lucas M. Rocha · 9 anos" meta={LUCAS_META}>
        <Tag>Avaliação infantil</Tag>
        <ChipEtapa etapa={etapa === 'solicitada' ? 'testagem' : (etapa ?? 'testagem')} />
      </Paciente>
      <div className="grid-main">
        <section className="card" style={{ paddingTop: 18 }}>
          <div className="section-head">
            <h2 className="section-title">Sessões do plano</h2>
            <span className="small muted">{feitas} de 3 registradas</span>
          </div>
          {SESSOES.map((s, i) => {
            const st = sessoes[i]
            return (
              <div key={s.data} className="sess-row">
                <span className="sess-date">{s.data}</span>
                <div>
                  <p className="sess-title">{s.titulo}</p>
                  <div className="meta-line">
                    <Tag>{s.tag}</Tag>
                    <span>
                      <MapPin {...I} /> Sala 3
                    </span>
                  </div>
                  {st.registrada ? (
                    <p className="ok-line">
                      <CircleCheck size={16} />
                      {st.presenca === 'faltou' ? 'Falta registrada por Júlia Moraes' : 'Aplicação registrada por Júlia Moraes'}
                    </p>
                  ) : (
                    <div className="presence">
                      Presença:
                      <div className="seg" role="radiogroup" aria-label={`Presença na sessão ${i + 1}`}>
                        <button role="radio" aria-checked={st.presenca === 'compareceu'} onClick={() => presenca(i, 'compareceu')}>
                          Compareceu
                        </button>
                        <button role="radio" aria-checked={st.presenca === 'faltou'} onClick={() => presenca(i, 'faltou')}>
                          Não compareceu
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="sess-side">
                  <ChipAgenda status={s.status} />
                  {!st.registrada && (
                    <button className={`btn ${st.presenca ? 'btn-primary' : 'btn-soft'}`} disabled={!st.presenca} onClick={() => registrar(i)}>
                      Registrar
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </section>
        <div className="stack">
          <aside className="card">
            <CardHead icon={<FlaskConical size={18} />} title="Progresso" sub="Instrumentos do plano" />
            <Progresso valor={feitas} total={3} />
            <ul style={{ margin: '14px 0 0 18px', fontSize: 14, lineHeight: 1.75 }}>
              {nomes.map((n, i) => (
                <li key={n}>
                  {n}
                  {sessoes[i].registrada ? ' · feita' : ''}
                </li>
              ))}
            </ul>
            <hr className="divider" />
            <button
              className="btn btn-primary btn-block"
              disabled={feitas < 3}
              onClick={() => {
                atualizarAvaliacao('AV-2026-031', { etapa: 'redacao' })
                go('/laudos/redigir')
              }}
            >
              <FileText size={18} /> Iniciar redação do laudo
            </button>
            <p className="small muted" style={{ marginTop: 10 }}>
              {feitas < 3 ? 'Libera quando as 3 sessões estiverem registradas.' : 'Todas as sessões registradas.'}
            </p>
          </aside>
          <div className="note">
            <Lock size={16} />
            <span>Não digite escores nem respostas aqui. O sistema guarda só data, presença e instrumento aplicado.</span>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------- 04 Redigir laudo ---------- */
const SECOES = [
  { t: 'Identificação', d: 'Quem é o paciente, quem pediu e para qual finalidade.' },
  { t: 'Descrição da demanda', d: 'O motivo do pedido, nas palavras de quem solicitou.' },
  { t: 'Procedimento', d: 'Sessões, pessoas ouvidas e instrumentos usados.' },
  { t: 'Análise', d: 'Integração dos dados da entrevista, observação e testes.' },
  { t: 'Conclusão', d: 'Responda à pergunta da avaliação e indique encaminhamentos.' },
  { t: 'Referências', d: 'Normas e manuais citados.' },
]
const TEXTO_CONCLUSAO =
  'Os resultados indicam desempenho intelectual global na média para a idade, com desempenho abaixo do esperado em memória operacional. O quadro é compatível com as dificuldades relatadas pela escola. Recomenda-se acompanhamento psicopedagógico e reavaliação em 12 meses.'

export function Redigir() {
  const { secoesProntas, setSecoesProntas, atualizarAvaliacao, setToast } = useApp()
  const [atual, setAtual] = useState(4)
  const [texto, setTexto] = useState<string[]>(['', '', '', '', TEXTO_CONCLUSAO, ''])
  const [checks, setChecks] = useState([true, true, true])
  const prontas = secoesProntas.filter(Boolean).length
  const faltando = SECOES.filter((_, i) => !secoesProntas[i]).map((s) => s.t)
  const podeEnviar = prontas === 6 && checks.every(Boolean)

  return (
    <>
      <PageHead
        back={VOLTAR}
        eyebrow="Fluxo 1 · Etapa 3 de 5"
        title="Redigir laudo"
        sub="Estrutura obrigatória do laudo psicológico. Marque cada seção como pronta para enviar à preceptora."
      />
      <Paciente sigla="LR" nome="Lucas M. Rocha · 9 anos" meta={LUCAS_META}>
        <Tag>Avaliação infantil</Tag>
        <ChipEtapa etapa="redacao" />
      </Paciente>
      <div className="grid-3col">
        <nav className="card" aria-label="Seções do laudo">
          <ol className="sec-list">
            {SECOES.map((s, i) => (
              <li key={s.t}>
                <button aria-current={atual === i} onClick={() => setAtual(i)}>
                  <span className="sec-num">{i + 1}</span>
                  <span>{s.t}</span>
                  {secoesProntas[i] ? (
                    <CircleCheck size={18} className="c-green" aria-label="pronta" />
                  ) : (
                    <Clock size={18} className="c-orange" aria-label="pendente" />
                  )}
                </button>
              </li>
            ))}
          </ol>
          <hr className="divider" />
          <p className="small muted" style={{ marginBottom: 10 }}>
            {prontas} de 6 seções prontas
          </p>
          <Progresso valor={prontas} total={6} />
        </nav>
        <section className="card">
          <CardHead icon={<FileText size={18} />} title={`${atual + 1}. ${SECOES[atual].t}`} sub={SECOES[atual].d} />
          <div className="field">
            <label className="field-label" htmlFor="texto-secao">
              Texto da seção
            </label>
            <textarea
              id="texto-secao"
              className="textarea"
              style={{ minHeight: 220 }}
              value={texto[atual]}
              placeholder={secoesProntas[atual] ? 'Seção já marcada como pronta.' : ''}
              onChange={(e) => setTexto(texto.map((t, i) => (i === atual ? e.target.value : t)))}
            />
            <span className="hint">Use linguagem que a escola e a família entendam. Evite termos técnicos sem explicação.</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
            <button
              className="btn btn-outline"
              onClick={() => {
                setSecoesProntas(secoesProntas.map((p, i) => (i === atual ? !p : p)))
              }}
            >
              {secoesProntas[atual] ? (
                <>
                  <Undo2 size={18} /> Reabrir seção
                </>
              ) : (
                <>
                  <Check size={18} /> Marcar seção como pronta
                </>
              )}
            </button>
          </div>
        </section>
        <aside className="card">
          <h2 className="card-title" style={{ marginBottom: 14 }}>
            Antes de enviar
          </h2>
          <div className="checks">
            {['Responde à pergunta da avaliação', 'Sem informação além da finalidade', 'Linguagem acessível ao destinatário'].map((c, i) => (
              <label key={c} className={`check-card ${checks[i] ? 'on' : ''}`} style={{ fontSize: 14 }}>
                <input type="checkbox" checked={checks[i]} onChange={() => setChecks(checks.map((v, j) => (j === i ? !v : v)))} />
                <span>{c}</span>
              </label>
            ))}
          </div>
          <hr className="divider" />
          <button
            className="btn btn-primary btn-block"
            disabled={!podeEnviar}
            onClick={() => {
              atualizarAvaliacao('AV-2026-031', { etapa: 'revisao' })
              setToast('Laudo enviado para revisão da Dra. Helena Prates.')
              go('/laudos')
            }}
          >
            <Pencil size={18} /> Enviar para revisão
          </button>
          <p className="small muted" style={{ marginTop: 10 }}>
            {faltando.length ? `Falta: ${faltando.join(', ')}.` : checks.every(Boolean) ? 'Tudo pronto para enviar.' : 'Marque a checagem acima.'}
          </p>
        </aside>
      </div>
    </>
  )
}

/* ---------- 05 Revisar laudo ---------- */
export function Revisar() {
  const { atualizarAvaliacao, setToast, avaliacoes } = useApp()
  const etapa = avaliacoes.find((a) => a.id === 'AV-2026-031')?.etapa
  const [confirmar, setConfirmar] = useState(false)
  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 1 · Etapa 4 de 5" title="Revisar laudo" sub="Leia, comente e decida. Só a preceptora assina; a estagiária vê os comentários na hora." />
      <Paciente sigla="LR" nome="Lucas M. Rocha · 9 anos" meta={LUCAS_META}>
        <Tag>Avaliação infantil</Tag>
        <ChipEtapa etapa={etapa === 'aprovado' || etapa === 'entregue' ? etapa : 'revisao'} />
        <span className="pill-soft">
          <Clock size={15} style={{ marginRight: 6 }} /> enviado hoje 11:42 por Júlia Moraes
        </span>
      </Paciente>
      <div className="grid-main" style={{ gridTemplateColumns: '767px 1fr' }}>
        <article className="doc" aria-label="Laudo psicológico de Lucas M. Rocha">
          <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 12, borderBottom: '3px solid var(--text)' }}>
            <div>
              <p className="mono small muted" style={{ letterSpacing: '0.08em' }}>
                LAUDO PSICOLÓGICO
              </p>
              <p className="display" style={{ fontSize: 26 }}>
                Lucas M. Rocha
              </p>
            </div>
            <p className="mono small muted" style={{ textAlign: 'right', lineHeight: 1.6 }}>
              AV-2026-031
              <br />
              Serviço-escola de Psicologia · CSCF
            </p>
          </div>
          <h3>1. Identificação</h3>
          <p>
            Lucas M. Rocha, 9 anos. Solicitante: E.M.E.F. Porto Novo. Finalidade: orientar apoios pedagógicos. Autora: Júlia Moraes, estagiária, sob supervisão de Dra. Helena Prates (CRP 07/12345).
          </p>
          <h3>2. Descrição da demanda</h3>
          <p>A escola relata dificuldade para acompanhar leitura e cálculo no 4º ano. A responsável confirma a queixa e informa bom convívio com colegas.</p>
          <h3>3. Procedimento</h3>
          <p>Três sessões entre 07/10 e 14/10/2026: entrevista com a responsável, Escala Wechsler de Inteligência para Crianças (WISC-IV) e Figuras Complexas de Rey.</p>
          <h3>4. Análise</h3>
          <p>Os resultados foram interpretados com base nas normas brasileiras dos instrumentos, integrando entrevista, observação e testes.</p>
          <h3>5. Conclusão</h3>
          <p>
            <span className="mark">Os resultados indicam desempenho intelectual global na média para a idade, com desempenho abaixo do esperado em memória operacional.</span> O quadro é compatível com as dificuldades relatadas pela escola. Recomenda-se acompanhamento psicopedagógico e reavaliação em 12 meses.
          </p>
          <h3>6. Referências</h3>
          <p>Conselho Federal de Psicologia. Resolução CFP nº 06/2019. Manuais técnicos do WISC-IV e das Figuras Complexas de Rey.</p>
        </article>
        <div className="stack">
          <div className="comment">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <strong style={{ fontSize: 14 }}>Comentário · Conclusão</strong>
              <span className="small muted">hoje 12:05</span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.55 }}>Troque “na média” por “dentro do esperado para a idade”. A escola lê o laudo e “média” confunde com nota.</p>
            <p className="small muted" style={{ marginTop: 10 }}>
              Dra. Helena Prates
            </p>
          </div>
          <section className="card">
            <CardHead icon={<Pencil size={18} />} title="Sua decisão" sub="1 comentário aberto" />
            <button className="btn btn-primary btn-block" onClick={() => setConfirmar(true)}>
              <Pencil size={18} /> Aprovar e assinar
            </button>
            <button
              className="btn btn-outline btn-block"
              style={{ marginTop: 16 }}
              onClick={() => {
                atualizarAvaliacao('AV-2026-031', { etapa: 'ajustes' })
                setToast('Laudo devolvido para Júlia Moraes com 1 comentário.')
                go('/laudos')
              }}
            >
              <Undo2 size={18} /> Devolver com ajustes
            </button>
          </section>
          <div className="note">
            <Lock size={16} />
            <span>O laudo não sai do sistema por e-mail. É entregue impresso na entrevista devolutiva.</span>
          </div>
        </div>
      </div>
      {confirmar && (
        <div className="overlay" role="dialog" aria-modal="true" aria-labelledby="assinar-t">
          <div className="dialog">
            <h2 id="assinar-t" className="card-title" style={{ marginBottom: 8 }}>
              Aprovar e assinar o laudo?
            </h2>
            <p className="muted" style={{ marginBottom: 18 }}>
              Ainda há 1 comentário aberto na Conclusão. Depois de assinado, o laudo vai para a recepção agendar a devolutiva.
            </p>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
              <button className="btn btn-neutral" autoFocus onClick={() => setConfirmar(false)}>
                Cancelar
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  atualizarAvaliacao('AV-2026-031', { etapa: 'aprovado' })
                  setToast('Laudo aprovado e assinado. A recepção já pode agendar a devolutiva.')
                  setConfirmar(false)
                  go('/laudos/devolutiva')
                }}
              >
                <Check size={18} /> Aprovar e assinar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/* ---------- 06 Agendar devolutiva ---------- */
const SLOTS = ['Qua 14/10 · 10:00', 'Qui 15/10 · 14:30', 'Sex 16/10 · 09:00']
const DIAS: Record<string, string> = { 'Qua 14/10 · 10:00': 'Qua 14/10, às 10:00', 'Qui 15/10 · 14:30': 'Qui 15/10, às 14:30', 'Sex 16/10 · 09:00': 'Sex 16/10, às 09:00' }

export function Devolutiva() {
  const { devolutiva, setDevolutiva, setToast } = useApp()
  const [local, setLocal] = useState('Clínica da Família · Sala 4')
  const [dur, setDur] = useState('50 minutos')
  const sala = local.split('· ')[1]
  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 1 · Etapa 5 de 5" title="Agendar devolutiva" sub="O laudo foi aprovado. Marque a entrevista devolutiva com a família, a estagiária e a preceptora." />
      <Paciente sigla="LR" nome="Lucas M. Rocha · 9 anos" meta={LUCAS_META}>
        <Tag>Avaliação infantil</Tag>
        <ChipEtapa etapa="aprovado" />
      </Paciente>
      <div className="success-banner" role="status">
        <CircleCheck size={18} />
        <span>
          <strong>Laudo aprovado e assinado</strong> por Dra. Helena Prates hoje às 12:31. Status mudou para “Aprovado · agendar devolutiva”.
        </span>
      </div>
      <div className="grid-half">
        <section className="card">
          <CardHead icon={<CalendarDays size={18} />} title="Horário" sub={`Horários em que Júlia, a preceptora e a ${sala} estão livres.`} />
          <div className="seg" role="radiogroup" aria-label="Horário da devolutiva" style={{ marginBottom: 22 }}>
            {SLOTS.map((s) => (
              <button key={s} role="radio" aria-checked={devolutiva.slot === s} onClick={() => setDevolutiva({ ...devolutiva, slot: s })} className="mono-btn">
                {s}
              </button>
            ))}
          </div>
          <div className="form-grid">
            <Select id="local" label="Local" value={local} onChange={setLocal} options={['Clínica da Família · Sala 4', 'Clínica da Família · Sala 2', 'Clínica da Família · Sala 3']} />
            <Select id="dur" label="Duração" value={dur} onChange={setDur} options={['50 minutos', '30 minutos', '80 minutos']} />
          </div>
          <p className="field-label" style={{ margin: '22px 0 8px' }}>
            Participantes
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Carla M. Rocha · responsável', 'Júlia Moraes · estagiária', 'Dra. Helena Prates · preceptora'].map((p) => (
              <span key={p} className="pill-soft">
                <User size={15} style={{ marginRight: 6 }} /> {p}
              </span>
            ))}
          </div>
        </section>
        <section className="card">
          <CardHead icon={<Bell size={18} />} title="Lembrete para a família" sub="Enviado pela Central de Lembretes" />
          <div className="note" style={{ display: 'block', fontSize: 14.5, lineHeight: 1.65, color: 'var(--text)' }}>
            Olá, Carla. A devolutiva da avaliação de Lucas está marcada para <strong>{DIAS[devolutiva.slot]}</strong>, na Clínica da Família · {sala}. Nela você recebe o laudo impresso. Confirme pelo link:{' '}
            <a className="mono" style={{ color: 'var(--link)' }} href="#/familia">
              cscf.ufcspa.edu.br/c/A031
            </a>
          </div>
          <p className="small muted" style={{ margin: '10px 0 14px' }}>
            Para (51) *****-4410 · número mascarado
          </p>
          <hr className="divider" style={{ marginTop: 0 }} />
          {devolutiva.agendada ? (
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'space-between' }}>
              <Chip cor="blue" icon={<Bell size={13} />}>
                Lembrete enviado
              </Chip>
              <a className="btn btn-outline" href="#/familia">
                Ver o que a família vê
              </a>
            </div>
          ) : (
            <button
              className="btn btn-primary btn-block"
              onClick={() => {
                setDevolutiva({ ...devolutiva, agendada: true })
                setToast(`Devolutiva agendada para ${DIAS[devolutiva.slot]}. Lembrete enviado.`)
              }}
            >
              <Bell size={18} /> Agendar e enviar lembrete
            </button>
          )}
        </section>
      </div>
    </>
  )
}

/* ---------- 07 Tela da família ---------- */
export function Familia() {
  const { devolutiva, respostaFamilia, setRespostaFamilia, setToast } = useApp()
  const [dia, hora] = devolutiva.slot.split(' · ')
  const extenso: Record<string, string> = { 'Qua 14/10': 'Quarta, 14 de outubro', 'Qui 15/10': 'Quinta, 15 de outubro', 'Sex 16/10': 'Sexta, 16 de outubro' }
  const resp = respostaFamilia
  return (
    <>
      <PageHead
        eyebrow="Visão do paciente · Link do lembrete"
        title="Tela da família"
        sub="O que a família vê ao abrir o link do lembrete, no celular ou no computador. Uma consulta e três escolhas, em letra de 18 px e botões de 52 px."
      />
      <div style={{ display: 'grid', gridTemplateColumns: '484px 1fr', gap: 32, alignItems: 'start' }}>
        <section className="card" style={{ padding: 28 }} aria-labelledby="familia-dia">
          <div className="ticket">
            <div>
              <p className="display" style={{ fontSize: 36, lineHeight: 1 }}>
                A031
              </p>
              <p className="mono" style={{ fontSize: 10, letterSpacing: '0.1em', marginTop: 6 }}>
                SENHA
              </p>
            </div>
            <div style={{ padding: '14px 16px' }}>
              <p className="display" style={{ fontSize: 18 }}>
                Devolutiva
              </p>
              <p style={{ fontSize: 14 }}>Serviço-escola de Psicologia</p>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="mono small muted" style={{ letterSpacing: '0.08em' }}>
              PACIENTE
            </span>
            <ChipAgenda status={resp} />
          </div>
          <p id="familia-dia" style={{ fontSize: 21, fontWeight: 600, marginTop: 14 }}>
            {extenso[dia]}
          </p>
          <p className="big-time">{hora}</p>
          <Tag>Psicologia · devolutiva</Tag>
          <p className="family-line">
            <MapPin size={20} /> Clínica da Família · Sala 4
          </p>
          <p className="family-line">
            <User size={20} /> Avaliação de Lucas, com Júlia Moraes e Dra. Helena Prates
          </p>
          <p className="family-line">
            <Info size={20} /> Você recebe o laudo nesta consulta. Traga um documento com foto.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 26 }}>
            <button
              className="btn btn-primary btn-xl"
              aria-pressed={resp === 'confirmada'}
              onClick={() => {
                setRespostaFamilia('confirmada')
                setToast('Presença confirmada. A agenda da recepção já mudou.')
              }}
            >
              <Check size={20} /> {resp === 'confirmada' ? 'Presença confirmada' : 'Confirmar presença'}
            </button>
            <button
              className="btn btn-outline btn-xl"
              onClick={() => {
                setRespostaFamilia('remarcacao')
                setToast('Pedido de remarcação enviado à recepção.')
              }}
            >
              <ArrowLeftRight size={20} /> Preciso remarcar
            </button>
            <button
              className="link-btn link-danger"
              style={{ alignSelf: 'center', marginTop: 10, fontSize: 17 }}
              onClick={() => {
                setRespostaFamilia('cancelada')
                setToast('Consulta cancelada. A recepção foi avisada.')
              }}
            >
              Cancelar consulta
            </button>
          </div>
        </section>
        <div className="stack">
          <section className="card">
            <CardHead icon={<RefreshCw size={18} />} title="O que a recepção vê" sub="A resposta muda a agenda na hora." />
            <div className="agenda-row" style={{ gridTemplateColumns: '80px 1fr auto', borderBottom: 0 }}>
              <span className="agenda-time">{hora}</span>
              <div>
                <p className="agenda-name">Lucas M. Rocha</p>
                <div className="meta-line">
                  <Tag>Devolutiva</Tag>
                  <span>
                    <MapPin {...I} /> Sala 4
                  </span>
                </div>
              </div>
              <ChipAgenda status={resp} />
            </div>
          </section>
          <div className="note">
            <Lock size={16} />
            <span>
              <strong>Sem conta de paciente.</strong> O link do lembrete abre só esta consulta, expira depois do horário e não mostra dados de outras pessoas.
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
