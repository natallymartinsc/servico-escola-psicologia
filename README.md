# Serviço-escola de Psicologia · CSCF UFCSPA

Protótipo navegável (IHC) da interface do Serviço-escola de Psicologia da Clínica da Família — Centro de Saúde UFCSPA.

**Site:** https://natallymartinsc.github.io/servico-escola-psicologia/

## O que tem

- Telas: Hoje, Laudos e testagens, Encaminhamentos, Estágios e supervisão (e tela da família).
- Barra "Roteiro do protótipo" com os três fluxos de teste.
- Troca de perfil (preceptora, estagiário, recepção…).
- Acessibilidade: alto contraste e texto maior (preferência salva no navegador).
- Somente desktop (a partir de 1280 px de largura).

Todos os dados são fictícios.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Cada push na branch `main` gera o build (`npm run build`) e publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.
