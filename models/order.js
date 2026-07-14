'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    // Función que describe las relaciones de este modelo
    static associate(models) {
      // Una orden pertenece a un departamento
      Order.belongsTo(models.Department, {
        foreignKey: 'departmentId',
        as: 'department'
      });
      // Una orden fue creada/gestionada por un usuario
      Order.belongsTo(models.User, {
        foreignKey: 'createdById',
        as: 'createdBy'
      });
    }
  }
  Order.init(
    {
      invoiceNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      },
      clientName: {
        type: DataTypes.STRING,
        allowNull: false
      },
      clientPhone: DataTypes.STRING,
      description: DataTypes.TEXT,
      status: {
        type: DataTypes.ENUM('pendiente', 'en_proceso', 'en_ruta', 'entregado'),
        allowNull: false,
        defaultValue: 'pendiente'
      },
      processName: DataTypes.STRING,
      processDate: DataTypes.DATE,
      photoInRoute: DataTypes.STRING,
      photoDelivered: DataTypes.STRING,
      departmentId: DataTypes.INTEGER,
      createdById: DataTypes.INTEGER
    },
    {
      sequelize,
      modelName: 'Order',
      paranoid: true // habilita borrado lógico (deletedAt) y .restore()
    }
  );
  return Order;
};
