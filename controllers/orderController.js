const { Order, Department, User } = require('../models');

module.exports = {
  // Listado general de todas las órdenes, de la más reciente a la más antigua
  async index(req, res) {
    const orders = await Order.findAll({
      include: ['department', 'createdBy'],
      order: [['createdAt', 'DESC']]
    });
    res.render('orders/index', { orders });
  },

  async createForm(req, res) {
    const departments = await Department.findAll();
    res.render('orders/create', { departments, error: req.flash('error') });
  },

  // Creación de orden
  async create(req, res) {
    try {
      const { invoiceNumber, clientName, clientPhone, description, departmentId } = req.body;
      await Order.create({
        invoiceNumber,
        clientName,
        clientPhone,
        description,
        departmentId: departmentId || null,
        createdById: req.session.userId,
        status: 'pendiente'
      });
      req.flash('success', 'Orden creada correctamente.');
      res.redirect('/orders');
    } catch (err) {
      req.flash('error', 'No se pudo crear la orden: ' + err.message);
      res.redirect('/orders/create');
    }
  },

  // Ver el detalle de una orden
  async show(req, res) {
    const order = await Order.findByPk(req.params.id, { include: ['department', 'createdBy'] });
    if (!order) return res.redirect('/orders');
    res.render('orders/show', { order });
  },

  async editForm(req, res) {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.redirect('/orders');
    const departments = await Department.findAll();
    res.render('orders/edit', { order, departments, error: req.flash('error') });
  },

  // Actualización de datos generales de la orden
  async update(req, res) {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.redirect('/orders');

    const { clientName, clientPhone, description, departmentId } = req.body;
    await order.update({ clientName, clientPhone, description, departmentId: departmentId || null });

    req.flash('success', 'Orden actualizada correctamente.');
    res.redirect('/orders');
  },

  // Cambio de estado. Si es "en_ruta" o "entregado" permite adjuntar foto de evidencia.
  // Si es "en_proceso" permite indicar nombre del proceso y fecha.
  async changeStatus(req, res) {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.redirect('/orders');

    const { status, processName, processDate } = req.body;
    const updateData = { status };

    if (status === 'en_proceso') {
      updateData.processName = processName;
      updateData.processDate = processDate || new Date();
    }

    if (status === 'en_ruta' && req.file) {
      updateData.photoInRoute = 'uploads/orders/' + req.file.filename;
    }

    if (status === 'entregado' && req.file) {
      updateData.photoDelivered = 'uploads/orders/' + req.file.filename;
    }

    await order.update(updateData);
    req.flash('success', 'Estado de la orden actualizado.');
    res.redirect('/orders');
  },

  // Borrado lógico (archivar la orden)
  async destroy(req, res) {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.redirect('/orders');
    await order.destroy(); // con paranoid:true esto sólo marca deletedAt
    req.flash('success', 'Orden archivada correctamente.');
    res.redirect('/orders');
  },

  // Listado de órdenes archivadas (borradas lógicamente)
  async archived(req, res) {
    const orders = await Order.findAll({
      paranoid: false,
      where: { deletedAt: { [require('sequelize').Op.ne]: null } },
      include: ['department', 'createdBy'],
      order: [['deletedAt', 'DESC']]
    });
    res.render('orders/archived', { orders });
  },

  // Restaurar una orden archivada
  async restore(req, res) {
    const order = await Order.findByPk(req.params.id, { paranoid: false });
    if (!order) return res.redirect('/orders/archived');
    await order.restore();
    req.flash('success', 'Orden restaurada correctamente.');
    res.redirect('/orders/archived');
  }
};
