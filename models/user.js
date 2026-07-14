'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    // Función que describe las relaciones de este modelo
    static associate(models) {
      // Un usuario pertenece a un rol
      User.belongsTo(models.Role, {
        foreignKey: 'roleId',
        as: 'role'
      });
      // Un usuario pertenece a un departamento (opcional)
      User.belongsTo(models.Department, {
        foreignKey: 'departmentId',
        as: 'department'
      });
      // Un usuario puede haber creado/gestionado muchas órdenes
      User.hasMany(models.Order, {
        foreignKey: 'createdById',
        as: 'orders'
      });
    }
  }
  User.init(
    {
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { isEmail: true }
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM('active', 'inactive'),
        allowNull: false,
        defaultValue: 'active'
      },
      roleId: DataTypes.INTEGER,
      departmentId: DataTypes.INTEGER
    },
    {
      sequelize,
      modelName: 'User'
    }
  );
  return User;
};
