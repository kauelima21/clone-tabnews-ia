# clone-tabnews-ia

Implementação do [tabnews.com.br](https://www.tabnews.com.br) para o [curso.dev](https://curso.dev) utilizando agentes de IA.

## Conexão com o PostgreSQL

Quando definida e não vazia, `DATABASE_URL` tem prioridade sobre as variáveis `POSTGRES_*` na aplicação e nos testes. A conexão por URL usa SSL por padrão e respeita o parâmetro `sslmode` da URL. Para usar o banco local sem SSL por URL, inclua `?sslmode=disable`.

## Banco de dados local

O repositório já inclui o [`.env.development`](.env.development) com as credenciais compartilhadas do PostgreSQL para desenvolvimento local e testes. Não reutilize essas credenciais em produção.

Com o Docker em execução, inicie o PostgreSQL 19.0 na raiz do projeto.

```bash
docker compose --env-file .env.development up -d --wait
```

Por padrão, o banco `tabnews` fica disponível em `127.0.0.1:5432`. As credenciais são aplicadas na criação do banco. Alterar a senha no arquivo depois disso não atualiza a senha no PostgreSQL.

Para parar o banco e manter os dados no volume `postgres-data`, execute

```bash
docker compose --env-file .env.development down
```
