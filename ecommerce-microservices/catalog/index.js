const express = require('express');

const app = express();
app.use(express.json());

const PORT = 3001;

// Simulando um banco de dados de produtos
const produtos = [
  { id: 1, nome: 'Notebook', preco: 4500 },
  { id: 2, nome: 'Smartphone', preco: 2000 },
  { id: 3, nome: 'Monitor', preco: 800 }
];

app.get('/produtos', (req, res) => {
  res.json(produtos);
});

app.get('/produtos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const produto = produtos.find(p => p.id === id);
  if (produto) {
    res.json(produto);
  } else {
    res.status(404).json({ erro: 'Produto não encontrado' });
  }
});

app.listen(PORT, () => {
  console.log(`Serviço de Catálogo rodando na porta ${PORT}`);
});
