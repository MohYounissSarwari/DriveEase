const sequelize = require("../config/database");

const db = {};

db.Sequelize = require("sequelize");
db.sequelize = sequelize;

db.User = require("./User");
db.Vehicle = require("./Vehicle");
db.Rental = require("./Rental");

// Relationships

db.User.hasMany(db.Vehicle, {
    foreignKey: "managerId",
    onDelete: "CASCADE"
});

db.Vehicle.belongsTo(db.User, {
    foreignKey: "managerId"
});
// User ↔ Rental

// User ↔ Rental

db.User.hasMany(db.Rental, {
    foreignKey: "customerId",
    as: "Rentals",
    onDelete: "CASCADE"
});

db.Rental.belongsTo(db.User, {
    foreignKey: "customerId",
    as: "Customer"
});

// Vehicle ↔ Rental

db.Vehicle.hasMany(db.Rental, {
    foreignKey: "vehicleId",
    onDelete: "CASCADE"
});

db.Rental.belongsTo(db.Vehicle, {
    foreignKey: "vehicleId"
});

module.exports = db;