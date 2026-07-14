const bcrypt = require('bcryptjs');
const { User, Role, Department } = require('../models');

module.exports = {
  showLogin(req, res) {
    res.render('auth/login', { error: req.flash('error') });
  },

  async login(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email }, include: ['role', 'department'] });

    if (!user || user.status === 'inactive') {
      req.flash('error', 'Credenciales inválidas o usuario inactivo.');
      return res.redirect('/login');
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      req.flash('error', 'Credenciales inválidas.');
      return res.redirect('/login');
    }

    req.session.userId = user.id;
    req.session.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role ? user.role.name : null,
      department: user.department ? user.department.name : null
    };

    res.redirect('/dashboard');
  },

  logout(req, res) {
    req.session.destroy(() => {
      res.redirect('/login');
    });
  }
};
