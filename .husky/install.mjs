if (process.env.NODE_ENV === "production") {
  process.exit(0);
}

const { default: husky } = await import("husky");
const mensagem = husky();

if (mensagem) {
  console.log(mensagem);
}
