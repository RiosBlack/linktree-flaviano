# 2026-12-03 — logo do Google e modal mais robusto

- O ícone do botão “Avalie-nos” agora é a logo colorida do Google, no lugar da estrela.
- O modal “Avalie-nos” abre por delegação de clique e tem fallback para navegadores embutidos sem `showModal()` (ex.: Instagram em aparelhos antigos).
- Causa real do modal não abrir no Vercel: a CSP de `vercel.json` (`default-src 'self'`) bloqueava o script inline. `astro.config.mjs` agora usa `assetsInlineLimit: 0`, e o script sai como arquivo separado em `/_astro/`.
