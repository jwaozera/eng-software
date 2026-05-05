const express = require('express');

const app = express();
app.use(express.json());

const PORT = 3002;

// Simulando carrinhos de compras em memória (userId -> carrinho)
const carrinhos = {};

app.get('/carrinho/:userId', (req, res) => {
  const { userId } = req.params;
  const carrinho = carrinhos[userId] || [];
  res.json({ userId, itens: carrinho });
});

app.post('/carrinho/:userId', (req, res) => {
  const { userId } = req.params;
  const { produtoId, quantidade } = req.body;
  
  if (!carrinhos[userId]) {
    carrinhos[userId] = [];
  }
  
  const carrinho = carrinhos[userId];
  const itemExistente = carrinho.find(item => item.produtoId === produtoId);
  
  if (itemExistente) {
    itemExistente.quantidade += quantidade;
  } else {
    carrinho.push({ produtoId, quantidade });
  }
  
  res.status(201).json({ mensagem: 'Item adicionado ao carrinho', carrinho });
});

app.listen(PORT, () => {
  console.log(`Serviço de Carrinho rodando na porta ${PORT}`);
});
