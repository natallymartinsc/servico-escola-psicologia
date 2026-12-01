# Serviço-escola de Psicologia · UFCSPA

Protótipo navegável do sistema do Serviço-escola de Psicologia da Clínica da Família (Centro de Saúde UFCSPA), feito para a disciplina de Interação Humano-Computador (2026). A interface reproduz as 19 telas do Figma do grupo. Os dados são fictícios.

**Site:** https://natallymartinsc.github.io/servico-escola-psicologia/

## Perfis

Troque o perfil no seletor do canto superior direito. Cada perfil vê só o que precisa; telas de outro perfil mostram a tela restrita.

| Perfil | Pessoa | Começa em |
| --- | --- | --- |
| Preceptora | Dra. Helena Prates | Psicologia hoje |
| Recepção | Sônia Duarte | Psicologia hoje |
| Estagiária | Júlia Moraes | Meu dia |
| Paciente (responsável) | Carla M. Rocha | Tela da família |

## Fluxos

1. **Laudos e testagens:** planejar avaliação → sessões de testagem → redigir laudo → revisar e assinar → agendar devolutiva → tela da família.
2. **Encaminhamentos:** novo → validar → envio e retorno (protocolo GERCON).
3. **Estágios e supervisão:** painel de estagiários → alocar caso → supervisão; e a minha semana da estagiária.

## Acessibilidade

Botão **Aa** aumenta o texto e o botão de contraste ativa alto contraste. Navegação por teclado, foco visível, rótulos para leitor de tela e status que não dependem só da cor.

## Rodar localmente

```bash
npm install
npm run dev
```

## Deploy

Cada push na `main` roda `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages.

Felipe Viegas, Bianca Siega e Natally Martins.
