const express = require('express');
const router = express.Router();
const { autenticar } = require('../middlewares/auth');

// Todas as rotas de pedidos exigem autenticação
router.use(autenticar);

// GET /api/pedidos?status=&cliente_id=&page=&limit=
router.get('/', async (req, res) => {
  // TODO: implementar listagem com filtros e paginação
  res.json({ mensagem: 'Listagem de pedidos — em desenvolvimento' });
});

// GET /api/pedidos/:id
router.get('/:id', async (req, res) => {
  res.json({ mensagem: `Detalhes do pedido ${req.params.id} — em desenvolvimento` });
});

// POST /api/pedidos
router.post('/', async (req, res) => {
  res.json({ mensagem: 'Criação de pedido — em desenvolvimento' });
});

// PATCH /api/pedidos/:id/status
router.patch('/:id/status', async (req, res) => {
  res.json({ mensagem: 'Atualização de status — em desenvolvimento' });
});

module.exports = router;
