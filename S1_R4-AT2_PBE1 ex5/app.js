const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/produtos/:pagina", (req, res) => {
  try {

    const data = fs.readFileSync("produtos.json", "utf-8");
    const produtos = JSON.parse(data);

    const { pagina } = req.params;
    const paginaInt = parseInt(pagina);

    let resultado = [];

    switch (paginaInt) {
      case 1:
        resultado = produtos.slice(0, 10); 
        break;
      case 2:
        resultado = produtos.slice(10, 20);
        break;
      case 3:
        resultado = produtos.slice(20, 30);
        break;
      default:
        return res.status(404).json({ message: "Página não encontrada!" });
    }

    return res.status(200).json(resultado);
    
  } catch (error) {
    console.error("Erro ao ler o arquivo JSON", error);
    return res.status(500).json({message: "Erro interno no servidor!"});
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
