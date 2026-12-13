import { expect, inject, test } from "vitest";

test.each([
  ["/", 200],
  ["/rota-inexistente-para-teste", 404],
])("GET %s retorna HTTP %i", async (rota, statusEsperado) => {
  const endereco = new URL(rota, inject("enderecoDoServidor"));
  const resposta = await fetch(endereco, {
    redirect: "manual",
    signal: AbortSignal.timeout(10_000),
  });

  await resposta.body?.cancel();
  expect(resposta.status).toBe(statusEsperado);
});
