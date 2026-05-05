const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

const PORT = 3000;

const CATALOG_URL = 'http://localhost:3001';
const CART_URL = 'http://localhost:3002';

// Rota do orquestrador para listar produtos do catálogo
app.get('/api/produtos', async (req, res) => {
  try {
    const resposta = await axios.get(`${CATALOG_URL}/produtos`);
    res.json(resposta.data);
  } catch (erro) {
    res.status(500).json({ erro: 'Falha ao se comunicar com o serviço de Catálogo' });
  }
});

// Rota do orquestrador para adicionar produto ao carrinho do usuário
// Ele primeiro verifica se o produto existe no catálogo
app.post('/api/carrinho/:userId/adicionar', async (req, res) => {
  const { userId } = req.params;
  const { produtoId, quantidade } = req.body;

  try {
    // 1. Verifica se produto existe
    const produtoRes = await axios.get(`${CATALOG_URL}/produtos/${produtoId}`);
    const produto = produtoRes.data;

    // 2. Adiciona ao carrinho se existir
    const carrinhoRes = await axios.post(`${CART_URL}/carrinho/${userId}`, {
      produtoId,
      quantidade
    });

    res.json({
      mensagem: 'Produto adicionado com sucesso através do orquestrador',
      produtoAdicionado: produto.nome,
      detalhesCarrinho: carrinhoRes.data
    });
  } catch (erro) {
    if (erro.response && erro.response.status === 404) {
      res.status(404).json({ erro: 'Produto não encontrado no catálogo.' });
    } else {
      res.status(500).json({ erro: 'Falha na orquestração dos serviços.' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Serviço Orquestrador rodando na porta ${PORT}`);
});
