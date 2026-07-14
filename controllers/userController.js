const bcrypt = require('bcryptjs');
const { User, Role, Department } = require('../models');

module.exports = {
  // Listado general de usuarios (activos e inactivos)
  async index(req, res) {
    const users = await User.findAll({
      include: ['role', 'department'],
      order: [['name', 'ASC']]
    });
    res.render('users/index', { users });
  },

  async createForm(req, res) {
    const roles = await Role.findAll();
    const departments = await Department.findAll();
    res.render('users/create', { roles, departments, error: req.flash('error') });
  },

  // Creación con opción de asignar rol o departamento al usuario
  async create(req, res) {
    try {
      const { name, email, password, roleId, departmentId } = req.body;
      const hash = await bcrypt.hash(password, 10);
      await User.create({
        name,
        email,
        password: hash,
        roleId,
        departmentId: departmentId || null,
        status: 'active'
      });
      req.flash('success', 'Usuario creado correctamente.');
      res.redirect('/users');
    } catch (err) {
      req.flash('error', 'No se pudo crear el usuario: ' + err.message);
      res.redirect('/users/create');
    }
  },

  async editForm(req, res) {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.redirect('/users');
    const roles = await Role.findAll();
    const departments = await Department.findAll();
    res.render('users/edit', { user, roles, departments, error: req.flash('error') });
  },

  // Edición: cambiar datos básicos, departamento, o pasar a estado inactivo
  async update(req, res) {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.redirect('/users');

    const { name, email, roleId, departmentId, status } = req.body;
    await user.update({
      name,
      email,
      roleId,
      departmentId: departmentId || null,
      status // 'active' | 'inactive'
    });

    req.flash('success', 'Usuario actualizado correctamente.');
    res.redirect('/users');
  }
};
