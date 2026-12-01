import { useState } from 'react'
import { ArrowRight, ChevronDown, CalendarDays, Check, CircleCheck, Clock, FlaskConical, GraduationCap, Info, TriangleAlert, User, UsersRound } from 'lucide-react'
import { go } from '../app/router'
import { useApp } from '../app/store'
import { CardHead, Chip, I, PageHead, Paciente, Progresso, Stat, Tag } from '../app/ui'

const VOLTAR = { href: '/estagios', label: 'Voltar para estagiários' }

/* ---------- 12 Painel de estagiários ---------- */
export function EstagiosPainel() {
  const { estagiarios, camilaAlocada, setToast } = useApp()
  const [banner, setBanner] = useState(true)
  const casos = estagiarios.reduce((s, e) => s + e.casos, 0)
  return (
    <>
      <PageHead
        eyebrow="Fluxo 3 · Estágios e supervisão"
        title="Estagiários"
        sub="Carga de casos, horas de prática e supervisões de cada estagiário. Serve para distribuir casos com justiça e fechar as horas do semestre."
      />
      <div className="stats">
        <Stat icon={<GraduationCap {...I} />} label="Estagiários" value={estagiarios.length} cap="2026/2 · Psicologia" />
        <Stat icon={<UsersRound {...I} />} label="Casos ativos" value={casos} cap="limite de 7 por estagiário" />
        <Stat icon={<User {...I} />} label="Aguardam estagiário" value={camilaAlocada ? 1 : 2} cap="mais antigo há 9 dias" cor="c-orange" destaque />
        <Stat icon={<UsersRound {...I} />} label="Supervisões na semana" value={5} cap="nenhuma registrada ainda" cor="c-green" onClick={() => go('/estagios/supervisao')} />
      </div>
      {banner && !camilaAlocada && (
        <div className="alert-banner">
          <CalendarDays size={18} />
          <div className="ab-text">
            <strong>Camila R. Duarte aguarda estagiário · Consulta familiar</strong>
            <br />
            Triagem em 26/09. Disponível às terças à tarde.
          </div>
          <button className="link-btn" onClick={() => setBanner(false)}>
            Depois
          </button>
          <a className="btn btn-outline" href="#/estagios/alocar">
            Alocar caso
          </a>
        </div>
      )}
      <div className="stats" style={{ alignItems: 'stretch' }}>
        {estagiarios.map((e) => {
          const cheio = e.casos >= 7
          return (
            <article key={e.nome} className="card intern">
              <div className="intern-head">
                <span className="avatar">{e.sigla}</span>
                <div>
                  <p className="patient-name">{e.nome}</p>
                  <p className="small muted" style={{ fontSize: 13.5 }}>
                    {e.semestre}
                  </p>
                  {cheio && (
                    <span style={{ marginTop: 6, display: 'inline-flex' }}>
                      <Chip cor="orange" icon={<TriangleAlert size={13} />}>
                        No limite
                      </Chip>
                    </span>
                  )}
                </div>
              </div>
              <div className="bar-head">
                <span>Casos ativos</span>
                <span className={cheio ? 'c-orange' : ''}>{e.casos} de 7</span>
              </div>
              <Progresso valor={e.casos} total={7} cor={cheio ? 'orange' : undefined} />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '10px 0 18px' }}>
                {e.tipos.map((t) => (
                  <span key={t} className="pill-soft">
                    {t}
                  </span>
                ))}
              </div>
              <div className="bar-head">
                <span>Horas de prática</span>
                <span>{e.horas} de 200</span>
              </div>
              <Progresso valor={e.horas} total={200} cor="green" />
              <dl className="dl" style={{ gridTemplateColumns: '94px 1fr', marginTop: 18 }}>
                <dt>Atende</dt>
                <dd>{e.atende}</dd>
                <dt>Supervisão</dt>
                <dd>{e.supervisao}</dd>
              </dl>
            </article>
          )
        })}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <a className="btn btn-outline" href="#/estagios/supervisao" onClick={() => setToast('')}>
          <UsersRound size={18} /> Agenda de supervisão
        </a>
      </div>
    </>
  )
}

/* ---------- 13 Alocar caso ---------- */
const SUGERIDOS = [
  { nome: 'Rafael Teixeira', sub: 'Atende às terças à tarde · 3 de 7 casos · já acompanha 1 caso familiar', ok: true },
  { nome: 'Tomás Ferreira', sub: '4 de 7 casos · não atende às terças', ok: false },
  { nome: 'Júlia Moraes', sub: '7 de 7 casos com as avaliações · não atende às terças', ok: false },
  { nome: 'Beatriz Kunz', sub: 'No limite: 7 de 7 casos', ok: false },
]

