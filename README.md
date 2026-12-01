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
- Na redação do laudo, os testes e dados do atendimento aparecem na mesma página, visíveis só para quem atende o paciente.
- Acessibilidade: alto contraste e texto maior (preferência salva no navegador).
- Somente desktop (a partir de 1280 px de largura).

## Arquivos

- `index.html` — página base
- `public/css/estilo.css` — estilos
- `public/js/base.js` — ícones, dados, estado e cabeçalho
- `public/js/telas-hoje-laudos.js` — telas Hoje e Laudos
- `public/js/telas-enc-estagios.js` — telas Encaminhamentos e Estágios
- `public/js/app.js` — login, render e eventos

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Cada push na branch `main` gera o build (`npm run build`) e publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.
