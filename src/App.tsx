import { ALargeSmall, ArrowRightToLine, CalendarDays, ChevronDown, CircleCheck, FileText, GraduationCap, Lock } from 'lucide-react'
import type { ReactNode } from 'react'
import { perfis } from './app/data'
import type { PerfilId } from './app/data'
import { go, useRoute } from './app/router'
import { EstadoProvider, useApp } from './app/store'
import { EncEnvio, EncLista, EncNovo, EncValidar } from './screens/Encaminhamentos'
import { Alocar, EstagiosPainel, MinhaSemana, Supervisao } from './screens/Estagios'
import { HojeEstagiaria, HojePreceptora, HojeRecepcao } from './screens/Hoje'
import { Devolutiva, Familia, LaudosLista, Planejar, Redigir, Revisar, Sessoes } from './screens/Laudos'

type Rota = { tela: () => ReactNode; perfis: PerfilId[]; aba: string }

const STAFF: PerfilId[] = ['preceptora', 'recepcao', 'estagiaria']

const rotas: Record<string, Rota> = {
  '/laudos': { tela: LaudosLista, perfis: ['preceptora', 'estagiaria'], aba: 'laudos' },
  '/laudos/planejar': { tela: Planejar, perfis: ['estagiaria', 'preceptora'], aba: 'laudos' },
  '/laudos/sessoes': { tela: Sessoes, perfis: ['estagiaria', 'preceptora'], aba: 'laudos' },
  '/laudos/redigir': { tela: Redigir, perfis: ['estagiaria', 'preceptora'], aba: 'laudos' },
  '/laudos/revisar': { tela: Revisar, perfis: ['preceptora'], aba: 'laudos' },
  '/laudos/devolutiva': { tela: Devolutiva, perfis: ['recepcao', 'preceptora'], aba: 'laudos' },
  '/familia': { tela: Familia, perfis: ['paciente', ...STAFF], aba: '' },
  '/encaminhamentos': { tela: EncLista, perfis: STAFF, aba: 'enc' },
  '/encaminhamentos/novo': { tela: EncNovo, perfis: ['estagiaria', 'preceptora'], aba: 'enc' },
  '/encaminhamentos/validar': { tela: EncValidar, perfis: ['preceptora'], aba: 'enc' },
  '/encaminhamentos/envio': { tela: EncEnvio, perfis: ['recepcao', 'preceptora'], aba: 'enc' },
  '/estagios': { tela: EstagiosPainel, perfis: ['preceptora'], aba: 'est' },
  '/estagios/alocar': { tela: Alocar, perfis: ['preceptora'], aba: 'est' },
  '/estagios/supervisao': { tela: Supervisao, perfis: ['preceptora'], aba: 'est' },
  '/estagios/semana': { tela: MinhaSemana, perfis: ['estagiaria'], aba: 'est' },
}

const abas = [
  { id: 'hoje', href: '/hoje', label: 'Hoje', icon: <CalendarDays size={18} /> },
  { id: 'laudos', href: '/laudos', label: 'Laudos e testagens', icon: <FileText size={18} /> },
  { id: 'enc', href: '/encaminhamentos', label: 'Encaminhamentos', icon: <ArrowRightToLine size={18} /> },
  { id: 'est', href: '/estagios', label: 'Estágios e supervisão', icon: <GraduationCap size={18} /> },
]

function Cabecalho({ aba }: { aba: string }) {
  const { perfil, setPerfil, textoGrande, setTextoGrande, altoContraste, setAltoContraste } = useApp()
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand-row">
          <a className="brand" href="#/hoje">
            <span className="logo" aria-hidden="true">
              Ψ
            </span>
            <span>
              <span className="brand-name" style={{ display: 'block' }}>
                Serviço-escola de Psicologia
              </span>
              <span className="brand-sub">Clínica da Família · Centro de Saúde UFCSPA</span>
            </span>
          </a>
          <div className="top-actions">
            <label className="perfil">
              <span className="perfil-label">PERFIL</span>
              <select
                value={perfil}
                onChange={(e) => {
                  const p = e.target.value as PerfilId
                  setPerfil(p)
                  go(p === 'paciente' ? '/familia' : '/hoje')
                }}
              >
                {(Object.keys(perfis) as PerfilId[]).map((id) => (
                  <option key={id} value={id}>
                    {perfis[id].nome} · {perfis[id].papel}
                  </option>
                ))}
              </select>
              <ChevronDown size={20} />
            </label>
            <button className="icon-btn" aria-pressed={textoGrande} aria-label="Aumentar o tamanho do texto" title="Texto maior" onClick={() => setTextoGrande(!textoGrande)}>
              <ALargeSmall size={20} />
            </button>
            <button className="icon-btn" aria-pressed={altoContraste} aria-label="Alto contraste" title="Alto contraste" onClick={() => setAltoContraste(!altoContraste)}>
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg>
            </button>
          </div>
        </div>
        {perfil !== 'paciente' ? (
          <nav className="tabs-nav" aria-label="Seções do sistema">
            {abas.map((a) => {
              const href = a.id === 'est' && perfil === 'estagiaria' ? '/estagios/semana' : a.href
              return (
                <a key={a.id} className={`tab-link ${aba === a.id ? 'active' : ''}`} href={`#${href}`} aria-current={aba === a.id ? 'page' : undefined}>
                  {a.icon} {a.label}
                </a>
              )
            })}
          </nav>
        ) : (
          <div style={{ height: 12 }} />
        )}
      </div>
    </header>
  )
}

function Restrita({ para }: { para: PerfilId }) {
  const { perfil, setPerfil } = useApp()
  return (
    <section className="card restrita" aria-labelledby="restrita-t">
      <div className="lock-circle">
        <Lock size={18} />
      </div>
      <h1 id="restrita-t" className="page-title" style={{ fontSize: 28, margin: '0 0 8px' }}>
        Tela restrita
      </h1>
      <p className="muted" style={{ color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 18 }}>
        Esta tela é para {perfis[para].curto}. Você entrou como {perfis[perfil].curto}. Cada perfil vê só o que precisa.
      </p>
      <button className="btn btn-primary" onClick={() => setPerfil(para)}>
        Entrar como {perfis[para].curto} (demonstração)
      </button>
    </section>
  )
}

function Conteudo() {
  const rota = useRoute()
  const { perfil, toast } = useApp()
  let corpo: ReactNode
  let aba = ''
  if (rota === '/hoje' || !rotas[rota]) {
    aba = 'hoje'
    corpo =
      perfil === 'preceptora' ? <HojePreceptora /> : perfil === 'recepcao' ? <HojeRecepcao /> : perfil === 'estagiaria' ? <HojeEstagiaria /> : <Restrita para="preceptora" />
  } else {
    const r = rotas[rota]
    aba = r.aba
    const Tela = r.tela
    corpo = r.perfis.includes(perfil) ? <Tela /> : <Restrita para={r.perfis[0]} />
  }
  if (perfil === 'paciente') aba = ''
  return (
    <>
      <a className="skip" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus() }}>
        Pular para o conteúdo
      </a>
      <Cabecalho aba={aba} />
      <main id="conteudo" className="page" tabIndex={-1} style={{ outline: 'none' }}>
        {corpo}
      </main>
      <div className="toast-region" role="status" aria-live="polite">
        {toast && (
          <div className="toast">
            <CircleCheck size={18} /> {toast}
          </div>
        )}
      </div>
    </>
  )
}

export default function App() {
  return (
    <EstadoProvider>
      <Conteudo />
    </EstadoProvider>
  )
}
