const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const { requireAuth } = require('../middlewares/auth');

const homeController = require('../controllers/homeController');
const authController = require('../controllers/authController');
const dashboardController = require('../controllers/dashboardController');
const userController = require('../controllers/userController');
const orderController = require('../controllers/orderController');

/* ---------- Público (sin registro) ---------- */
router.get('/', homeController.index);
router.get('/buscar', homeController.search);

router.get('/login', authController.showLogin);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

/* ---------- Protegido (requiere sesión) ---------- */
router.get('/dashboard', requireAuth, dashboardController.index);

// Usuarios
router.get('/users', requireAuth, userController.index);
router.get('/users/create', requireAuth, userController.createForm);
router.post('/users', requireAuth, userController.create);
router.get('/users/:id/edit', requireAuth, userController.editForm);
router.post('/users/:id', requireAuth, userController.update);

// Órdenes
router.get('/orders', requireAuth, orderController.index);
router.get('/orders/archived', requireAuth, orderController.archived);
router.post('/orders/:id/restore', requireAuth, orderController.restore);
router.get('/orders/create', requireAuth, orderController.createForm);
router.post('/orders', requireAuth, orderController.create);
router.get('/orders/:id', requireAuth, orderController.show);
router.get('/orders/:id/edit', requireAuth, orderController.editForm);
router.post('/orders/:id', requireAuth, orderController.update);
router.post('/orders/:id/status', requireAuth, upload.single('photo'), orderController.changeStatus);
router.post('/orders/:id/delete', requireAuth, orderController.destroy);

module.exports = router;
