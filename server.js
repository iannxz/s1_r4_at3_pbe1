// ignora

const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// post valores usuarios
app.post("/soma", (req, res) => {
  const { numeros } = req.body;

  if (!numeros || !Array.isArray(numeros)) {
    return res.status(400).send({
      erro: "coloque valores validos",
    });
  }

  const soma = numeros.reduce((acumulador, valorAtual) => {
  const numero = parseFloat(valorAtual);
 
  if (!isNaN(numero)) {
    return acumulador + numero;
  }
  
  return acumulador; 
}, 0);

  res.status(200).send({
    mensagem: "soma realizada",
    numero: soma,
  });
});



app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
