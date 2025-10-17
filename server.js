const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs").promises;
const path = require("path");

app.use(express.json());

// criar pasta para usuarios
const usuariosFilePath = path.join(__dirname, "usuarios.json");

// post login
app.post("/usuarios", async (req, res) => {
  try {
    const nome = req.body.nome;
    const email = req.body.email;
    const senha = req.body.senha;

    // validação dos dados recebidos (email, senha, nome)
    if (nome.length < 3) {
      res.status(400).json({
        message: `O nome precisa ter 3 ou mais caracteres`,
      });
    } else {
      res.status(200).json;
    }

    if (senha.length < 4) {
      res.status(400).json({
        message: `a senha precisa ter 3 ou mais caracteres`,
      });
    }

    if (!email || !email.includes("@")) {
      return res.status(400).json({
        erro: "é necessario o email conter '@'",
      });
    }

    const newUser = { nome, email, senha };

    // leitura de arquivo fs

    let usuarios = [];
    try {
      const data = fs.readFile(usuariosFilePath, "utf8");
      usuarios = JSON.parse(data);
    } catch (error) {}

    usuarios.push(newUser);

    await fs.writeFile(usuariosFilePath, JSON.stringify(usuarios, null, 2));

    res.status(201).json({ message: "Usuário criado com sucesso!", usuario: newUser });
  } catch (error) {
    console.error("Erro no servidor:", error);
    res.status(500).json({ erro: "Ocorreu um erro interno no servidor." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
