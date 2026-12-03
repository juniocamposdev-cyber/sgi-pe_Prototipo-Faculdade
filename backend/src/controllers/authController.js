const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');
const { pool } = require('../db');

// Armazena códigos 2FA temporários em memória (produção: usar Redis)
const codigos2FA = new Map();

/**
 * POST /api/auth/login
 * Etapa 1: valida e-mail e senha, envia código 2FA por e-mail.
 */
async function login(req, res) {
  const { email, senha } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM usuario WHERE email = $1 AND status = $2',
      [email, 'ativo']
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    const usuario = result.rows[0];
    const senhaOk = await bcrypt.compare(senha, usuario.senha_hash);

    if (!senhaOk) {
      return res.status(401).json({ error: 'Credenciais inválidas.' });
    }

    // Gera código 2FA de 6 dígitos
    const codigo = Math.floor(100000 + Math.random() * 900000).toString();
    codigos2FA.set(email, { codigo, expira: Date.now() + 10 * 60 * 1000 }); // 10 min

    await enviarCodigo2FA(email, codigo);

    // Registra tentativa no log de auditoria
    await pool.query(
      'INSERT INTO log_auditoria (usuario_id, acao, tabela_afetada) VALUES ($1, $2, $3)',
      [usuario.id, 'LOGIN_2FA_ENVIADO', 'usuario']
    );

    res.json({ mensagem: `Código enviado para ${email.replace(/(.{3}).+(@.+)/, '$1***$2')}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erro interno.' });
  }
}

/**
 * POST /api/auth/verificar-2fa
 * Etapa 2: valida o código 2FA e retorna o JWT.
 */
async function verificar2FA(req, res) {
  const { email, codigo } = req.body;
  const registro = codigos2FA.get(email);

  if (!registro || registro.codigo !== codigo || Date.now() > registro.expira) {
    return res.status(401).json({ error: 'Código inválido ou expirado.' });
  }

  codigos2FA.delete(email);

  const result = await pool.query('SELECT id, nome, email, perfil FROM usuario WHERE email = $1', [email]);
  const usuario = result.rows[0];

  const token = jwt.sign(
    { id: usuario.id, email: usuario.email, perfil: usuario.perfil },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token, usuario: { nome: usuario.nome, email: usuario.email, perfil: usuario.perfil } });
}

async function enviarCodigo2FA(email, codigo) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  await transporter.sendMail({
    from: '"SGI-PE" <noreply@sgi-pe.com.br>',
    to: email,
    subject: 'Código de verificação SGI-PE',
    html: `<p>Seu código de acesso é: <strong style="font-size:24px">${codigo}</strong></p>
           <p>Válido por 10 minutos.</p>`,
  });
}

module.exports = { login, verificar2FA };
