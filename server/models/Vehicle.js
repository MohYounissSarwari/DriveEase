const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Vehicle = sequelize.define("Vehicle", {

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  brand: {
    type: DataTypes.STRING,
    allowNull: false
  },

  model: {
    type: DataTypes.STRING,
    allowNull: false
  },

  year: {
    type: DataTypes.INTEGER,
    allowNull: false
  },

  category: {
    type: DataTypes.STRING,
    allowNull: false
  },

  transmission: {
    type: DataTypes.STRING,
    allowNull: false
  },

  fuelType: {
    type: DataTypes.STRING,
    allowNull: false
  },

  dailyPrice: {
    type: DataTypes.FLOAT,
    allowNull: false
  },

  availability: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },

  description: {
    type: DataTypes.TEXT
  },

 image: {
    type: DataTypes.STRING,
    allowNull: true
}

});

module.exports = Vehicle;