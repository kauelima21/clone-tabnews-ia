# clone-tabnews-ia

Implementação do [tabnews.com.br](https://www.tabnews.com.br) para o [curso.dev](https://curso.dev) utilizando agentes de IA.

## Banco de dados local

Se ainda não tiver um `.env.development` na raiz do projeto, crie o arquivo com as variáveis abaixo e escolha uma senha para o banco local.

```dotenv
POSTGRES_HOST=127.0.0.1
POSTGRES_PORT=5432
POSTGRES_USER=tabnews
POSTGRES_PASSWORD=escolha_uma_senha_local
POSTGRES_DB=tabnews
```

Com o Docker em execução, inicie o PostgreSQL 19.0 na raiz do projeto.

```bash
docker compose --env-file .env.development up -d --wait
```

Por padrão, o banco `tabnews` fica disponível em `127.0.0.1:5432`. As credenciais são aplicadas na criação do banco. Alterar a senha no arquivo depois disso não atualiza a senha no PostgreSQL.

Para parar o banco e manter os dados no volume `postgres-data`, execute

```bash
docker compose --env-file .env.development down
```
