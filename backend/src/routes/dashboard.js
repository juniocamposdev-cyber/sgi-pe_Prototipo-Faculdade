const express = require('express');
const router = express.Router();
const { autenticar } = require('../middlewares/auth');
const { pool } = require('../db');

router.use(autenticar);

/**
 * GET /api/dashboard
 * Retorna os KPIs principais para o painel gerencial (RF07).
 */
router.get('/', async (req, res) => {
  try {
    const [pedidosAbertos, pedidosConcluidos, estoquesCriticos, faturamento] = await Promise.all([
      pool.query("SELECT COUNT(*) FROM pedido WHERE status IN ('em_analise', 'em_producao')"),
      pool.query("SELECT COUNT(*) FROM pedido WHERE status = 'concluido' AND DATE_TRUNC('month', data_conclusao) = DATE_TRUNC('month', NOW())"),
      pool.query('SELECT COUNT(*) FROM material WHERE quantidade_atual <= quantidade_minima'),
      pool.query("SELECT COALESCE(SUM(valor_total), 0) FROM pedido WHERE status IN ('concluido', 'entregue') AND DATE_TRUNC('month', data_conclusao) = DATE_TRUNC('month', NOW())"),
    ]);

    res.json({
      pedidosEmAberto: parseInt(pedidosAbertos.rows[0].count),
      pedidosConcluidos: parseInt(pedidosConcluidos.rows[0].count),
      estoquesCriticos: parseInt(estoquesCriticos.rows[0].count),
      faturamentoMes: parseFloat(faturamento.rows[0].coalesce),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro ao buscar dados do dashboard.' });
  }
});

module.exports = router;
