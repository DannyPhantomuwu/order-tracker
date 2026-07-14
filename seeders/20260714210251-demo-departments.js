'use strict';
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert('Departments', [
      { name: 'Recepción', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Lavandería', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Entregas', createdAt: new Date(), updatedAt: new Date() }
    ]);
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Departments', null, {});
  }
};
