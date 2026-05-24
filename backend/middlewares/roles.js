const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    const role = req.user?.role;
    if (!role || !allowedRoles.includes(role)) {
      return res.status(403).json({ ok: false, mensaje: 'Acceso denegado: rol insuficiente' });
    }
    next();
  };
};

module.exports = { authorizeRoles };
