# AGENTS.md

## Sobre o projeto

**clone-tabnews-ia**: implementação do [tabnews.com.br](https://www.tabnews.com.br) para o [curso.dev](https://curso.dev), construída com agentes de IA.

## Stack

- Next.js com App Router (diretório `app/`)
- JavaScript puro (sem TypeScript)
- Versões exatas das dependências: ver `package.json`

## Comandos

```bash
npm install
npm run dev     # servidor de desenvolvimento (porta 3000)
npm run build
npm run start
docker compose --env-file .env.development up -d --wait  # inicia o PostgreSQL local
npm test              # build e testes E2E com o PostgreSQL em execução
npm run lint          # ESLint (eslint-config-next + eslint-config-prettier)
npm run format        # formata os arquivos com o Prettier
npm run format:check  # verifica a formatação sem alterar arquivos
```

## Convenções

- Idioma: interface, comentários e mensagens de commit em português (pt-BR)
- Toda rota deve ter pelo menos um teste E2E que faça uma requisição HTTP ao servidor Next.js real e use o PostgreSQL real. Não use mocks do servidor nem do banco de dados.
