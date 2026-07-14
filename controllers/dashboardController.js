const { Order, User } = require('../models');

module.exports = {
  async index(req, res) {
    const totalOrders = await Order.count();
    const pending = await Order.count({ where: { status: 'pendiente' } });
    const inProcess = await Order.count({ where: { status: 'en_proceso' } });
    const delivered = await Order.count({ where: { status: 'entregado' } });
    const totalUsers = await User.count();

    res.render('dashboard/index', {
      stats: { totalOrders, pending, inProcess, delivered, totalUsers }
    });
  }
};
