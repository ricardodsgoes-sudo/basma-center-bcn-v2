# Basma Center V2

Landing page one-page para Basma Center BCN, feita em Next.js 16, React 19, TypeScript, Tailwind CSS 4 e Lenis.

## Rodar local

```bash
npm install
npm run dev
```

Abra `http://localhost:3000/es`.

## Build local

```bash
npm run build
```

## Deploy na Cloudflare

Este projeto ja esta configurado com `@opennextjs/cloudflare` e `wrangler`.

Build command na Cloudflare:

```bash
npm run cf:build
```

Output/build directory:

```bash
.open-next
```

Para testar localmente no runtime da Cloudflare:

```bash
npm run cf:preview
```

Para publicar via Wrangler:

```bash
npm run cf:deploy
```

## Estrutura

```txt
src/app/[locale]/page.tsx      Landing page
src/app/globals.css            Estilos globais
src/components/SmoothScroll.tsx Lenis
src/i18n/config.ts             Locales es/ca
src/middleware.ts              Redireciona / para /es
public/images                  Imagens otimizadas
```

## Observacoes

- A rota raiz redireciona para `/es`.
- Os textos atuais estao em espanhol.
- O projeto usa `next/image` e imagens `.webp`.
- Arquivos de build, screenshots locais e logs ficam fora do Git pelo `.gitignore`.
