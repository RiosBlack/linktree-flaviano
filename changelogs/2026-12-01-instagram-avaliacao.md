# 2026-12-01 — Siga no Instagram e Avalie-nos

- Botão “Siga no Instagram” logo abaixo de “Compre pelo WhatsApp”; abre o perfil `instagram.com/flavianomoveis`.
- Botão “Avalie-nos” abaixo dele; abre um modal com as lojas. Cada loja leva à avaliação no Google Maps.
- Cada loja aceita `placeId` em `src/_data/site.ts` para abrir direto a tela de avaliação. Sem `placeId`, abre a loja no Maps.
- Novos: `src/_components/ReviewModal.astro` (modal com `<dialog>`) e estilos em `src/_styles/global.css`.
- `placeId` preenchido para Valente, Retiro, Santa Luz 1 e Santo Antônio: o modal abre direto a tela de avaliação do Google. Santa Luz 2 e São Domingos não têm ficha própria encontrada no Maps e seguem abrindo a loja no Maps.
