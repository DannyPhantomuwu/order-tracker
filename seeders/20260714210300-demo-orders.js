'use strict';
module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('Orders', [
      {
        invoiceNumber: 'F-0001',
        clientName: 'Juan Pérez',
        clientPhone: '3312345678',
        description: '3 camisas, 1 pantalón',
        status: 'pendiente',
        departmentId: 1,
        createdById: 1,
        createdAt: now,
        updatedAt: now
      },
      {
        invoiceNumber: 'F-0002',
        clientName: 'María López',
        clientPhone: '3323456789',
        description: 'Edredón matrimonial',
        status: 'en_proceso',
        processName: 'Lavado',
        processDate: now,
        departmentId: 2,
        createdById: 2,
        createdAt: now,
        updatedAt: now
      },
      {
        invoiceNumber: 'F-0003',
        clientName: 'Carlos Ruiz',
        clientPhone: '3334567890',
        description: '2 trajes',
        status: 'en_ruta',
        photoInRoute: 'uploads/orders/demo-en-ruta.jpg',
        departmentId: 3,
        createdById: 3,
        createdAt: now,
        updatedAt: now
      },
      {
        invoiceNumber: 'F-0004',
        clientName: 'Sofía Martínez',
        clientPhone: '3345678901',
        description: 'Cortinas de sala',
        status: 'entregado',
        photoDelivered: 'uploads/orders/demo-entregado.jpg',
        departmentId: 3,
        createdById: 3,
        createdAt: now,
        updatedAt: now
      },
      {
        invoiceNumber: 'F-0005',
        clientName: 'Diego Hernández',
        clientPhone: '3356789012',
        description: 'Alfombra pequeña (pedido cancelado)',
        status: 'pendiente',
        departmentId: 1,
        createdById: 1,
        createdAt: now,
        updatedAt: now,
        deletedAt: now // ya archivada (borrado lógico) para probar el listado de archivadas
      }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Orders', null, {});
  }
};
