import { useEffect, useMemo, useRef, useState } from 'react'
import type { ChangeEvent, KeyboardEvent as ReactKeyboardEvent, ReactNode } from 'react'
import {
  ESTAGIARIO_ATUAL,
  SUPERVISORA,
  alertasIniciais,
  estagiarios,
  eventosIniciais,
  fmtData,
  pacientesIniciais,
} from './data'
import type { Alerta, Evento, NivelAlerta, Paciente, Perfil, StatusRegistro } from './data'
import { Icon } from './Icon'

type View = 'painel' | 'pacientes' | 'prontuario' | 'testagens' | 'agenda' | 'alertas' | 'supervisao'

const HOJE = '2026-11-16'

const statusLabel: Record<string, string> = {
  rascunho: 'Rascunho',
  aguardando: 'Aguard. supervisão',
  validado: 'Validado',
  falta: 'Falta',
  concluida: 'Concluída',
  pendente: 'Correção pendente',
}

const nivelLabel: Record<NivelAlerta, string> = {
  critico: 'Crítico',
  atencao: 'Atenção',
  informativo: 'Informativo',
}

function Chip({ kind, children }: { kind: string; children: ReactNode }) {
  return <span className={`chip chip-${kind}`}>{children}</span>
}

function NivelIcon({ nivel }: { nivel: NivelAlerta }) {
  const name = nivel === 'informativo' ? 'info' : nivel === 'critico' ? 'alertas' : 'exclama'
  return (
    <span className={`nivel-icon nivel-${nivel}`}>
      <Icon name={name} size={16} />
    </span>
  )
}

/* ---------- Diálogo acessível (foco preso, Esc opcional) ---------- */
function Dialog({
  title,
  onClose,
  children,
  closeOnEsc = true,
  tone,
}: {
  title: string
  onClose?: () => void
  children: ReactNode
  closeOnEsc?: boolean
  tone?: 'critico'
}) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const el = ref.current
    const focusables = () =>
      Array.from(
        el?.querySelectorAll<HTMLElement>('button:not([disabled]), input, select, textarea, [href]') ?? [],
      )
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closeOnEsc && closeRef.current) closeRef.current()
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      prev?.focus()
    }
  }, [closeOnEsc])
  return (
    <div className="overlay">
      <div
        ref={ref}
        className={`dialog ${tone === 'critico' ? 'dialog-critico' : ''}`}
        role={tone === 'critico' ? 'alertdialog' : 'dialog'}
        aria-modal="true"
        aria-labelledby="dialog-title"
      >
        <h2 id="dialog-title" className="dialog-title">
          {tone === 'critico' && <Icon name="alertas" size={18} />} {title}
        </h2>
        {children}
      </div>
    </div>
  )
}

