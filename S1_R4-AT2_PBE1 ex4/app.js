
const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.get("/livros", (req, res) => {
  try {
    
    const data = fs.readFileSync("livros.json", "utf-8");
    let livros = JSON.parse(data);


    const { titulo, autor, ano } = req.query;

    
    if (titulo) {
            livros =livros.filter(
                livro => livro.titulo.toLowerCase() //para ignorar maiúsculas/minúsculas, convertemos tudo para minúsculo
                    .includes(titulo.toLowerCase()));
    }

   
    if (autor) {
      livros = livros.filter(
                livro => livro.autor.toLowerCase() 
                    .includes(autor.toLowerCase()));
    }

    
    if (ano) {
      const anoInt = parseInt(ano);
      livros = livros.filter(
        livro => livro.ano >= anoInt);
    }

    res.status(200).json(livros);
  } catch (error) {

    console.error("Erro ao ler o arquivo JSON", error);
     res.status(500).json({message : "Erro interno no servidor" });
  }
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});