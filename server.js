// erro 

const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
  const { numeros } = req.body;

  if (!numeros || !Array.isArray(numeros)) {
    return res.status(400).send({
      erro: "coloque valores validos",
    });
  }

  for (let i = 0; i < numeros.length; i++) {
    const valor = numeros[i]
    if (isNaN(valor)) {
      return res.status(400).send({
        erro: `o valor informado nao é um número válido`,
      });
    }
  }

  const soma = numeros.reduce(
    (acumulador, valorAtual) => acumulador + valorAtual,
    0
  );

  res.status(200).send({
    mensagem: "soma realizada",
    numerosRecebidos: numeros,
    resultado: soma,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