export default function App() {
  const [perfil, setPerfil] = useState<Perfil>('estagiario')
  const [view, setView] = useState<View>('painel')
  const [pacientes] = useState<Paciente[]>(pacientesIniciais)
  const [eventos, setEventos] = useState<Evento[]>(eventosIniciais)
  const [alertas, setAlertas] = useState<Alerta[]>(alertasIniciais)
  const [pacienteSel, setPacienteSel] = useState<string>('ls')
  const [eventoSel, setEventoSel] = useState<string | null>('e6')
  const [toast, setToast] = useState('')
  const [modalCritico, setModalCritico] = useState<Alerta | null>(null)
  const mainRef = useRef<HTMLElement>(null)

  const usuario = perfil === 'estagiario' ? ESTAGIARIO_ATUAL : SUPERVISORA

  const alertasVisiveis = useMemo(
    () => alertas.filter((a) => !a.resolvido && (perfil === 'supervisor' || a.estagiario === ESTAGIARIO_ATUAL)),
    [alertas, perfil],
  )
  const naoLidos = alertasVisiveis.filter((a) => !a.lido).length

  // Ao entrar no sistema, um alerta crítico não lido abre a janela de aviso
  useEffect(() => {
    const critico = alertasVisiveis.find((a) => a.nivel === 'critico' && !a.lido)
    setModalCritico(critico ?? null)
  }, [perfil]) // só ao trocar de perfil

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 4000)
    return () => clearTimeout(t)
  }, [toast])

  function navegar(v: View, pacienteId?: string, eventoId?: string | null) {
    setView(v)
    if (pacienteId) setPacienteSel(pacienteId)
    if (eventoId !== undefined) setEventoSel(eventoId)
    requestAnimationFrame(() => mainRef.current?.focus())
  }

  function marcarLido(id: string) {
    setAlertas((as) => as.map((a) => (a.id === id ? { ...a, lido: true } : a)))
  }
  function resolver(id: string) {
    setAlertas((as) => as.map((a) => (a.id === id ? { ...a, lido: true, resolvido: true } : a)))
  }

  function novoRegistro(pacienteId: string) {
    const doPaciente = eventos.filter((e) => e.pacienteId === pacienteId && e.tipo === 'sessao')
    const aberto = doPaciente.find((e) => e.status === 'rascunho')
    if (aberto) {
      navegar('prontuario', pacienteId, aberto.id)
      return
    }
    const numero = Math.max(0, ...doPaciente.map((e) => e.numero ?? 0)) + 1
    const novo: Evento = {
      id: `n${Date.now()}`,
      pacienteId,
      tipo: 'sessao',
      numero,
      data: HOJE,
      status: 'rascunho',
      nota: 'Em edição pelo estagiário',
      demanda: '',
      intervencoes: '',
      evolucao: '',
      plano: '',
      modalidade: 'Individual',
      comparecimento: 'Presente',
    }
    setEventos((es) => [...es, novo])
    navegar('prontuario', pacienteId, novo.id)
  }

  function atualizarEvento(id: string, patch: Partial<Evento>) {
    setEventos((es) => es.map((e) => (e.id === id ? { ...e, ...patch } : e)))
  }

  function sinalizarRisco(pacienteId: string) {
    const p = pacientes.find((x) => x.id === pacienteId)
    const novo: Alerta = {
      id: `r${Date.now()}`,
      nivel: 'critico',
      titulo: 'Sinal de risco registrado',
      detalhe: `O estagiário ${ESTAGIARIO_ATUAL} sinalizou risco no atendimento do paciente ${p?.iniciais}.`,
      pacienteId,
      estagiario: ESTAGIARIO_ATUAL,
      quando: 'Agora',
      lido: false,
      resolvido: false,
    }
    setAlertas((as) => [novo, ...as])
    setToast('Alerta crítico enviado à supervisora.')
  }

  const menu: { id: View; label: string; icon: string; badge?: number }[] = [
    { id: 'painel', label: 'Painel', icon: 'painel' },
    { id: 'pacientes', label: perfil === 'estagiario' ? 'Meus pacientes' : 'Estagiários', icon: 'pacientes' },
    { id: 'prontuario', label: 'Prontuários', icon: 'prontuario' },
    { id: 'testagens', label: 'Testagens', icon: 'testagens' },
    { id: 'agenda', label: 'Agenda', icon: 'agenda' },
    { id: 'alertas', label: 'Alertas', icon: 'alertas', badge: naoLidos },
    { id: 'supervisao', label: 'Supervisão', icon: 'supervisao' },
  ]

  const ctx = {
    perfil,
    pacientes,
    eventos,
    alertas: alertasVisiveis,
    navegar,
    novoRegistro,
    atualizarEvento,
    sinalizarRisco,
    marcarLido,
    resolver,
    setToast,
    abrirCritico: (a: Alerta) => setModalCritico(a),
  }

  return (
    <div className="app">
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="topbar">
        <span className="brand">Serviço-escola de Psicologia · UFCSPA</span>
        <div className="topbar-right">
          <button
            className="bell"
            onClick={() => navegar('alertas')}
            aria-label={`${naoLidos} notificações não lidas. Abrir central de alertas`}
          >
            <Icon name="sino" />
            {naoLidos > 0 && <span className="badge" aria-hidden="true">{naoLidos}</span>}
          </button>
          <label className="perfil-select">
            <span className="sr-only">Perfil</span>
            <select
              value={perfil}
              onChange={(e) => {
                setPerfil(e.target.value as Perfil)
                navegar('painel')
              }}
            >
              <option value="estagiario">Estagiário: {ESTAGIARIO_ATUAL}</option>
              <option value="supervisor">Supervisora: {SUPERVISORA}</option>
            </select>
          </label>
        </div>
      </header>

      <nav className="sidebar" aria-label="Menu principal">
        <ul>
          {menu.map((m) => (
            <li key={m.id}>
              <button
                className={`nav-item ${view === m.id ? 'active' : ''}`}
                aria-current={view === m.id ? 'page' : undefined}
                onClick={() => navegar(m.id)}
                title={m.label}
              >
                <Icon name={m.icon} />
                <span className="nav-label">{m.label}</span>
                {m.badge ? (
                  <span className="badge" aria-label={`${m.badge} não lidos`}>
                    {m.badge}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <p className="nav-user">
          Conectado como
          <br />
          <strong>{usuario}</strong>
        </p>
      </nav>

      <main id="conteudo" className="main" ref={mainRef} tabIndex={-1}>
        <div className="container">
          {view === 'painel' && (perfil === 'estagiario' ? <PainelEstagiario {...ctx} /> : <PainelSupervisor {...ctx} />)}
          {view === 'pacientes' &&
            (perfil === 'estagiario' ? (
              <section>
                <h1 className="page-title">Meus pacientes</h1>
                <TabelaPacientes {...ctx} />
              </section>
            ) : (
              <ListaEstagiarios {...ctx} />
            ))}
          {view === 'prontuario' && (
            <Prontuario {...ctx} pacienteId={pacienteSel} eventoSel={eventoSel} setEventoSel={setEventoSel} setPaciente={setPacienteSel} />
          )}
          {view === 'alertas' && <CentralAlertas {...ctx} />}
          {view === 'supervisao' && <Supervisao {...ctx} />}
          {view === 'testagens' && <Testagens {...ctx} />}
          {view === 'agenda' && <Agenda />}
        </div>
      </main>

      <div className="toast-region" role="status" aria-live="polite">
        {toast && <div className="toast">{toast}</div>}
      </div>

      {modalCritico && (
        <ModalCritico
          alerta={modalCritico}
          perfil={perfil}
          onVer={() => {
            marcarLido(modalCritico.id)
            const a = modalCritico
            setModalCritico(null)
            navegar('prontuario', a.pacienteId ?? pacienteSel, null)
          }}
          onConfirmar={() => {
            marcarLido(modalCritico.id)
            setModalCritico(null)
            setToast('Leitura do alerta confirmada.')
          }}
        />
      )}
    </div>
  )
}

type Ctx = {
  perfil: Perfil
  pacientes: Paciente[]
  eventos: Evento[]
  alertas: Alerta[]
  navegar: (v: View, pacienteId?: string, eventoId?: string | null) => void
  novoRegistro: (pacienteId: string) => void
  atualizarEvento: (id: string, patch: Partial<Evento>) => void
  sinalizarRisco: (pacienteId: string) => void
  marcarLido: (id: string) => void
  resolver: (id: string) => void
  setToast: (s: string) => void
  abrirCritico: (a: Alerta) => void
}

/* ---------- Modal de alerta crítico ---------- */
function ModalCritico({
  alerta,
  perfil,
  onVer,
  onConfirmar,
}: {
  alerta: Alerta
  perfil: Perfil
  onVer: () => void
  onConfirmar: () => void
}) {
  const [confirmo, setConfirmo] = useState(false)
  return (
    <Dialog title="Alerta crítico" tone="critico" closeOnEsc={false}>
      <p>
        <strong>{alerta.titulo}.</strong> {alerta.detalhe} ({alerta.quando})
      </p>
      <p className="muted small">Este aviso permanece no painel até que uma ação seja registrada.</p>
      <label className="check">
        <input type="checkbox" checked={confirmo} onChange={(e) => setConfirmo(e.target.checked)} />
        Confirmo a leitura deste alerta
      </label>
      <div className="actions">
        <button className="btn btn-danger" onClick={onVer}>
          Ver registro
        </button>
        <button className="btn btn-secondary" disabled={!confirmo} onClick={onConfirmar}>
          {perfil === 'supervisor' ? 'Contatar estagiário depois' : 'Fechar aviso'}
        </button>
      </div>
      {!confirmo && <p className="muted small">Marque a confirmação de leitura para fechar.</p>}
    </Dialog>
  )
}

/* ---------- Faixas de alerta no topo do painel ---------- */
function FaixasAlerta({ alertas, navegar, abrirCritico }: Ctx) {
  const criticos = alertas.filter((a) => a.nivel === 'critico')
  const atencao = alertas.filter((a) => a.nivel === 'atencao')
  return (
    <>
      {criticos.map((a) => (
        <div key={a.id} className="banner banner-critico" role="alert">
          <div>
            <Icon name="alertas" size={16} /> <strong>ALERTA CRÍTICO:</strong> {a.detalhe}
          </div>
          <div className="banner-actions">
            <button className="btn btn-danger btn-sm" onClick={() => navegar('prontuario', a.pacienteId, null)}>
              Ver paciente
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => abrirCritico(a)}>
              Registrar ação
            </button>
          </div>
        </div>
      ))}
      {atencao.length > 0 && (
        <div className="banner banner-atencao">
          <Icon name="bandeira" size={16} /> <strong>Atenção:</strong> {atencao.map((a) => a.titulo).join(' · ')}{' '}
          <button className="link" onClick={() => navegar('alertas')}>
            Ver alertas
          </button>
        </div>
      )}
    </>
  )
}

function Stat({ label, value, tone }: { label: string; value: number; tone?: 'danger' }) {
  return (
    <div className="stat">
      <span className="stat-label">{label}</span>
      <span className={`stat-value ${tone === 'danger' ? 'danger' : ''}`}>{value}</span>
    </div>
  )
}

/* ---------- Painel do estagiário ---------- */
function PainelEstagiario(ctx: Ctx) {
  const meus = ctx.pacientes.filter((p) => p.estagiario === ESTAGIARIO_ATUAL)
  const ids = new Set(meus.map((p) => p.id))
  const meusEventos = ctx.eventos.filter((e) => ids.has(e.pacienteId))
  const semana = meusEventos.filter((e) => e.tipo === 'sessao' && e.data >= '2026-11-10').length
  const aguardando = meusEventos.filter((e) => e.status === 'aguardando').length
  return (
    <section>
      <h1 className="page-title">Painel</h1>
      <FaixasAlerta {...ctx} />
      <div className="stats">
        <Stat label="Pacientes ativos" value={meus.length} />
        <Stat label="Sessões nesta semana" value={semana} />
        <Stat label="Aguardando supervisão" value={aguardando} />
        <Stat label="Alertas abertos" value={ctx.alertas.length} tone="danger" />
      </div>
      <TabelaPacientes {...ctx} />
    </section>
  )
}

function ultimoEvento(eventos: Evento[], pacienteId: string) {
  return eventos
    .filter((e) => e.pacienteId === pacienteId && e.tipo !== 'testagem')
    .sort((a, b) => (a.data < b.data ? 1 : -1))[0]
}

function TabelaPacientes(ctx: Ctx) {
  const lista = ctx.pacientes.filter((p) => ctx.perfil === 'supervisor' || p.estagiario === ESTAGIARIO_ATUAL)
  return (
    <div className="table-wrap">
      <table className="table">
        <caption className="sr-only">Pacientes e situação de cada um</caption>
        <thead>
          <tr>
            <th scope="col">Paciente</th>
            <th scope="col" className="col-tipo">
              Tipo
            </th>
            {ctx.perfil === 'supervisor' && <th scope="col">Estagiário</th>}
            <th scope="col">Última sessão</th>
            <th scope="col">Prontuário</th>
            <th scope="col">Testagem</th>
            <th scope="col">Alerta</th>
            <th scope="col">
              <span className="sr-only">Ações</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {lista.map((p) => {
            const ult = ultimoEvento(ctx.eventos, p.id)
            const alerta = ctx.alertas.find((a) => a.pacienteId === p.id && a.nivel !== 'informativo')
            return (
              <tr key={p.id}>
                <th scope="row">
                  <button className="link strong" onClick={() => ctx.navegar('prontuario', p.id, null)}>
                    {p.iniciais}
                  </button>
                </th>
                <td className="col-tipo">{p.tipo}</td>
                {ctx.perfil === 'supervisor' && <td>{p.estagiario}</td>}
                <td>{ult ? fmtData(ult.data) : '—'}</td>
                <td>{ult ? <Chip kind={ult.status}>{statusLabel[ult.status]}</Chip> : '—'}</td>
                <td>{p.testagem ? <Chip kind={p.testagem}>{statusLabel[p.testagem]}</Chip> : '—'}</td>
                <td>
                  {alerta ? (
                    <Chip kind={alerta.nivel}>
                      {alerta.nivel === 'critico' && <Icon name="alertas" size={12} />} {nivelLabel[alerta.nivel]}
                    </Chip>
                  ) : (
                    '—'
                  )}
                </td>
                <td className="td-acao">
                  {ctx.perfil === 'estagiario' ? (
                    <button className="btn btn-primary btn-sm" onClick={() => ctx.novoRegistro(p.id)}>
                      Registrar sessão<span className="sr-only"> de {p.iniciais}</span>
                    </button>
                  ) : (
                    <button className="btn btn-secondary btn-sm" onClick={() => ctx.navegar('prontuario', p.id, null)}>
                      Abrir<span className="sr-only"> prontuário de {p.iniciais}</span>
                    </button>
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

/* ---------- Painel da supervisora ---------- */
function PainelSupervisor(ctx: Ctx) {
  const aguardando = ctx.eventos.filter((e) => e.status === 'aguardando').length
  const criticos = ctx.alertas.filter((a) => a.nivel === 'critico').length
  return (
    <section>
      <h1 className="page-title">Painel da supervisão</h1>
      <FaixasAlerta {...ctx} />
      <div className="stats">
        <Stat label="Estagiários" value={estagiarios.length} />
        <Stat label="Pacientes ativos" value={ctx.pacientes.length} />
        <Stat label="Registros para validar" value={aguardando} />
        <Stat label="Alertas críticos" value={criticos} tone="danger" />
      </div>
      <ListaEstagiarios {...ctx} embed />
    </section>
  )
}

function ListaEstagiarios(ctx: Ctx & { embed?: boolean }) {
  return (
    <section>
      {ctx.embed ? <h2 className="block-title">Estagiários</h2> : <h1 className="page-title">Estagiários</h1>}
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Estagiário</th>
              <th scope="col">Pacientes</th>
              <th scope="col">Registros para validar</th>
              <th scope="col">Alertas críticos</th>
            </tr>
          </thead>
          <tbody>
            {estagiarios.map((nome) => {
              const ps = ctx.pacientes.filter((p) => p.estagiario === nome)
              const ids = new Set(ps.map((p) => p.id))
              const ag = ctx.eventos.filter((e) => ids.has(e.pacienteId) && e.status === 'aguardando').length
              const cr = ctx.alertas.filter((a) => a.estagiario === nome && a.nivel === 'critico').length
              return (
                <tr key={nome}>
                  <th scope="row">{nome}</th>
                  <td>{ps.map((p) => p.iniciais).join(', ')}</td>
                  <td>{ag > 0 ? <Chip kind="aguardando">{ag} aguardando</Chip> : '—'}</td>
                  <td>{cr > 0 ? <Chip kind="critico">{cr} crítico</Chip> : '—'}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {!ctx.embed && (
        <>
          <h2 className="block-title">Todos os pacientes</h2>
          <TabelaPacientes {...ctx} />
        </>
      )}
    </section>
  )
}

/* ---------- Prontuário ---------- */
const abas = ['Atendimentos', 'Plano terapêutico', 'Testagens', 'Anexos', 'Encerramento / transferência'] as const

function Prontuario(
  ctx: Ctx & {
    pacienteId: string
    eventoSel: string | null
    setEventoSel: (id: string | null) => void
    setPaciente: (id: string) => void
  },
) {
  const [aba, setAba] = useState<(typeof abas)[number]>('Atendimentos')
  const lista = ctx.pacientes.filter((p) => ctx.perfil === 'supervisor' || p.estagiario === ESTAGIARIO_ATUAL)
  const paciente = lista.find((p) => p.id === ctx.pacienteId) ?? lista[0]
  const linha = ctx.eventos
    .filter((e) => e.pacienteId === paciente.id)
    .sort((a, b) => (a.data === b.data ? (b.numero ?? 0) - (a.numero ?? 0) : a.data < b.data ? 1 : -1))
  const selecionado = linha.find((e) => e.id === ctx.eventoSel && e.tipo === 'sessao') ?? linha.find((e) => e.tipo === 'sessao')

  function onTabKey(e: ReactKeyboardEvent, i: number) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : -1) + abas.length) % abas.length
    setAba(abas[n])
    document.getElementById(`tab-${n}`)?.focus()
  }

  return (
    <section>
      <div className="pront-head">
        <div>
          <h1 className="page-title">
            Prontuário – {paciente.iniciais} <Chip kind="tipo">{paciente.modalidade}</Chip>
          </h1>
          <Chip kind="restrito">
            <Icon name="cadeado" size={12} /> Acesso restrito: estagiário, supervisor e coordenação
          </Chip>
        </div>
        <label className="field-inline">
          <span>Paciente</span>
          <select value={paciente.id} onChange={(e) => {ctx.setPaciente(e.target.value); ctx.setEventoSel(null)}}>
            {lista.map((p) => (
              <option key={p.id} value={p.id}>
                {p.iniciais} – {p.tipo}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="tabs" role="tablist" aria-label="Seções do prontuário">
        {abas.map((a, i) => (
          <button
            key={a}
            id={`tab-${i}`}
            role="tab"
            aria-selected={aba === a}
            aria-controls="tabpanel"
            tabIndex={aba === a ? 0 : -1}
            className={`tab ${aba === a ? 'active' : ''}`}
            onClick={() => setAba(a)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {a}
          </button>
        ))}
      </div>

      <div id="tabpanel" role="tabpanel" aria-labelledby={`tab-${abas.indexOf(aba)}`}>
        {aba === 'Atendimentos' && (
          <div className="pront-grid">
            <div className="timeline-col">
              <div className="row-between">
                <h2 className="block-title">Linha do tempo do caso</h2>
                {ctx.perfil === 'estagiario' && (
                  <button className="btn btn-secondary btn-sm" onClick={() => ctx.novoRegistro(paciente.id)}>
                    <Icon name="mais" size={14} /> Nova sessão
                  </button>
                )}
              </div>
              <ol className="timeline">
                {linha.map((e) => {
                  const titulo =
                    e.tipo === 'sessao' ? `Sessão ${e.numero}` : e.tipo === 'testagem' ? 'Testagem' : 'Acolhimento'
                  const clicavel = e.tipo === 'sessao'
                  return (
                    <li key={e.id} className={`tl-item tl-${e.tipo} ${selecionado?.id === e.id ? 'tl-sel' : ''}`}>
                      <span className="tl-dot" aria-hidden="true" />
                      {clicavel ? (
                        <button className="tl-btn" onClick={() => ctx.setEventoSel(e.id)} aria-pressed={selecionado?.id === e.id}>
                          <strong>{titulo}</strong> · {fmtData(e.data)} <Chip kind={e.status}>{statusLabel[e.status]}</Chip>
                        </button>
                      ) : (
                        <span className="tl-btn">
                          <strong>{titulo}</strong> · {fmtData(e.data)} <Chip kind={e.status}>{statusLabel[e.status]}</Chip>
                        </span>
                      )}
                      <span className="tl-nota">{e.nota}</span>
                    </li>
                  )
                })}
              </ol>
              <p className="legend">
                <span className="lg lg-sessao" aria-hidden="true" /> Atendimento
                <span className="lg lg-testagem" aria-hidden="true" /> Testagem
              </p>
            </div>
            {selecionado ? (
              <RegistroSessao key={selecionado.id} {...ctx} evento={selecionado} />
            ) : (
              <div className="card muted">Nenhuma sessão registrada ainda.</div>
            )}
          </div>
        )}
        {aba === 'Plano terapêutico' && (
          <div className="card">
            <h2 className="block-title">Plano terapêutico</h2>
            <dl className="dl">
              <dt>Objetivos</dt>
              <dd>Reduzir ansiedade em situações sociais; fortalecer estratégias de enfrentamento.</dd>
              <dt>Frequência</dt>
              <dd>Semanal, 50 minutos</dd>
              <dt>Reavaliação prevista</dt>
              <dd>20/11/2026</dd>
            </dl>
          </div>
        )}
        {aba === 'Testagens' && <Testagens {...ctx} soPaciente={paciente.id} />}
        {aba === 'Anexos' && <div className="card muted">Nenhum anexo. Termos e documentos digitalizados aparecem aqui.</div>}
        {aba === 'Encerramento / transferência' && (
          <div className="card">
            <h2 className="block-title">Encerramento ou transferência do caso</h2>
            <p>
              Na troca de semestre, o estagiário atual perde o acesso e o novo estagiário só recebe o histórico depois que a
              supervisora libera a transferência.
            </p>
            <div className="actions">
              <button className="btn btn-secondary" onClick={() => ctx.setToast('Pedido de transferência enviado à supervisão.')}>
                Solicitar transferência
              </button>
              <button className="btn btn-secondary" onClick={() => ctx.setToast('Pedido de encerramento enviado à supervisão.')}>
                Solicitar encerramento
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

function RegistroSessao(ctx: Ctx & { evento: Evento }) {
  const { evento } = ctx
  const editavel = ctx.perfil === 'estagiario' && evento.status === 'rascunho'
  const [form, setForm] = useState({
    data: evento.data,
    modalidade: evento.modalidade ?? 'Individual',
    comparecimento: evento.comparecimento ?? 'Presente',
    demanda: evento.demanda ?? '',
    intervencoes: evento.intervencoes ?? '',
    evolucao: evento.evolucao ?? '',
    plano: evento.plano ?? '',
  })
  const [risco, setRisco] = useState(false)
  const [confirmaRisco, setConfirmaRisco] = useState(false)
  const [comentario, setComentario] = useState(evento.comentarioSupervisor ?? '')
  const [erro, setErro] = useState('')

  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  function salvar(status: StatusRegistro) {
    if (status === 'aguardando' && !form.demanda.trim()) {
      setErro('Preencha a demanda trabalhada na sessão antes de enviar.')
      document.getElementById('f-demanda')?.focus()
      return
    }
    setErro('')
    ctx.atualizarEvento(evento.id, {
      ...form,
      status: form.comparecimento === 'Falta' && status === 'aguardando' ? 'aguardando' : status,
      nota: status === 'rascunho' ? 'Em edição pelo estagiário' : 'Enviado para supervisão',
    })
    if (risco) ctx.sinalizarRisco(evento.pacienteId)
    ctx.setToast(status === 'rascunho' ? 'Rascunho salvo.' : 'Registro enviado para supervisão.')
  }

  return (
    <form className="card registro" onSubmit={(e) => e.preventDefault()} aria-labelledby="reg-title">
      <div className="row-between">
        <h2 id="reg-title" className="block-title">
          Registro da sessão {evento.numero}
        </h2>
        <Chip kind={evento.status}>{statusLabel[evento.status]}</Chip>
      </div>
      <fieldset disabled={!editavel} className="fs">
        <legend className="sr-only">Dados da sessão</legend>
        <div className="grid3">
          <label className="field">
            <span>Data</span>
            <input type="date" value={form.data} onChange={set('data')} />
          </label>
          <label className="field">
            <span>Modalidade</span>
            <select value={form.modalidade} onChange={set('modalidade')}>
              <option>Individual</option>
              <option>Casal</option>
              <option>Família</option>
              <option>Grupo</option>
            </select>
          </label>
          <label className="field">
            <span>Comparecimento</span>
            <select value={form.comparecimento} onChange={set('comparecimento')}>
              <option>Presente</option>
              <option>Falta justificada</option>
              <option>Falta</option>
            </select>
          </label>
        </div>
        <label className="field">
          <span>Demanda trabalhada na sessão</span>
          <textarea id="f-demanda" rows={2} value={form.demanda} onChange={set('demanda')} aria-invalid={!!erro} aria-describedby={erro ? 'erro-reg' : undefined} />
        </label>
        <label className="field">
          <span>Intervenções realizadas</span>
          <textarea rows={2} value={form.intervencoes} onChange={set('intervencoes')} />
        </label>
        <label className="field">
          <span>Evolução observada</span>
          <textarea rows={2} value={form.evolucao} onChange={set('evolucao')} />
        </label>
        <label className="field">
          <span>Plano para a próxima sessão</span>
          <textarea rows={2} value={form.plano} onChange={set('plano')} />
        </label>
        {editavel && (
          <label className="check">
            <input
              type="checkbox"
              checked={risco}
              onChange={(e) => (e.target.checked ? setConfirmaRisco(true) : setRisco(false))}
            />
            <span>
              <strong>Sinalizar risco ao supervisor</strong> (gera alerta crítico)
            </span>
          </label>
        )}
      </fieldset>

      {erro && (
        <p id="erro-reg" className="erro" role="alert">
          {erro}
        </p>
      )}

      {editavel && (
        <>
          <p className="note">
            <Icon name="info" size={14} /> Este registro só entra no prontuário após a validação da supervisora.
          </p>
          <div className="actions end">
            <button type="button" className="btn btn-secondary" onClick={() => salvar('rascunho')}>
              Salvar rascunho
            </button>
            <button type="button" className="btn btn-primary" onClick={() => salvar('aguardando')}>
              Enviar para supervisão
            </button>
          </div>
        </>
      )}

      {ctx.perfil === 'supervisor' && evento.status === 'aguardando' && (
        <div className="revisao">
          <label className="field">
            <span>Comentário da supervisão</span>
            <textarea rows={2} value={comentario} onChange={(e) => setComentario(e.target.value)} />
          </label>
          <div className="actions end">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                ctx.atualizarEvento(evento.id, { status: 'rascunho', comentarioSupervisor: comentario, nota: 'Devolvido com comentários' })
                ctx.setToast('Registro devolvido ao estagiário.')
              }}
            >
              Devolver com comentário
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                ctx.atualizarEvento(evento.id, { status: 'validado', comentarioSupervisor: comentario, nota: `Validado por ${SUPERVISORA}` })
                ctx.setToast('Registro validado e incluído no prontuário.')
              }}
            >
              <Icon name="check" size={14} /> Validar registro
            </button>
          </div>
        </div>
      )}
      {evento.comentarioSupervisor && ctx.perfil === 'estagiario' && (
        <p className="note">
          <strong>Comentário da supervisão:</strong> {evento.comentarioSupervisor}
        </p>
      )}

      {confirmaRisco && (
        <Dialog title="Sinalizar risco?" onClose={() => setConfirmaRisco(false)}>
          <p>Ao salvar, a supervisora recebe um alerta crítico sobre este paciente. Use quando houver risco à integridade do paciente ou de terceiros.</p>
          <div className="actions end">
            <button className="btn btn-secondary" onClick={() => setConfirmaRisco(false)}>
              Cancelar
            </button>
            <button
              className="btn btn-danger"
              onClick={() => {
                setRisco(true)
                setConfirmaRisco(false)
              }}
            >
              Sim, sinalizar risco
            </button>
          </div>
        </Dialog>
      )}
    </form>
  )
}

/* ---------- Central de alertas ---------- */
function CentralAlertas(ctx: Ctx) {
  const [filtro, setFiltro] = useState<NivelAlerta | 'todos'>('todos')
  const [est, setEst] = useState('todos')
  const lista = ctx.alertas.filter((a) => (filtro === 'todos' || a.nivel === filtro) && (est === 'todos' || a.estagiario === est))
  const count = (n: NivelAlerta) => ctx.alertas.filter((a) => a.nivel === n).length
  const filtros: { id: NivelAlerta | 'todos'; label: string }[] = [
    { id: 'todos', label: `Todos (${ctx.alertas.length})` },
    { id: 'critico', label: `Críticos (${count('critico')})` },
    { id: 'atencao', label: `Atenção (${count('atencao')})` },
    { id: 'informativo', label: `Informativos (${count('informativo')})` },
  ]
  return (
    <section>
      <h1 className="page-title">Central de Alertas</h1>
      <div className="filters" role="group" aria-label="Filtrar por nível">
        {filtros.map((f) => (
          <button
            key={f.id}
            className={`fchip fchip-${f.id} ${filtro === f.id ? 'on' : ''}`}
            aria-pressed={filtro === f.id}
            onClick={() => setFiltro(f.id)}
          >
            {f.label}
          </button>
        ))}
        {ctx.perfil === 'supervisor' && (
          <label className="field-inline">
            <span>Estagiário</span>
            <select value={est} onChange={(e) => setEst(e.target.value)}>
              <option value="todos">Todos</option>
              {estagiarios.map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        )}
      </div>
      <ul className="alert-list">
        {lista.length === 0 && <li className="card muted">Nenhum alerta neste filtro.</li>}
        {lista.map((a) => (
          <li key={a.id} className={`alert-card alert-${a.nivel}`}>
            <NivelIcon nivel={a.nivel} />
            <div className="alert-body">
              <p className="alert-title">
                <span className="sr-only">{nivelLabel[a.nivel]}: </span>
                <strong>{a.titulo}</strong> {!a.lido && <Chip kind="novo">Não lido</Chip>}
              </p>
              <p>{a.detalhe}</p>
              <p className="muted small">
                {a.quando} · estag. {a.estagiario}
              </p>
            </div>
            <div className="alert-actions">
              {a.nivel === 'critico' ? (
                <button className="btn btn-danger btn-sm" onClick={() => ctx.abrirCritico(a)}>
                  Abrir
                </button>
              ) : (
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    ctx.marcarLido(a.id)
                    if (a.pacienteId) ctx.navegar('prontuario', a.pacienteId, null)
                    else ctx.navegar('supervisao')
                  }}
                >
                  {a.pacienteId ? 'Ver' : 'Revisar'}
                </button>
              )}
              <button className="btn btn-ghost btn-sm" onClick={() => ctx.resolver(a.id)}>
                Resolver<span className="sr-only"> alerta {a.titulo}</span>
              </button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ---------- Supervisão ---------- */
function Supervisao(ctx: Ctx) {
  const lista = ctx.eventos
    .filter((e) => e.tipo === 'sessao')
    .filter((e) => (ctx.perfil === 'supervisor' ? e.status === 'aguardando' : ['rascunho', 'aguardando'].includes(e.status)))
    .filter((e) => ctx.perfil === 'supervisor' || ctx.pacientes.find((p) => p.id === e.pacienteId)?.estagiario === ESTAGIARIO_ATUAL)
  return (
    <section>
      <h1 className="page-title">{ctx.perfil === 'supervisor' ? 'Registros para validar' : 'Meus registros pendentes'}</h1>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th scope="col">Paciente</th>
              <th scope="col">Sessão</th>
              <th scope="col">Data</th>
              <th scope="col">Estagiário</th>
              <th scope="col">Situação</th>
              <th scope="col">
                <span className="sr-only">Ações</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {lista.length === 0 && (
              <tr>
                <td colSpan={6} className="muted">
                  Nada pendente.
                </td>
              </tr>
            )}
            {lista.map((e) => {
              const p = ctx.pacientes.find((x) => x.id === e.pacienteId)!
              return (
                <tr key={e.id}>
                  <th scope="row">{p.iniciais}</th>
                  <td>Sessão {e.numero}</td>
                  <td>{fmtData(e.data)}</td>
                  <td>{p.estagiario}</td>
                  <td>
                    <Chip kind={e.status}>{statusLabel[e.status]}</Chip>
                  </td>
                  <td className="td-acao">
                    <button className="btn btn-primary btn-sm" onClick={() => ctx.navegar('prontuario', p.id, e.id)}>
                      {ctx.perfil === 'supervisor' ? 'Revisar' : 'Abrir'}
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ---------- Testagens e agenda ---------- */
function Testagens(ctx: Ctx & { soPaciente?: string }) {
  const lista = ctx.pacientes
    .filter((p) => p.testagem)
    .filter((p) => (ctx.soPaciente ? p.id === ctx.soPaciente : ctx.perfil === 'supervisor' || p.estagiario === ESTAGIARIO_ATUAL))
  const body = (
    <div className="table-wrap">
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Paciente</th>
            <th scope="col">Etapa</th>
            <th scope="col">Situação</th>
          </tr>
        </thead>
        <tbody>
          {lista.length === 0 && (
            <tr>
              <td colSpan={3} className="muted">
                Nenhuma testagem.
              </td>
            </tr>
          )}
          {lista.map((p) => (
            <tr key={p.id}>
              <th scope="row">{p.iniciais}</th>
              <td>{p.testagem === 'pendente' ? 'Aplicação feita · correção' : 'Devolutiva'}</td>
              <td>
                <Chip kind={p.testagem!}>{statusLabel[p.testagem!]}</Chip>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
  if (ctx.soPaciente) return body
  return (
    <section>
      <h1 className="page-title">Testagens</h1>
      {body}
    </section>
  )
}

function Agenda() {
  const itens = [
    { dia: 'Seg 16/11', hora: '09:00', o: 'Sessão · L.S.' },
    { dia: 'Seg 16/11', hora: '14:00', o: 'Supervisão em grupo' },
    { dia: 'Ter 17/11', hora: '10:00', o: 'Sessão · R.M.' },
    { dia: 'Qua 18/11', hora: '15:00', o: 'Aplicação de teste · A.P.' },
    { dia: 'Qui 19/11', hora: '09:00', o: 'Sessão · C.F.' },
  ]
  return (
    <section>
      <h1 className="page-title">Agenda da semana</h1>
      <ul className="agenda">
        {itens.map((i) => (
          <li key={i.dia + i.hora} className="agenda-item">
            <span className="agenda-dia">{i.dia}</span>
            <span className="agenda-hora">{i.hora}</span>
            <span>{i.o}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
