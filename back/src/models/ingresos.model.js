const {DataTypes} = require('sequelize');
const sequelize = require('../config/database');

const Ingresos = sequelize.define(
  "Ingreso",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    monto: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  {
    tableName: "ingresos",
    timestamps: true,
    paranoid: true,
  }
);
module.exports = Ingresos;