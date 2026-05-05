# E-commerce Microserviços

Um pequeno exemplo de arquitetura baseada em microserviços para um e-commerce.

## Arquitetura
O sistema é composto por 3 microserviços:
1. **Orquestrador** (Porta 3000): Responsável por receber as requisições principais do cliente e coordenar as chamadas para os outros serviços.
2. **Catálogo de Produtos** (Porta 3001): Serviço que gerencia e retorna a lista de produtos disponíveis.
3. **Carrinho de Compras** (Porta 3002): Serviço responsável por gerenciar os itens no carrinho de um usuário.

## Como rodar

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Em terminais separados, inicie cada um dos serviços:
   ```bash
   # Terminal 1: Inicia o catálogo de produtos
   npm run start:catalog
   
   # Terminal 2: Inicia o carrinho de compras
   npm run start:cart
   
   # Terminal 3: Inicia o orquestrador
   npm run start:orchestrator
   ```

## Testando a API

Você pode usar ferramentas como `curl`, Postman ou Insomnia.

**Listar todos os produtos (via Orquestrador):**
```bash
curl http://localhost:3000/api/produtos
```

**Adicionar um produto ao carrinho (via Orquestrador):**
```bash
curl -X POST http://localhost:3000/api/carrinho/user123/adicionar \
-H "Content-Type: application/json" \
-d '{"produtoId": 1, "quantidade": 2}'
```
