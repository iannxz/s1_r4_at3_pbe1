const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// post
app.post("/alunos", (req, res) => {
  const { nome } = req.body;
  const { notas } = req.body;
  let soma = 0;

  for (let i = 0; i < notas.length; i++) {
    const notaAtual = notas[i];
    const notaNumerica = parseFloat(notaAtual);

    if (isNaN(notaNumerica)) {
      return res
        .status(400)
        .send({ erro: `o valor '${notaAtual}' nao é um número valido.` });
    }
  }
  for (let i = 0; i < notas.length; i++) {
    soma = soma + parseFloat(notas[i]);
  }

  const media = soma / notas.length;

  if (media > 6) {
    situacao = "aprovado";
  } else {
    situacao = "reprovado";
  }

  res.status(200).send({
    mensagem: "notas recebidas!",
    nome: nome,
    notasRecebidas: notas,
    mediaFinal: media,
    situacao: situacao,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
