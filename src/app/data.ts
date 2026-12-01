export type PerfilId = 'preceptora' | 'recepcao' | 'estagiaria' | 'paciente'

export const perfis: Record<PerfilId, { nome: string; papel: string; curto: string }> = {
  preceptora: { nome: 'Dra. Helena Prates', papel: 'Preceptora', curto: 'Preceptora' },
  recepcao: { nome: 'Sônia Duarte', papel: 'Recepção', curto: 'Recepção' },
  estagiaria: { nome: 'Júlia Moraes', papel: 'Estagiária de Psicologia', curto: 'Estagiária' },
  paciente: { nome: 'Carla M. Rocha', papel: 'Paciente (responsável)', curto: 'Paciente' },
}

export type StatusAgenda = 'confirmada' | 'lembrete' | 'remarcacao' | 'cancelada' | 'agendada'

export interface Consulta {
  hora: string
  paciente: string
  tipo: string
  profissional: string
  sala: string
  status: StatusAgenda
}

export const agendaHoje: Consulta[] = [
  { hora: '08:00', paciente: 'Ana B. Costa', tipo: 'Consulta adulta', profissional: 'Beatriz Kunz', sala: 'Sala 1', status: 'confirmada' },
  { hora: '09:00', paciente: 'Lucas M. Rocha', tipo: 'Testagem · WISC-IV', profissional: 'Júlia Moraes', sala: 'Sala 3', status: 'confirmada' },
  { hora: '10:30', paciente: 'Família Duarte Silva', tipo: 'Familiar/coletiva', profissional: 'Rafael Teixeira', sala: 'Sala 4', status: 'lembrete' },
  { hora: '13:30', paciente: 'Henrique S. Prado', tipo: 'Consulta infantil', profissional: 'Tomás Ferreira', sala: 'Sala 3', status: 'remarcacao' },
  { hora: '14:00', paciente: 'Marcos A. Pereira', tipo: 'Consulta adulta', profissional: 'Beatriz Kunz', sala: 'Sala 1', status: 'agendada' },
  { hora: '15:00', paciente: 'Joana L. Vieira', tipo: 'Consulta adulta', profissional: 'Júlia Moraes', sala: 'Sala 2', status: 'cancelada' },
]

/** Totais do dia inteiro (26 consultas de Psicologia); a lista mostra as próximas. */
export const totaisDia = { confirmada: 18, lembrete: 5, remarcacao: 2, cancelada: 1 }

export type EtapaLaudo = 'solicitada' | 'testagem' | 'redacao' | 'revisao' | 'ajustes' | 'aprovado' | 'entregue'

export interface Avaliacao {
  id: string
  paciente: string
  idade: string
  documento: string
  responsavel: string
  etapa: EtapaLaudo
  prazo: string
}

export const avaliacoesIniciais: Avaliacao[] = [
  { id: 'AV-2026-031', paciente: 'Lucas M. Rocha', idade: '9 anos', documento: 'Laudo para a escola', responsavel: 'Júlia Moraes', etapa: 'solicitada', prazo: 'Entrega até 04/11' },
  { id: 'AV-2026-029', paciente: 'Fernanda T. Alves', idade: '41 anos', documento: 'Laudo para cirurgia bariátrica', responsavel: 'Beatriz Kunz', etapa: 'revisao', prazo: 'Entrega até 10/10' },
  { id: 'AV-2026-034', paciente: 'Pedro H. Nunes', idade: '8 anos', documento: 'Relatório para a escola', responsavel: 'Tomás Ferreira', etapa: 'testagem', prazo: 'Entrega até 12/11' },
  { id: 'AV-2026-036', paciente: 'Rosa M. Lima', idade: '68 anos', documento: 'Relatório para médico de família', responsavel: 'Beatriz Kunz', etapa: 'ajustes', prazo: 'Entrega até 20/10' },
  { id: 'AV-2026-022', paciente: 'Caio B. Freitas', idade: '27 anos', documento: 'Laudo para concurso', responsavel: 'Júlia Moraes', etapa: 'entregue', prazo: 'Entregue 28/09' },
]

export type StatusEnc = 'sem-retorno' | 'rascunho' | 'retorno' | 'agendado' | 'regulacao' | 'validacao' | 'validado'

export interface Encaminhamento {
  id: string
  paciente: string
  tipo: 'ESP' | 'MED'
  destino: string
  via: string
  por: string
  status: StatusEnc
  tempo: string
}

export const encaminhamentosIniciais: Encaminhamento[] = [
  { id: 'EN-2026-112', paciente: 'Marcos A. Pereira', tipo: 'ESP', destino: 'Psiquiatria · ambulatório', via: 'via GERCON', por: 'Beatriz Kunz', status: 'sem-retorno', tempo: '34 dias' },
  { id: 'EN-2026-131', paciente: 'Pedro H. Nunes', tipo: 'ESP', destino: 'Neuropediatria', via: 'via GERCON', por: 'Tomás Ferreira', status: 'rascunho', tempo: 'hoje' },
  { id: 'EN-2026-118', paciente: 'Lucas M. Rocha', tipo: 'MED', destino: 'Audiometria', via: 'via Médico de família', por: 'Júlia Moraes', status: 'retorno', tempo: '21 dias' },
  { id: 'EN-2026-109', paciente: 'Rosa M. Lima', tipo: 'ESP', destino: 'Neurologia', via: 'via GERCON', por: 'Beatriz Kunz', status: 'agendado', tempo: 'Consulta 20/10' },
  { id: 'EN-2026-124', paciente: 'Ana B. Costa', tipo: 'MED', destino: 'Exames de sangue (TSH)', via: 'via Médico de família', por: 'Beatriz Kunz', status: 'regulacao', tempo: '12 dias' },
]

export interface Estagiario {
  sigla: string
  nome: string
  semestre: string
  casos: number
  tipos: string[]
  horas: number
  atende: string
  supervisao: string
}

export const estagiariosIniciais: Estagiario[] = [
  { sigla: 'JM', nome: 'Júlia Moraes', semestre: '9º semestre', casos: 7, tipos: ['Adulto 3', 'Infantil 2', 'Avaliação 2'], horas: 142, atende: 'Seg e qua · tarde', supervisao: 'Seg 05/10 · 10:00' },
  { sigla: 'RT', nome: 'Rafael Teixeira', semestre: '8º semestre', casos: 3, tipos: ['Adulto 2', 'Familiar 1'], horas: 96, atende: 'Ter e qui · manhã e tarde', supervisao: 'Ter 06/10 · 16:00' },
  { sigla: 'BK', nome: 'Beatriz Kunz', semestre: '9º semestre', casos: 7, tipos: ['Adulto 4', 'Infantil 1', 'Familiar 1', 'Avaliação 1'], horas: 171, atende: 'Seg a sex · manhã', supervisao: 'Qua 07/10 · 10:00' },
  { sigla: 'TF', nome: 'Tomás Ferreira', semestre: '8º semestre', casos: 4, tipos: ['Adulto 1', 'Infantil 2', 'Avaliação 1'], horas: 88, atende: 'Qua e sex · tarde', supervisao: 'Seg 05/10 · 10:00' },
]
