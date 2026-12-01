import type { ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowLeftRight,
  ArrowRightToLine,
  Bell,
  CalendarCheck,
  ChevronDown,
  Circle,
  CircleCheck,
  CircleX,
  Clock,
  FileText,
  FlaskConical,
  Pencil,
  TriangleAlert,
  Undo2,
} from 'lucide-react'
import type { EtapaLaudo, StatusAgenda, StatusEnc } from './data'

export const I = { size: 16, strokeWidth: 2 } as const

export function PageHead({
  eyebrow,
  title,
  sub,
  back,
  action,
}: {
  eyebrow: string
  title: string
  sub?: ReactNode
  back?: { href: string; label: string }
  action?: ReactNode
}) {
  return (
    <>
      {back && (
        <a className="back" href={`#${back.href}`}>
          <ArrowLeft {...I} size={18} /> {back.label}
        </a>
      )}
      <div className="page-head">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="page-title">{title}</h1>
          {sub && <p className="page-sub">{sub}</p>}
        </div>
        {action}
      </div>
    </>
  )
}

export function Stat({
  icon,
  label,
  value,
  cap,
  cor = 'c-primary',
  destaque,
  extra,
  onClick,
}: {
  icon: ReactNode
  label: string
  value: ReactNode
  cap?: ReactNode
  cor?: string
  destaque?: boolean
  extra?: ReactNode
  onClick?: () => void
}) {
  const conteudo = (
    <>
      <span className={`stat-label ${cor}`}>
        {icon} {label}
      </span>
      <span className="stat-value">{value}</span>
      {cap && <span className="stat-cap">{cap}</span>}
      {extra}
    </>
  )
  const cls = `stat ${destaque ? 'destaque' : ''}`
  return onClick ? (
    <button className={cls} onClick={onClick}>
      {conteudo}
    </button>
  ) : (
    <div className={cls}>{conteudo}</div>
  )
}

export function Chip({ cor, icon, children }: { cor: 'green' | 'blue' | 'orange' | 'red' | 'gray'; icon?: ReactNode; children: ReactNode }) {
  return (
    <span className={`chip chip-${cor}`}>
      {icon}
      {children}
    </span>
  )
}

export function Tag({ code = 'PSI', children, teal }: { code?: string; children: ReactNode; teal?: boolean }) {
  return (
    <span className={`tag ${teal ? 'teal' : ''}`}>
      <span className="tag-code">{code}</span>
      <span className="tag-text">{children}</span>
    </span>
  )
}

const s = { size: 13, strokeWidth: 2.2 }

export function ChipAgenda({ status }: { status: StatusAgenda }) {
  switch (status) {
    case 'confirmada':
      return <Chip cor="green" icon={<CircleCheck {...s} />}>Confirmada</Chip>
    case 'lembrete':
      return <Chip cor="blue" icon={<Bell {...s} />}>Lembrete enviado</Chip>
    case 'remarcacao':
      return <Chip cor="orange" icon={<ArrowLeftRight {...s} />}>Remarcação pedida</Chip>
    case 'cancelada':
      return <Chip cor="red" icon={<CircleX {...s} />}>Cancelada</Chip>
    default:
      return <Chip cor="gray" icon={<Circle {...s} />}>Agendada</Chip>
  }
}

export function ChipEtapa({ etapa }: { etapa: EtapaLaudo }) {
  switch (etapa) {
    case 'solicitada':
      return <Chip cor="gray" icon={<Circle {...s} />}>Solicitada</Chip>
    case 'testagem':
      return <Chip cor="blue" icon={<FlaskConical {...s} />}>Em testagem</Chip>
    case 'redacao':
      return <Chip cor="blue" icon={<FileText {...s} />}>Em redação</Chip>
    case 'revisao':
      return <Chip cor="orange" icon={<Pencil {...s} />}>Aguardando revisão</Chip>
    case 'ajustes':
      return <Chip cor="orange" icon={<Undo2 {...s} />}>Ajustes pedidos</Chip>
    case 'aprovado':
      return <Chip cor="green" icon={<CircleCheck {...s} />}>Aprovado · agendar devolutiva</Chip>
    default:
      return <Chip cor="green" icon={<CircleCheck {...s} />}>Entregue na devolutiva</Chip>
  }
}

export function Etapas({ etapa }: { etapa: EtapaLaudo }) {
  const ordem: EtapaLaudo[] = ['solicitada', 'testagem', 'redacao', 'revisao', 'aprovado']
  if (etapa === 'entregue')
    return (
      <div className="steps" aria-hidden="true">
        {ordem.map((o) => (
          <span key={o} className="ok" />
        ))}
      </div>
    )
  const atual = etapa === 'ajustes' ? 3 : ordem.indexOf(etapa)
  return (
    <div className="steps" aria-hidden="true">
      {ordem.map((o, i) => (
        <span key={o} className={i < atual ? 'done' : i === atual ? 'now' : ''} />
      ))}
    </div>
  )
}

export function ChipEnc({ status }: { status: StatusEnc }) {
  switch (status) {
    case 'sem-retorno':
      return (
        <span className="chip c-orange" style={{ padding: 0 }}>
          <TriangleAlert {...s} /> Sem retorno
        </span>
      )
    case 'rascunho':
      return <Chip cor="gray" icon={<FileText {...s} />}>Rascunho</Chip>
    case 'retorno':
      return <Chip cor="green" icon={<CircleCheck {...s} />}>Retorno recebido</Chip>
    case 'agendado':
      return <Chip cor="green" icon={<CalendarCheck {...s} />}>Agendado no destino</Chip>
    case 'validacao':
      return <Chip cor="orange" icon={<Pencil {...s} />}>Aguardando validação</Chip>
    case 'validado':
      return <Chip cor="blue" icon={<ArrowRightToLine {...s} />}>Validado · enviar</Chip>
    default:
      return <Chip cor="blue" icon={<Clock {...s} />}>Na regulação</Chip>
  }
}

export function Paciente({ sigla, nome, meta, children }: { sigla: string; nome: string; meta: string; children?: ReactNode }) {
  return (
    <div className="card patient">
      <span className="avatar" aria-hidden="true">
        {sigla}
      </span>
      <div>
        <p className="patient-name">{nome}</p>
        <p className="patient-meta">{meta}</p>
      </div>
      <div className="patient-tags">{children}</div>
    </div>
  )
}

export function CardHead({ icon, title, sub }: { icon: ReactNode; title: string; sub?: string }) {
  return (
    <div className="card-head">
      <span className="card-icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <h2 className="card-title">{title}</h2>
        {sub && <p className="card-sub">{sub}</p>}
      </div>
    </div>
  )
}

export function Select({ id, label, value, onChange, options, required }: { id: string; label: string; value: string; onChange: (v: string) => void; options: string[]; required?: boolean }) {
  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && ' *'}
      </label>
      <div className="select-wrap">
        <select id={id} className="select" value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <ChevronDown size={18} />
      </div>
    </div>
  )
}

export function Progresso({ valor, total, cor }: { valor: number; total: number; cor?: 'green' | 'orange' }) {
  return (
    <div className={`progress ${cor ?? ''}`} role="progressbar" aria-valuenow={valor} aria-valuemin={0} aria-valuemax={total}>
      <span style={{ width: `${Math.min(100, (valor / total) * 100)}%` }} />
    </div>
  )
}
