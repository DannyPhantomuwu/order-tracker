const { Order } = require('../models');

module.exports = {
  // Home pública para usuarios sin registro
  index(req, res) {
    res.render('home/index', { result: null, notFound: false, query: '' });
  },

  // Búsqueda pública por número de factura
  async search(req, res) {
    const { invoiceNumber } = req.query;
    const order = await Order.findOne({ where: { invoiceNumber } });

    if (!order) {
      return res.render('home/index', { result: null, notFound: true, query: invoiceNumber });
    }

    res.render('home/index', { result: order, notFound: false, query: invoiceNumber });
  }
};
