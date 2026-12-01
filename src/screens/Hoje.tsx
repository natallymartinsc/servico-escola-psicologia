import { useState } from 'react'
import {
  ArrowLeftRight,
  ArrowRightToLine,
  Bell,
  CalendarDays,
  CircleCheck,
  FileText,
  Funnel,
  GraduationCap,
  MapPin,
  Pencil,
  Search,
  TriangleAlert,
  User,
  UsersRound,
} from 'lucide-react'
import { agendaHoje, totaisDia } from '../app/data'
import type { StatusAgenda } from '../app/data'
import { go } from '../app/router'
import { useApp } from '../app/store'
import { Chip, ChipAgenda, ChipEnc, I, PageHead, Stat, Tag } from '../app/ui'

const DATA = 'Segunda, 5 de outubro de 2026'

function Agenda() {
  const [filtro, setFiltro] = useState<StatusAgenda | null>(null)
  const [busca, setBusca] = useState('')
  const [buscando, setBuscando] = useState(false)
  const [filtroAberto, setFiltroAberto] = useState(false)
  const total = totaisDia.confirmada + totaisDia.lembrete + totaisDia.remarcacao + totaisDia.cancelada
  const legenda: { id: StatusAgenda; n: number; cor: string }[] = [
    { id: 'confirmada', n: totaisDia.confirmada, cor: 'var(--green)' },
    { id: 'lembrete', n: totaisDia.lembrete, cor: 'var(--link)' },
    { id: 'remarcacao', n: totaisDia.remarcacao, cor: 'var(--orange)' },
    { id: 'cancelada', n: totaisDia.cancelada, cor: 'var(--red)' },
  ]
  const lista = agendaHoje.filter(
    (c) => (!filtro || c.status === filtro) && (!busca || (c.paciente + c.profissional).toLowerCase().includes(busca.toLowerCase())),
  )
  return (
    <section className="card" aria-labelledby="agenda-title" style={{ paddingTop: 18 }}>
      <div className="section-head">
        <h2 id="agenda-title" className="section-title">
          Agenda de hoje
        </h2>
        <div className="toolbar">
          {buscando && (
            <input
              autoFocus
              className="search-box"
              placeholder="Buscar paciente ou profissional"
              aria-label="Buscar na agenda"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />
          )}
          <button className="tool" aria-label="Buscar" aria-pressed={buscando} onClick={() => { setBuscando(!buscando); setBusca('') }}>
            <Search size={22} />
          </button>
          <button className="tool" aria-label="Filtrar por situação" aria-pressed={filtroAberto || !!filtro} onClick={() => { setFiltroAberto(!filtroAberto); if (filtroAberto) setFiltro(null) }}>
            <Funnel size={22} />
          </button>
        </div>
      </div>
      <div className="agenda-bar" aria-hidden="true">
        {legenda.map((l) => (
          <span key={l.id} style={{ width: `${(l.n / total) * 100}%`, background: l.cor }} />
        ))}
      </div>
      <div className="legend" role="group" aria-label="Situação das consultas do dia. Clique para filtrar.">
        {legenda.map((l) => (
          <span key={l.id} style={{ display: 'inline-flex', alignItems: 'center' }}>
            <button
              className="legend-chip"
              style={{ background: 'none', padding: 0 }}
              aria-pressed={filtro === l.id}
              onClick={() => setFiltro(filtro === l.id ? null : l.id)}
            >
              <ChipAgenda status={l.id} />
            </button>
            <span className="legend-count">{l.n}</span>
          </span>
        ))}
      </div>
      <ul>
        {lista.length === 0 && <li className="muted" style={{ padding: '18px 0' }}>Nenhuma consulta com esse filtro.</li>}
        {lista.map((c) => (
          <li key={c.hora} className="agenda-row">
            <span className="agenda-time">{c.hora}</span>
            <div>
              <p className="agenda-name">{c.paciente}</p>
              <div className="meta-line">
                <Tag>{c.tipo}</Tag>
                <span>
                  <User {...I} /> {c.profissional}
                </span>
                <span>
                  <MapPin {...I} /> {c.sala}
                </span>
              </div>
            </div>
            <ChipAgenda status={c.status} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function HojePreceptora() {
  const { avaliacoes, encaminhamentos, camilaAlocada } = useApp()
  const paraRevisar = avaliacoes.filter((a) => a.etapa === 'revisao' || a.etapa === 'ajustes').length
  const paraValidar = encaminhamentos.filter((e) => e.status === 'validacao').length || 1
  return (
    <>
      <PageHead eyebrow={DATA} title="Psicologia hoje" sub="O que pede sua decisão e como está a agenda do serviço." />
      <div className="stats">
        <Stat icon={<Pencil {...I} />} label="Laudos para revisar" value={paraRevisar} cap="1 com prazo em 5 dias" cor="c-orange" destaque onClick={() => go('/laudos')} />
        <Stat icon={<ArrowRightToLine {...I} />} label="Encaminhamentos para validar" value={paraValidar} cap="Criado hoje por Júlia Moraes" cor="c-orange" onClick={() => go('/encaminhamentos/validar')} />
        <Stat icon={<UsersRound {...I} />} label="Supervisões hoje" value={2} cap="10:00 grupo infantil · 16:00 individual" onClick={() => go('/estagios/supervisao')} />
        <Stat icon={<UsersRound {...I} />} label="Casos sem estagiário" value={camilaAlocada ? 1 : 2} cap="Mais antigo há 9 dias" onClick={() => go('/estagios')} />
      </div>
      <div className="grid-main">
        <Agenda />
        <aside className="card">
          <div className="card-head" style={{ marginBottom: 4 }}>
            <span className="card-icon">
              <TriangleAlert size={18} />
            </span>
            <div>
              <h2 className="card-title">Pedem sua decisão</h2>
              <p className="card-sub" style={{ fontSize: 13.5 }}>
                Ordenado por prazo.
              </p>
            </div>
          </div>
          <div className="decision">
            <p className="decision-title">Laudo AV-2026-029 · Fernanda T. Alves</p>
            <p className="decision-sub">Entrega em 5 dias · Beatriz Kunz</p>
            <a className="btn btn-outline" href="#/laudos/revisar">
              Ver laudos
            </a>
          </div>
          <div className="decision">
            <p className="decision-title">Encaminhamento sem retorno há 34 dias</p>
            <p className="decision-sub">Marcos A. Pereira · Psiquiatria (ambulatório)</p>
            <a className="btn btn-outline" href="#/encaminhamentos">
              Ver encaminhamentos
            </a>
          </div>
          {!camilaAlocada && (
            <div className="decision neutral">
              <p className="decision-title">Camila R. Duarte aguarda estagiário</p>
              <p className="decision-sub">Consulta familiar · triagem em 26/09</p>
              <a className="btn btn-outline" href="#/estagios/alocar">
                Alocar caso
              </a>
            </div>
          )}
        </aside>
      </div>
    </>
  )
}

export function HojeRecepcao() {
  const { devolutiva, protocolo } = useApp()
  return (
    <>
      <PageHead eyebrow={DATA} title="Psicologia hoje" sub="Confirmações da agenda de Psicologia e o que a recepção precisa fazer." />
      <div className="stats">
        <Stat icon={<CircleCheck {...I} />} label="Confirmadas" value={18} cap="de 26 consultas de Psicologia hoje" cor="c-green" />
        <Stat icon={<Bell {...I} />} label="Sem resposta" value={5} cap="lembrete entregue ontem" />
        <Stat icon={<ArrowLeftRight {...I} />} label="Remarcação pedida" value={2} cap="a recepção precisa agir" cor="c-orange" destaque />
        <Stat
          icon={<FileText {...I} />}
          label="Devolutivas para agendar"
          value={devolutiva.agendada ? 0 : 1}
          cap="laudo aprovado pela preceptora"
          cor="c-olive"
          onClick={() => go('/laudos/devolutiva')}
        />
      </div>
      <div className="grid-main">
        <Agenda />
        <aside className="card">
          <div className="card-head" style={{ marginBottom: 8 }}>
            <span className="card-icon">
              <ArrowRightToLine size={18} />
            </span>
            <div>
              <h2 className="card-title">Encaminhamentos para enviar</h2>
              <p className="card-sub" style={{ fontSize: 13.5 }}>
                Registrar protocolo da regulação.
              </p>
            </div>
          </div>
          <div className="list-row">
            <div>
              <p className="cell-strong">Pedro H. Nunes</p>
              <p className="small muted">Neuropediatria · validado hoje</p>
            </div>
            {protocolo ? <ChipEnc status="regulacao" /> : <ChipEnc status="validado" />}
          </div>
          <div className="list-row" style={{ borderBottom: 0 }}>
            <div>
              <p className="cell-strong">Marcos A. Pereira</p>
              <p className="small muted">Psiquiatria · 34 dias</p>
            </div>
            <Chip cor="orange" icon={<TriangleAlert size={13} />}>
              Sem retorno
            </Chip>
          </div>
          <a className="btn btn-outline btn-block" style={{ marginTop: 14 }} href="#/encaminhamentos/envio">
            Abrir encaminhamentos
          </a>
        </aside>
      </div>
    </>
  )
}

export function HojeEstagiaria() {
  const { estagiarios } = useApp()
  const julia = estagiarios.find((e) => e.nome === 'Júlia Moraes')!
  return (
    <>
      <PageHead eyebrow={DATA} title="Meu dia" sub="Seus atendimentos, pendências e horas de prática." />
      <div className="stats three">
        <Stat icon={<CalendarDays {...I} />} label="Meus atendimentos hoje" value={4} cap="3 confirmados · 1 sem resposta" />
        <Stat icon={<FileText {...I} />} label="Laudo em redação" value={1} cap="Lucas M. Rocha · entrega em 23 dias" onClick={() => go('/laudos/redigir')} />
        <Stat
          icon={<GraduationCap {...I} />}
          label="Horas de prática"
          value={
            <>
              {julia.horas}
              <small>/200</small>
            </>
          }
          cor="c-olive"
          extra={
            <div className="progress" style={{ marginTop: 6 }}>
              <span style={{ width: `${(julia.horas / 200) * 100}%` }} />
            </div>
          }
        />
      </div>
      <div className="grid-main">
        <Agenda />
        <aside className="card">
          <div className="card-head" style={{ marginBottom: 18 }}>
            <span className="card-icon">
              <UsersRound size={18} />
            </span>
            <div>
              <h2 className="card-title">Próxima supervisão</h2>
              <p className="card-sub" style={{ fontSize: 13.5 }}>
                Grupo infantil · Dra. Helena Prates
              </p>
            </div>
          </div>
          <p className="display" style={{ fontSize: 40, lineHeight: 1 }}>
            10:00
          </p>
          <p className="muted" style={{ marginTop: 6 }}>
            Hoje · Sala de reuniões 2
          </p>
          <hr className="divider" />
          <a className="btn btn-outline btn-block" href="#/estagios/semana">
            Ver minha semana
          </a>
        </aside>
      </div>
    </>
  )
}
