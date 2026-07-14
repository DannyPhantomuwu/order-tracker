'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Department extends Model {
    // Función que describe las relaciones de este modelo
    static associate(models) {
      // Un departamento puede tener muchos usuarios
      Department.hasMany(models.User, {
        foreignKey: 'departmentId',
        as: 'users'
      });
      // Un departamento puede tener muchas órdenes asignadas
      Department.hasMany(models.Order, {
        foreignKey: 'departmentId',
        as: 'orders'
      });
    }
  }
  Department.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
      }
    },
    {
      sequelize,
      modelName: 'Department'
    }
  );
  return Department;
};
