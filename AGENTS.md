<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Sobre o projeto

Este repositório implementa um clone do [TabNews](https://tabnews.com.br) para o curso [curso.dev](https://curso.dev), construído com o auxílio de agentes de IA.

## Stack

- **Next.js** (App Router, diretório `app/`) com **React** e **TypeScript** (modo `strict`)
- **Tailwind CSS** para estilização
- **ESLint** para linting
- Alias de import `@/*` apontando para a raiz do projeto (ver `tsconfig.json`)

## Convenções

- Siga o App Router do Next.js (`app/layout.tsx`, `app/page.tsx`, etc.) em vez de padrões do Pages Router.
- Priorize Server Components por padrão; use Client Components (`"use client"`) apenas quando houver necessidade real de interatividade/estado no navegador.
- Mantenha a tipagem estrita do TypeScript — evite `any` e desabilitar checagens do `strict`.
