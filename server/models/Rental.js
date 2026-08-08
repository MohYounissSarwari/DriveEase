const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Rental = sequelize.define("Rental", {

    startDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    endDate: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            "Pending",
            "Approved",
            "Rejected"
        ),
        defaultValue: "Pending"
    }

});

module.exports = Rental;