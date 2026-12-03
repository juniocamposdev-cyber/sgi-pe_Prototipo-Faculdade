const express = require('express');
const router = express.Router();
const { autenticar, autorizar } = require('../middlewares/auth');

router.use(autenticar);
router.use(autorizar('admin'));

router.get('/', async (req, res) => res.json({ mensagem: 'Listagem de fornecedores — em desenvolvimento' }));
router.post('/', async (req, res) => res.json({ mensagem: 'Cadastro de fornecedor — em desenvolvimento' }));
router.put('/:id', async (req, res) => res.json({ mensagem: 'Edição de fornecedor — em desenvolvimento' }));

module.exports = router;
