export type Perfil = 'estagiario' | 'supervisor'

export type StatusRegistro = 'rascunho' | 'aguardando' | 'validado' | 'falta'
export type StatusTestagem = 'pendente' | 'concluida' | null
export type NivelAlerta = 'critico' | 'atencao' | 'informativo'

export interface Paciente {
  id: string
  iniciais: string
  tipo: 'Psicoterapia' | 'Avaliação'
  modalidade: string
  estagiario: string
  testagem: StatusTestagem
}

export interface Evento {
  id: string
  pacienteId: string
  tipo: 'sessao' | 'testagem' | 'acolhimento'
  numero?: number
  data: string // AAAA-MM-DD
  status: StatusRegistro | 'concluida'
  nota: string
  demanda?: string
  intervencoes?: string
  evolucao?: string
  plano?: string
  modalidade?: string
  comparecimento?: string
  comentarioSupervisor?: string
}

export interface Alerta {
  id: string
  nivel: NivelAlerta
  titulo: string
  detalhe: string
  pacienteId?: string
  estagiario: string
  quando: string
  lido: boolean
  resolvido: boolean
}

export const ESTAGIARIO_ATUAL = 'J. Silva'
export const SUPERVISORA = 'Profa. M. Costa'

export const estagiarios = ['J. Silva', 'P. Lima', 'A. Souza']

export const pacientesIniciais: Paciente[] = [
  { id: 'rm', iniciais: 'R.M.', tipo: 'Psicoterapia', modalidade: 'Psicoterapia individual', estagiario: 'J. Silva', testagem: null },
  { id: 'ap', iniciais: 'A.P.', tipo: 'Avaliação', modalidade: 'Avaliação psicológica', estagiario: 'J. Silva', testagem: 'pendente' },
  { id: 'ls', iniciais: 'L.S.', tipo: 'Psicoterapia', modalidade: 'Psicoterapia individual', estagiario: 'J. Silva', testagem: 'concluida' },
  { id: 'cf', iniciais: 'C.F.', tipo: 'Psicoterapia', modalidade: 'Psicoterapia individual', estagiario: 'J. Silva', testagem: 'concluida' },
  { id: 'to', iniciais: 'T.O.', tipo: 'Psicoterapia', modalidade: 'Psicoterapia individual', estagiario: 'P. Lima', testagem: null },
  { id: 'mb', iniciais: 'M.B.', tipo: 'Avaliação', modalidade: 'Avaliação psicológica', estagiario: 'A. Souza', testagem: 'pendente' },
]

export const eventosIniciais: Evento[] = [
  { id: 'e1', pacienteId: 'ls', tipo: 'acolhimento', data: '2026-10-01', status: 'validado', nota: 'Primeiro contato e contrato terapêutico' },
  { id: 'e2', pacienteId: 'ls', tipo: 'sessao', numero: 3, data: '2026-10-22', status: 'falta', nota: 'Justificada por telefone' },
  { id: 'e3', pacienteId: 'ls', tipo: 'sessao', numero: 4, data: '2026-10-29', status: 'validado', nota: 'Validado por Profa. M. Costa', demanda: 'Ansiedade em situações sociais no trabalho.', intervencoes: 'Escuta, psicoeducação sobre ansiedade.', evolucao: 'Relata melhora no sono.', plano: 'Retomar registro de pensamentos.' },
  { id: 'e4', pacienteId: 'ls', tipo: 'testagem', data: '2026-10-29', status: 'concluida', nota: 'Instrumento aplicado e corrigido' },
  { id: 'e5', pacienteId: 'ls', tipo: 'sessao', numero: 5, data: '2026-11-05', status: 'validado', nota: 'Validado por Profa. M. Costa em 07/11', demanda: 'Conflitos com a chefia.', intervencoes: 'Reestruturação cognitiva.', evolucao: 'Consegue nomear gatilhos.', plano: 'Treino assertivo.' },
  { id: 'e6', pacienteId: 'ls', tipo: 'sessao', numero: 6, data: '2026-11-12', status: 'rascunho', nota: 'Em edição pelo estagiário', demanda: 'Relato sobre dificuldades de adaptação à nova rotina…', intervencoes: 'Escuta, psicoeducação, …', evolucao: '', plano: '', modalidade: 'Individual', comparecimento: 'Presente' },
  { id: 'e7', pacienteId: 'rm', tipo: 'sessao', numero: 7, data: '2026-10-28', status: 'validado', nota: 'Validado por Profa. M. Costa' },
  { id: 'e8', pacienteId: 'ap', tipo: 'sessao', numero: 2, data: '2026-11-11', status: 'aguardando', nota: 'Enviado para supervisão', demanda: 'Queixa de atenção na escola.', intervencoes: 'Anamnese com responsável.', evolucao: '-', plano: 'Aplicar instrumento de atenção.' },
  { id: 'e9', pacienteId: 'cf', tipo: 'sessao', numero: 9, data: '2026-11-13', status: 'validado', nota: 'Validado por Profa. M. Costa' },
  { id: 'e10', pacienteId: 'to', tipo: 'sessao', numero: 4, data: '2026-11-14', status: 'aguardando', nota: 'Enviado para supervisão', demanda: 'Humor deprimido, isolamento.', intervencoes: 'Avaliação de risco.', evolucao: 'Relata ideação passiva.', plano: 'Contato com supervisão e rede.' },
  { id: 'e11', pacienteId: 'mb', tipo: 'sessao', numero: 3, data: '2026-11-10', status: 'aguardando', nota: 'Enviado para supervisão', demanda: 'Dificuldades de aprendizagem.', intervencoes: 'Aplicação de subtestes.', evolucao: '-', plano: 'Correção dos testes.' },
]

export const alertasIniciais: Alerta[] = [
  { id: 'a1', nivel: 'critico', titulo: 'Sinal de risco registrado', detalhe: 'O estagiário P. Lima sinalizou risco no atendimento do paciente T.O.', pacienteId: 'to', estagiario: 'P. Lima', quando: 'Hoje, 09:42', lido: false, resolvido: false },
  { id: 'a2', nivel: 'critico', titulo: '2 faltas consecutivas', detalhe: 'O paciente R.M. faltou às 2 últimas sessões sem justificativa.', pacienteId: 'rm', estagiario: 'J. Silva', quando: 'Ontem, 18:00', lido: true, resolvido: false },
  { id: 'a3', nivel: 'atencao', titulo: '3 registros aguardando validação', detalhe: 'Há registros enviados há mais de 5 dias.', estagiario: 'J. Silva', quando: '13/11', lido: false, resolvido: false },
  { id: 'a4', nivel: 'atencao', titulo: 'Correção de teste pendente', detalhe: 'Paciente A.P. tem instrumento aplicado e ainda não corrigido.', pacienteId: 'ap', estagiario: 'J. Silva', quando: '12/11', lido: false, resolvido: false },
  { id: 'a5', nivel: 'atencao', titulo: 'Reavaliação do plano terapêutico', detalhe: 'Paciente C.F., prevista para 20/11.', pacienteId: 'cf', estagiario: 'J. Silva', quando: '12/11', lido: false, resolvido: false },
  { id: 'a6', nivel: 'informativo', titulo: 'Novo paciente atribuído a P. Lima', detalhe: 'Paciente T.O. entrou na lista de P. Lima.', pacienteId: 'to', estagiario: 'P. Lima', quando: '12/11', lido: true, resolvido: false },
]

export function fmtData(iso: string) {
  const [, m, d] = iso.split('-')
  return `${d}/${m}`
}
