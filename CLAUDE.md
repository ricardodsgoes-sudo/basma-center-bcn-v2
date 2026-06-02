# Basma Center BCN - versao-2

Site de medicina estetica em Barcelona. Landing page one-page em Next.js 16 + Tailwind CSS 4.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4 via `@import "tailwindcss"`
- Lenis para smooth scroll
- Motion disponivel para animacoes
- OpenNext + Wrangler para Cloudflare

## Comandos

```bash
npm install
npm run dev
npm run build
npm run cf:build
npm run cf:preview
npm run cf:deploy
```

## Estrutura

```txt
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
    globals.css
  components/
    SmoothScroll.tsx
  i18n/
    config.ts
public/
  images/
  logo.svg
```

## Convencoes

- Manter a landing em `src/app/[locale]/page.tsx` enquanto a pagina continuar simples.
- Manter estilos em `src/app/globals.css`.
- Usar Server Components por padrao.
- Usar Client Component somente quando for necessario, como em `SmoothScroll.tsx`.
- Usar imagens com `next/image`.
- Evitar bibliotecas novas sem necessidade real.

## Cloudflare

Arquivos principais:

```txt
open-next.config.ts
wrangler.jsonc
```

Build command recomendado para Cloudflare:

```bash
npm run cf:build
```

O build da Cloudflare gera `.open-next/`, que nao deve ser commitado.
