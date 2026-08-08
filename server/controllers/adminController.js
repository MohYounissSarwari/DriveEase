const db = require("../models");
const { Op } = require("sequelize");

const Rental = db.Rental;
const Vehicle = db.Vehicle;
const User = db.User;


// =====================================================
// GET ALL USERS
// =====================================================

exports.getAllUsers = async (req, res) => {

    try {

        const users = await User.findAll({

            attributes: {
                exclude: ["password"]
            },

            order: [
                ["id", "ASC"]
            ]

        });

        return res.json(users);

    } catch (err) {

        console.error("GET ALL USERS ERROR:", err);

        return res.status(500).json({
            message: "Failed to load users.",
            error: err.message
        });

    }

};


// =====================================================
// DELETE USER
// =====================================================

exports.deleteUser = async (req, res) => {

    try {

        const user = await User.findByPk(req.params.id);


        // User not found
        if (!user) {

            return res.status(404).json({
                message: "User not found."
            });

        }


        // =================================================
        // ADMIN PROTECTION
        // =================================================

        if (user.role === "Admin") {

            return res.status(403).json({
                message: "Admin accounts cannot be deleted."
            });

        }


        // =================================================
        // DELETE USER
        // =================================================

        await user.destroy();


        return res.json({
            message: "User deleted successfully."
        });

    } catch (err) {

        console.error("DELETE USER ERROR:", err);

        return res.status(500).json({
            message: "Failed to delete user.",
            error: err.message
        });

    }

};


// =====================================================
// GET ALL RENTALS
// ADMIN
// =====================================================

exports.getAllRentals = async (req, res) => {

    try {

        const rentals = await Rental.findAll({

            include: [

                // =================================================
                // CUSTOMER
                // =================================================

                {
                    model: User,

                    as: "Customer",

                    attributes: [
                        "id",
                        "fullName",
                        "email",
                        "role"
                    ]

                },


                // =================================================
                // VEHICLE
                // =================================================

                {
                    model: Vehicle,

                    attributes: [
                        "id",
                        "name",
                        "brand",
                        "model",
                        "year",
                        "category",
                        "transmission",
                        "fuelType",
                        "dailyPrice",
                        "availability",
                        "description",
                        "image",
                        "managerId"
                    ]

                }

            ],

            order: [
                ["createdAt", "DESC"]
            ]

        });


        console.log(
            "ADMIN RENTALS:",
            JSON.stringify(rentals, null, 2)
        );


        return res.json(rentals);

    } catch (err) {

        console.error(
            "GET ADMIN RENTALS ERROR:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to load rental requests.",

            error: err.message

        });

    }

};


// =====================================================
// APPROVE RENTAL
// ADMIN ONLY
// =====================================================

exports.approveRental = async (req, res) => {

    try {

        const rental = await Rental.findByPk(

            req.params.id,

            {
                include: [

                    {
                        model: Vehicle
                    }

                ]
            }

        );


        // =================================================
        // RENTAL NOT FOUND
        // =================================================

        if (!rental) {

            return res.status(404).json({

                message:
                    "Rental request not found."

            });

        }


        // =================================================
        // ONLY PENDING RENTALS
        // =================================================

        if (rental.status !== "Pending") {

            return res.status(400).json({

                message:
                    "Only pending rental requests can be approved."

            });

        }


        // =================================================
        // CHECK VEHICLE
        // =================================================

        if (!rental.Vehicle) {

            return res.status(404).json({

                message:
                    "Vehicle associated with this rental was not found."

            });

        }


        // =================================================
        // CHECK OVERLAPPING APPROVED RENTALS
        // =================================================

        const existingRental = await Rental.findOne({

            where: {

                id: {
                    [Op.ne]: rental.id
                },

                vehicleId: rental.vehicleId,

                status: "Approved",

                startDate: {
                    [Op.lt]: rental.endDate
                },

                endDate: {
                    [Op.gt]: rental.startDate
                }

            }

        });


        if (existingRental) {

            return res.status(409).json({

                message:
                    "This vehicle is already booked for the requested dates.",

                conflictingRentalId:
                    existingRental.id

            });

        }


        // =================================================
        // APPROVE RENTAL
        // =================================================

        rental.status = "Approved";

        await rental.save();


        return res.json({

            message:
                "Rental request approved successfully.",

            rental

        });

    } catch (err) {

        console.error(
            "ADMIN APPROVE RENTAL ERROR:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to approve rental request.",

            error: err.message

        });

    }

};


// =====================================================
// REJECT RENTAL
// ADMIN ONLY
// =====================================================

exports.rejectRental = async (req, res) => {

    try {

        const rental = await Rental.findByPk(
            req.params.id
        );


        // =================================================
        // RENTAL NOT FOUND
        // =================================================

        if (!rental) {

            return res.status(404).json({

                message:
                    "Rental request not found."

            });

        }


        // =================================================
        // ONLY PENDING RENTALS
        // =================================================

        if (rental.status !== "Pending") {

            return res.status(400).json({

                message:
                    "Only pending rental requests can be rejected."

            });

        }


        // =================================================
        // REJECT RENTAL
        // =================================================

        rental.status = "Rejected";

        await rental.save();


        return res.json({

            message:
                "Rental request rejected successfully.",

            rental

        });

    } catch (err) {

        console.error(
            "ADMIN REJECT RENTAL ERROR:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to reject rental request.",

            error: err.message

        });

    }

};


// =====================================================
// ADMIN DASHBOARD
// =====================================================

exports.getDashboard = async (req, res) => {

    try {

        const totalUsers = await User.count();


        const totalVehicles = await Vehicle.count();


        const totalRentals = await Rental.count();


        const pendingRentals = await Rental.count({

            where: {
                status: "Pending"
            }

        });


        const approvedRentals = await Rental.count({

            where: {
                status: "Approved"
            }

        });


        const rejectedRentals = await Rental.count({

            where: {
                status: "Rejected"
            }

        });


        return res.json({

            totalUsers,

            totalVehicles,

            totalRentals,

            pendingRentals,

            approvedRentals,

            rejectedRentals

        });

    } catch (err) {

        console.error(
            "ADMIN DASHBOARD ERROR:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to load admin dashboard.",

            error: err.message

        });

    }

};