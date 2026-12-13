import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createInterface } from "node:readline";

const nextCli = createRequire(import.meta.url).resolve("next/dist/bin/next");

async function lerEndereco(linhas) {
  for await (const linha of linhas) {
    const endereco = linha.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
    if (endereco) return endereco;
  }

  throw new Error("O Next.js não informou o endereço do servidor de testes.");
}

export default async function prepararServidor({ provide }) {
  const servidor = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", "127.0.0.1", "--port", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "inherit"],
    },
  );

  const encerramento = once(servidor, "close");
  const linhas = createInterface({ input: servidor.stdout });
  const limiteDeInicializacao = setTimeout(() => linhas.close(), 15_000);

  async function encerrarServidor() {
    servidor.kill("SIGTERM");
    const limiteDeEncerramento = setTimeout(
      () => servidor.kill("SIGKILL"),
      5_000,
    );
    try {
      await encerramento;
    } finally {
      clearTimeout(limiteDeEncerramento);
    }
  }

  try {
    const endereco = await Promise.race([
      lerEndereco(linhas),
      encerramento.then(([codigo, sinal]) => {
        throw new Error(
          `O servidor de testes encerrou durante a inicialização (${sinal ?? codigo}).`,
        );
      }),
    ]);
    provide("enderecoDoServidor", endereco);
    return encerrarServidor;
  } catch (erro) {
    await encerrarServidor();
    throw erro;
  } finally {
    clearTimeout(limiteDeInicializacao);
    linhas.close();
    servidor.stdout.resume();
  }
}
