const express = require('express');
const router = express.Router();
const { autenticar } = require('../middlewares/auth');

router.use(autenticar);

// GET /api/estoque — lista materiais com alerta de nível mínimo
router.get('/', async (req, res) => {
  res.json({ mensagem: 'Listagem de estoque — em desenvolvimento' });
});

// GET /api/estoque/alertas — itens abaixo do nível mínimo
router.get('/alertas', async (req, res) => {
  res.json({ mensagem: 'Alertas de estoque crítico — em desenvolvimento' });
});

// POST /api/estoque/:id/entrada
router.post('/:id/entrada', async (req, res) => {
  res.json({ mensagem: 'Registro de entrada — em desenvolvimento' });
});

// POST /api/estoque/:id/saida
router.post('/:id/saida', async (req, res) => {
  res.json({ mensagem: 'Registro de saída — em desenvolvimento' });
});

module.exports = router;
