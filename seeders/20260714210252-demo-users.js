'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const hash = await bcrypt.hash('password123', 10);
    await queryInterface.bulkInsert('Users', [
      {
        name: 'Admin General',
        email: 'admin@tienda.com',
        password: hash,
        status: 'active',
        roleId: 1, // admin
        departmentId: 1, // Recepción
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Rosa Jiménez',
        email: 'rosa@tienda.com',
        password: hash,
        status: 'active',
        roleId: 2, // empleado
        departmentId: 2, // Lavandería
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Pedro Salas',
        email: 'pedro@tienda.com',
        password: hash,
        status: 'active',
        roleId: 2,
        departmentId: 3, // Entregas
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Ex Empleado',
        email: 'exempleado@tienda.com',
        password: hash,
        status: 'inactive',
        roleId: 2,
        departmentId: 2,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', null, {});
  }
};
