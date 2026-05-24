const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const { JWT_SECRET } = require('../middlewares/auth');

const register = async (req, res) => {
  try {
    const { nombre, email, password, id_rol } = req.body;
    if (!nombre || !email || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Nombre, email y contraseña son obligatorios' });
    }

    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      return res.status(400).json({ ok: false, mensaje: 'El email ya está registrado' });
    }

    const password_hash = await bcrypt.hash(password, 10);
    const result = await User.create({ nombre, email, password_hash, id_rol });
    return res.status(201).json({ ok: true, mensaje: 'Usuario registrado', datos: result });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error en registro', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ ok: false, mensaje: 'Email y contraseña son obligatorios' });
    }

    const user = await User.findByEmail(email);
    if (!user) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales inválidas' });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ ok: false, mensaje: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      {
        id_usuario: user.id_usuario,
        role: user.rol_nombre,
      },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    return res.status(200).json({
      ok: true,
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id_usuario: user.id_usuario,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol_nombre,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ ok: false, mensaje: 'Error en login', error: error.message });
  }
};

module.exports = { register, login };
