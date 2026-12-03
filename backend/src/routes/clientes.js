const express = require('express');
const router = express.Router();
const { autenticar, autorizar } = require('../middlewares/auth');

router.use(autenticar);
router.use(autorizar('admin')); // apenas administradores gerenciam clientes

router.get('/', async (req, res) => res.json({ mensagem: 'Listagem de clientes — em desenvolvimento' }));
router.get('/:id', async (req, res) => res.json({ mensagem: `Cliente ${req.params.id} — em desenvolvimento` }));
router.post('/', async (req, res) => res.json({ mensagem: 'Cadastro de cliente — em desenvolvimento' }));
router.put('/:id', async (req, res) => res.json({ mensagem: 'Edição de cliente — em desenvolvimento' }));
router.patch('/:id/inativar', async (req, res) => res.json({ mensagem: 'Inativação de cliente — em desenvolvimento' }));

module.exports = router;
