# Serviço-escola de Psicologia · UFCSPA

Protótipo navegável do sistema do Serviço-escola de Psicologia, feito para a disciplina de Interação Humano-Computador (UFCSPA, 2026). Os dados são fictícios e os pacientes aparecem só pelas iniciais.

## O que dá para fazer

- **Perfil de estagiário:** painel com alertas por nível, resumo da semana e lista de pacientes; registrar sessão, salvar rascunho e enviar para supervisão; sinalizar risco (gera alerta crítico).
- **Perfil de supervisora:** painel com todos os estagiários, Central de Alertas com filtros, janela de alerta crítico com confirmação de leitura, e validação ou devolução de registros.
- **Prontuário:** linha do tempo com atendimentos e testagens, abas de plano terapêutico, testagens, anexos e encerramento/transferência.

Troque o perfil no seletor do canto superior direito.

## Decisões de interface

- Só desktop, adaptando de 1280 px até monitores Full HD (abaixo de 1366 px o menu mostra só os ícones).
- Cores com contraste WCAG AA: vermelho dos botões em `#B83232` e textos de atenção em `#9A6700`.
- Navegação por teclado, foco visível, rótulos para leitor de tela e alertas que não dependem só da cor.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Cada push na `main` roda o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages.

Autoras e autor: Felipe Viegas, Bianca Siega e Natally Martins.
