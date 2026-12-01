import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { avaliacoesIniciais, encaminhamentosIniciais, estagiariosIniciais } from './data'
import type { Avaliacao, Encaminhamento, Estagiario, PerfilId } from './data'

export type Presenca = 'compareceu' | 'faltou' | null

function useEstado() {
  const [perfil, setPerfil] = useState<PerfilId>('preceptora')
  const [avaliacoes, setAvaliacoes] = useState<Avaliacao[]>(avaliacoesIniciais)
  const [encaminhamentos, setEncaminhamentos] = useState<Encaminhamento[]>(encaminhamentosIniciais)
  const [estagiarios, setEstagiarios] = useState<Estagiario[]>(estagiariosIniciais)

  // Fluxo 1 · avaliação de Lucas (AV-2026-031)
  const [instrumentos, setInstrumentos] = useState<string[]>(['WISC-IV', 'Figuras Complexas de Rey'])
  const [sessoes, setSessoes] = useState<{ registrada: boolean; presenca: Presenca }[]>([
    { registrada: true, presenca: 'compareceu' },
    { registrada: false, presenca: null },
    { registrada: false, presenca: null },
  ])
  const [secoesProntas, setSecoesProntas] = useState<boolean[]>([true, true, true, true, false, true])
  const [devolutiva, setDevolutiva] = useState<{ agendada: boolean; slot: string }>({ agendada: false, slot: 'Qui 15/10 · 14:30' })
  const [respostaFamilia, setRespostaFamilia] = useState<'lembrete' | 'confirmada' | 'remarcacao' | 'cancelada'>('lembrete')

  // Fluxo 2 · encaminhamento de Pedro (EN-2026-131)
  const [protocolo, setProtocolo] = useState<string | null>(null)

  // Fluxo 3 · alocação e supervisão
  const [camilaAlocada, setCamilaAlocada] = useState(false)
  const [supervisaoRegistrada, setSupervisaoRegistrada] = useState(false)

  // Acessibilidade
  const [textoGrande, setTextoGrande] = useState(false)
  const [altoContraste, setAltoContraste] = useState(false)
  useEffect(() => {
    document.documentElement.classList.toggle('texto-grande', textoGrande)
    document.documentElement.classList.toggle('alto-contraste', altoContraste)
  }, [textoGrande, altoContraste])

  const [toast, setToastRaw] = useState('')
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToastRaw(''), 4500)
    return () => clearTimeout(t)
  }, [toast])

  function atualizarAvaliacao(id: string, patch: Partial<Avaliacao>) {
    setAvaliacoes((as) => as.map((a) => (a.id === id ? { ...a, ...patch } : a)))
  }
  function atualizarEncaminhamento(id: string, patch: Partial<Encaminhamento>) {
    setEncaminhamentos((es) => es.map((e) => (e.id === id ? { ...e, ...patch } : e)))
  }

  return {
    perfil,
    setPerfil,
    avaliacoes,
    atualizarAvaliacao,
    encaminhamentos,
    atualizarEncaminhamento,
    estagiarios,
    setEstagiarios,
    instrumentos,
    setInstrumentos,
    sessoes,
    setSessoes,
    secoesProntas,
    setSecoesProntas,
    devolutiva,
    setDevolutiva,
    respostaFamilia,
    setRespostaFamilia,
    protocolo,
    setProtocolo,
    camilaAlocada,
    setCamilaAlocada,
    supervisaoRegistrada,
    setSupervisaoRegistrada,
    textoGrande,
    setTextoGrande,
    altoContraste,
    setAltoContraste,
    toast,
    setToast: setToastRaw,
  }
}

type Estado = ReturnType<typeof useEstado>
const Ctx = createContext<Estado | null>(null)

export function EstadoProvider({ children }: { children: ReactNode }) {
  const estado = useEstado()
  return <Ctx.Provider value={estado}>{children}</Ctx.Provider>
}

export function useApp() {
  const c = useContext(Ctx)
  if (!c) throw new Error('useApp fora do provider')
  return c
}