export function Alocar() {
  const { estagiarios, setEstagiarios, setCamilaAlocada, setToast } = useApp()
  const [sel, setSel] = useState('Rafael Teixeira')
  const [data, setData] = useState('Ter 13/10/2026 · 14:00 · Sala 4')
  const est = estagiarios.find((e) => e.nome === sel)!
  const primeiro = sel.split(' ')[0]
  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 3 · Etapa 1 de 2" title="Alocar caso" sub="O sistema cruza a disponibilidade do paciente, a agenda e a carga de cada estagiário. A preceptora decide." />
      <Paciente sigla="CD" nome="Camila R. Duarte e filha · família" meta="TR-2026-208 · triagem em 26/09 · (51) *****-7731">
        <Tag>Familiar/coletiva</Tag>
        <span className="pill-soft">
          <Clock size={15} style={{ marginRight: 6 }} /> Terças · tarde
        </span>
        <Chip cor="orange" icon={<Clock size={13} />}>
          9 dias aguardando
        </Chip>
      </Paciente>
      <div className="grid-half">
        <section className="card">
          <CardHead icon={<UsersRound size={18} />} title="Estagiários sugeridos" sub="Ordem: disponibilidade, depois menor carga." />
          <div className="checks" role="radiogroup" aria-label="Estagiário para o caso">
            {SUGERIDOS.map((s) => (
              <label key={s.nome} className={`check-card ${sel === s.nome ? 'on' : ''} ${s.ok || sel === s.nome ? '' : 'disabled'}`}>
                <input type="radio" name="estagiario" checked={sel === s.nome} onChange={() => setSel(s.nome)} />
                <span>
                  <span className="cc-title" style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    {s.nome}
                    {s.ok && (
                      <Chip cor="green" icon={<CircleCheck size={13} />}>
                        Sugerido
                      </Chip>
                    )}
                  </span>
                  <span className="cc-sub" style={{ display: 'block' }}>
                    {s.sub}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </section>
        <aside className="card" style={{ border: '2px solid var(--primary)' }} aria-live="polite">
          <h2 className="card-title" style={{ fontSize: 16 }}>
            Alocar a {sel}?
          </h2>
          <p className="small muted" style={{ fontSize: 13.5, margin: '8px 0 16px', lineHeight: 1.55 }}>
            O caso entra na agenda de {primeiro}, que fica com {est.casos + 1} de 7 casos.
            {est.casos + 1 > 7 && <strong className="c-red"> Passa do limite.</strong>} A troca de estagiário fica registrada no histórico.
          </p>
          <div className="field">
            <label className="field-label" htmlFor="primeira">
              Primeira consulta
            </label>
            <input id="primeira" className="input" value={data} onChange={(e) => setData(e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 16 }}>
            <a className="btn btn-neutral" href="#/estagios">
              Cancelar
            </a>
            <button
              className="btn btn-primary"
              onClick={() => {
                setEstagiarios(estagiarios.map((e) => (e.nome === sel ? { ...e, casos: e.casos + 1, tipos: e.tipos.map((t) => (t.startsWith('Familiar') ? `Familiar ${Number(t.split(' ')[1]) + 1}` : t)) } : e)))
                setCamilaAlocada(true)
                setToast(`Caso alocado a ${sel}. Primeira consulta: ${data}.`)
                go('/estagios')
              }}
            >
              <Check size={18} /> Alocar caso
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}

/* ---------- 14 Supervisão ---------- */
const SEMANA = [
  { dia: 'Seg 05', eventos: [{ h: '10:00', t: 'Grupo · infantil', p: 'Júlia, Tomás', nomes: ['Júlia Moraes', 'Tomás Ferreira'], sala: 'Sala de reuniões 2', titulo: 'Seg 05/10 · 10:00 · grupo infantil' }, { h: '16:00', t: 'Individual', p: 'Beatriz', nomes: ['Beatriz Kunz'], sala: 'Sala de reuniões 1', titulo: 'Seg 05/10 · 16:00 · individual' }] },
  { dia: 'Ter 06', eventos: [{ h: '16:00', t: 'Individual', p: 'Rafael', nomes: ['Rafael Teixeira'], sala: 'Sala de reuniões 1', titulo: 'Ter 06/10 · 16:00 · individual' }] },
  { dia: 'Qua 07', eventos: [{ h: '10:00', t: 'Grupo · adulto', p: 'Beatriz, Rafael', nomes: ['Beatriz Kunz', 'Rafael Teixeira'], sala: 'Sala de reuniões 2', titulo: 'Qua 07/10 · 10:00 · grupo adulto' }] },
  { dia: 'Qui 08', eventos: [{ h: '14:00', t: 'Grupo · avaliação', p: 'Júlia, Beatriz, Tomás', nomes: ['Júlia Moraes', 'Beatriz Kunz', 'Tomás Ferreira'], sala: 'Sala de reuniões 2', titulo: 'Qui 08/10 · 14:00 · grupo avaliação' }] },
  { dia: 'Sex 09', eventos: [] },
]

export function Supervisao() {
  const { estagiarios, setEstagiarios, supervisaoRegistrada, setSupervisaoRegistrada, setToast } = useApp()
  const [ev, setEv] = useState(SEMANA[0].eventos[0])
  const [presentes, setPresentes] = useState<string[]>(SEMANA[0].eventos[0].nomes)
  const [casos, setCasos] = useState('AV-2026-031, AV-2026-034')
  const [dur, setDur] = useState('2 horas')
  const horas = Number(dur.split(' ')[0])

  function escolher(e: (typeof SEMANA)[number]['eventos'][number]) {
    setEv(e)
    setPresentes(e.nomes)
  }
  return (
    <>
      <PageHead back={VOLTAR} eyebrow="Fluxo 3 · Etapa 2 de 2" title="Supervisão" sub="Agenda da semana e registro de presença. As horas de supervisão entram no total do estagiário." />
      <div className="week">
        {SEMANA.map((d, i) => (
          <div key={d.dia} className={`day ${i === 0 ? 'today' : ''}`}>
            <div className="day-head">
              <span>{d.dia}</span>
              {i === 0 && (
                <Chip cor="blue">
                  <span style={{ fontFamily: 'var(--font-body)', textTransform: 'none' }}>Hoje</span>
                </Chip>
              )}
            </div>
            {d.eventos.length === 0 && <p className="small muted">Sem supervisão</p>}
            {d.eventos.map((e) => (
              <button
                key={e.h + e.t}
                className="ev"
                style={{ width: '100%', textAlign: 'left', border: 0, borderLeft: '4px solid #38515f' }}
                onClick={() => escolher(e)}
                aria-pressed={ev === e}
              >
                <span className="ev-time" style={{ display: 'block' }}>
                  {e.h}
                </span>
                <span className="ev-title" style={{ display: 'block' }}>
                  {e.t}
                </span>
                <span style={{ display: 'block' }}>{e.p}</span>
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="grid-half">
        <section className="card">
          <CardHead icon={<UsersRound size={18} />} title={`Registrar · ${ev.titulo}`} sub={`${ev.sala} · ${dur}`} />
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="field-label" style={{ marginBottom: 8 }}>
              Presença
            </legend>
            <div className="checks">
              {ev.nomes.map((n) => {
                const e = estagiarios.find((x) => x.nome === n)!
                const on = presentes.includes(n)
                return (
                  <label key={n} className={`check-card ${on ? 'on' : ''}`}>
                    <input type="checkbox" checked={on} onChange={() => setPresentes(on ? presentes.filter((p) => p !== n) : [...presentes, n])} />
                    <span>
                      <span className="cc-title" style={{ display: 'block' }}>
                        {n}
                      </span>
                      <span className="cc-sub" style={{ display: 'block' }}>
                        {e.horas} de 200 horas
                      </span>
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
          <div className="form-grid" style={{ marginTop: 18 }}>
            <div className="field">
              <label className="field-label" htmlFor="casos">
                Casos discutidos
              </label>
              <input id="casos" className="input mono-input" value={casos} onChange={(e) => setCasos(e.target.value)} />
              <span className="hint">Só os códigos. A discussão fica no registro de supervisão em papel.</span>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="dur-sup">
                Duração
              </label>
              <div className="select-wrap">
                <select id="dur-sup" className="select" value={dur} onChange={(e) => setDur(e.target.value)}>
                  <option>1 horas</option>
                  <option>2 horas</option>
                  <option>3 horas</option>
                </select>
                <ChevronDown size={18} />
              </div>
            </div>
          </div>
          <button
            className="btn btn-primary"
            style={{ marginTop: 18 }}
            disabled={supervisaoRegistrada || presentes.length === 0}
            onClick={() => {
              setEstagiarios(estagiarios.map((e) => (presentes.includes(e.nome) ? { ...e, horas: e.horas + horas } : e)))
              setSupervisaoRegistrada(true)
              setToast(`Supervisão registrada. +${horas} h para ${presentes.map((p) => p.split(' ')[0]).join(' e ')}.`)
            }}
          >
            <Check size={18} /> {supervisaoRegistrada ? 'Supervisão registrada' : 'Registrar e somar horas'}
          </button>
        </section>
        <div className="stack">
          <section className="card">
            <CardHead icon={<GraduationCap size={18} />} title="Horas do grupo" sub="Meta do semestre: 200 h" />
            {ev.nomes.map((n) => {
              const e = estagiarios.find((x) => x.nome === n)!
              return (
                <div key={n} style={{ marginBottom: 12 }}>
                  <div className="bar-head">
                    <span>{n}</span>
                    <span style={{ fontWeight: 400 }}>
                      {e.horas} h
                    </span>
                  </div>
                  <Progresso valor={e.horas} total={200} cor="green" />
                </div>
              )
            })}
          </section>
          <a className="btn btn-outline btn-block" href="#/estagios/semana">
            Ver semana de Júlia <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </>
  )
}

/* ---------- 15 Minha semana ---------- */
const MINHA = [
  {
    dia: 'Seg 05',
    evs: [
      { h: '10:00', t: 'Supervisão em grupo', d: 'Sala de reuniões 2', sup: true },
      { h: '14:00', t: 'Ana B. Costa', d: 'Consulta adulta · Sala 2' },
      { h: '15:00', t: 'Joana L. Vieira', d: 'Cancelada pela paciente' },
    ],
  },
  { dia: 'Ter 06', evs: [], vazio: 'Sem atendimentos. Dia de estudo.' },
  {
    dia: 'Qua 07',
    evs: [
      { h: '14:00', t: 'Lucas M. Rocha', d: 'Entrevista com responsável' },
      { h: '15:30', t: 'Bruno C. Melo', d: 'Consulta adulta · Sala 2' },
    ],
  },
  { dia: 'Qui 08', evs: [{ h: '14:00', t: 'Supervisão · avaliação', d: 'Sala de reuniões 2', sup: true }] },
  { dia: 'Sex 09', evs: [{ h: '09:00', t: 'Lucas M. Rocha', d: 'Testagem · WISC-IV' }] },
]

export function MinhaSemana() {
  const { estagiarios } = useApp()
  const julia = estagiarios.find((e) => e.nome === 'Júlia Moraes')!
  return (
    <>
      <PageHead eyebrow="Fluxo 3 · Visão da estagiária" title="Minha semana" sub="Atendimentos, testagens e supervisões em um lugar, com as horas do semestre." />
      <div className="stats">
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
            <div style={{ marginTop: 6 }}>
              <Progresso valor={julia.horas} total={200} cor="green" />
            </div>
          }
        />
        <Stat icon={<User {...I} />} label="Atendimento" value="98 h" cap="consultas adultas e infantis" cor="c-text" />
        <Stat icon={<FlaskConical {...I} />} label="Avaliação" value="24 h" cap="testagens e laudos" cor="c-text" />
        <Stat icon={<UsersRound {...I} />} label="Supervisão" value={`${julia.horas - 122} h`} cap="validadas pela preceptora" cor="c-text" />
      </div>
      <div className="week">
        {MINHA.map((d, i) => (
          <div key={d.dia} className={`day ${i === 0 ? 'today' : ''}`} style={{ minHeight: 306 }}>
            <div className="day-head">
              <span>{d.dia}</span>
              {i === 0 && (
                <Chip cor="blue">
                  <span style={{ fontFamily: 'var(--font-body)', textTransform: 'none' }}>Hoje</span>
                </Chip>
              )}
            </div>
            {d.vazio && <p className="small muted">{d.vazio}</p>}
            {d.evs.map((e) => (
              <div key={e.h} className={`ev ${e.sup ? '' : 'gray'}`}>
                <span className="ev-time" style={{ display: 'block' }}>
                  {e.h}
                </span>
                <span className="ev-title" style={{ display: 'block' }}>
                  {e.t}
                </span>
                <span style={{ display: 'block' }}>{e.d}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="note">
        <Info size={16} />
        <span>Horas só contam depois que a preceptora registra a supervisão ou a sessão. Você vê, mas não edita o total.</span>
      </div>
    </>
  )
}
