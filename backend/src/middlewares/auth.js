const jwt = require('jsonwebtoken');

/**
 * Middleware de autenticação JWT.
 * Verifica o token Bearer no header Authorization.
 */
function autenticar(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token não fornecido.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = decoded; // { id, email, perfil }
    next();
  } catch {
    return res.status(403).json({ error: 'Token inválido ou expirado.' });
  }
}

/**
 * Middleware de autorização por perfil.
 * Uso: autorizar('admin')
 */
function autorizar(perfilExigido) {
  return (req, res, next) => {
    if (req.usuario.perfil !== perfilExigido) {
      return res.status(403).json({ error: 'Acesso negado. Perfil insuficiente.' });
    }
    next();
  };
}

module.exports = { autenticar, autorizar };
