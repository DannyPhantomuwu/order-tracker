// Middleware para proteger rutas que requieren usuario autenticado
function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    req.flash('error', 'Debes iniciar sesión para continuar.');
    return res.redirect('/login');
  }
  next();
}

// Middleware que solo permite el paso a usuarios con rol admin
function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    req.flash('error', 'No tienes permisos para acceder a esta sección.');
    return res.redirect('/dashboard');
  }
  next();
}

module.exports = { requireAuth, requireAdmin };
