'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Orders', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      invoiceNumber: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true
      },
      clientName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      clientPhone: {
        type: Sequelize.STRING,
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pendiente', 'en_proceso', 'en_ruta', 'entregado'),
        allowNull: false,
        defaultValue: 'pendiente'
      },
      processName: {
        // Nombre del proceso cuando status = en_proceso (ej. "Lavado", "Planchado")
        type: Sequelize.STRING,
        allowNull: true
      },
      processDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      photoInRoute: {
        // Evidencia fotográfica cuando status = en_ruta
        type: Sequelize.STRING,
        allowNull: true
      },
      photoDelivered: {
        // Evidencia fotográfica cuando status = entregado
        type: Sequelize.STRING,
        allowNull: true
      },
      departmentId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'Departments',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      createdById: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'Users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      deletedAt: {
        // Borrado lógico (archivado) - Sequelize "paranoid" mode
        type: Sequelize.DATE,
        allowNull: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Orders');
  }
};
