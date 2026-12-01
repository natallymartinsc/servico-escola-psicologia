# Serviço-escola de Psicologia · CSCF UFCSPA

Protótipo navegável (IHC) da interface do Serviço-escola de Psicologia da Clínica da Família — Centro de Saúde UFCSPA.

**Site:** https://natallymartinsc.github.io/servico-escola-psicologia/

## Contas de demonstração

Dados fictícios. A senha é a mesma para todos: `ufcspa123`.

| Usuário | Nome | Perfil |
|---|---|---|
| `sonia.duarte` | Sônia Duarte | Recepção |
| `julia.moraes` | Júlia Moraes | Estagiária de Psicologia |
| `helena.prates` | Dra. Helena Prates | Preceptora |
| `carla.rocha` | Carla M. Rocha | Paciente (responsável) |

## O que tem

- Tela de login; cada perfil vê só as telas que lhe cabem.
- Telas: Hoje, Laudos e testagens, Encaminhamentos, Estágios e supervisão, e tela da família.
- Na redação do laudo, os testes e dados do atendimento abrem num modal, visíveis só para quem atende o paciente.
- **Painel da estagiária** (tela inicial): números rápidos (pacientes ativos, sessões da semana, registros aguardando supervisão, alertas abertos) e lista de pacientes com última sessão, situação do prontuário, testagem, alerta e botão *Registrar sessão* em cada linha.
- **Prontuário de atendimentos**: atendimentos e testagens na mesma linha do tempo; registro curto da sessão (data, modalidade, comparecimento, demanda, intervenções, evolução, plano para a próxima sessão) com fluxo rascunho → aguardando supervisão → validado ou devolvido com comentário. Abas de plano terapêutico, testagens, anexos e encerramento/transferência (o novo estagiário só recebe o histórico depois que a supervisão libera).
- **Sigilo**: o conteúdo clínico só aparece para o estagiário responsável e a supervisão; a recepção vê apenas que a pessoa está em acompanhamento (Resolução CFP nº 001/2009 e LGPD).
- **Alertas em três níveis**, com cor, ícone e lugar diferentes: *crítico* (faixa vermelha fixa no topo e janela ao entrar; só sai com leitura confirmada e ação registrada), *atenção* (faixa amarela no painel e marca na linha do paciente) e *informativo* (só no sino e na Central de Alertas). A Central filtra por nível e por paciente; a preceptora vê os alertas de todos os estagiários.
- Acessibilidade: alto contraste e texto maior (preferência salva no navegador).
- Somente desktop (a partir de 1280 px de largura).

## Arquivos

- `index.html` — página base
- `public/css/estilo.css` — estilos
- `public/js/base.js` — ícones, dados, estado e cabeçalho
- `public/js/telas-hoje-laudos.js` — telas Hoje e Laudos
- `public/js/telas-enc-estagios.js` — telas Encaminhamentos e Estágios
- `public/js/telas-prontuario-alertas.js` — prontuário, painel de pacientes e alertas
- `public/js/app.js` — login, render e eventos

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Cada push na branch `main` gera o build (`npm run build`) e publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.
