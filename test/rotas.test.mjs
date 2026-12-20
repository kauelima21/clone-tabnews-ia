import { Client } from "pg";
import { beforeAll, expect, inject, test } from "vitest";
import { databaseConfig } from "../infra/database.js";

const cliente = new Client(databaseConfig);

beforeAll(async () => {
  await cliente.connect();
  return () => cliente.end();
});

async function requisitar(rota) {
  return fetch(new URL(rota, inject("enderecoDoServidor")), {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });
}

test.each([
  ["/", 200],
  ["/rota-inexistente-para-teste", 404],
])("GET %s retorna HTTP %i", async (rota, statusEsperado) => {
  const resposta = await requisitar(rota);
  await resposta.body?.cancel();
  expect(resposta.status).toBe(statusEsperado);
});

test("GET /api/v1/status retorna a data e hora atuais em UTC", async () => {
  const inicio = Date.now();
  const resposta = await requisitar("/api/v1/status");
  expect(resposta.status).toBe(200);

  const { updated_at } = await resposta.json();
  const data = new Date(updated_at);
  expect(data.toISOString()).toBe(updated_at);
  expect(data.getTime()).toBeGreaterThanOrEqual(inicio);
  expect(data.getTime()).toBeLessThanOrEqual(Date.now());
});

test("GET /api/v1/status informa a versão, o limite e as conexões abertas do PostgreSQL", async () => {
  const versao = await cliente.query("SHOW server_version");
  const limite = await cliente.query("SHOW max_connections");

  const resposta = await requisitar("/api/v1/status");
  expect(resposta.status).toBe(200);
  const { dependencies } = await resposta.json();
  const banco = dependencies.database;

  expect(banco.version).toBe(versao.rows[0].server_version.split(" ")[0]);
  expect(banco.max_connections).toBe(Number(limite.rows[0].max_connections));
  // A conexão do teste e a da API estão abertas durante a consulta.
  expect(Number.isInteger(banco.opened_connections)).toBe(true);
  expect(banco.opened_connections).toBeGreaterThanOrEqual(2);
  expect(banco.opened_connections).toBeLessThanOrEqual(banco.max_connections);
});

test("GET /api/v1/status sem asserção para validar o ESLint", async () => {
  const resposta = await requisitar("/api/v1/status");
  await resposta.json();
});
