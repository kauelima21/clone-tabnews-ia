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

## GitHub Flow

Siga o GitHub Flow em toda alteração, inclusive na documentação.

1. Antes de começar, volte para a `main` com `git switch main` e atualize-a com `git pull --ff-only origin main`. Crie a branch de trabalho a partir dessa `main` atualizada.
2. Faça os commits na branch de trabalho, publique-a no `origin` e abra um pull request para a `main`. Aguarde todas as verificações do CI passarem antes do merge.
3. Após confirmar o merge, volte para a `main` e atualize-a novamente. Exclua a branch de trabalho local. Se ela ainda existir no `origin`, exclua também a branch remota.

## Convenções

- Idioma: interface, comentários e mensagens de commit em português (pt-BR)
- Toda rota deve ter pelo menos um teste E2E que faça uma requisição HTTP ao servidor Next.js real e use o PostgreSQL real. Não use mocks do servidor nem do banco de dados.
