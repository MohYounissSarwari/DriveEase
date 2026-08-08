const db = require("../models");
const { Op } = require("sequelize");

const Rental = db.Rental;
const Vehicle = db.Vehicle;
const User = db.User;


// =====================================================
// CREATE RENTAL
// CUSTOMER
// =====================================================

exports.createRental = async (req, res) => {

    try {

        const {
            vehicleId,
            startDate,
            endDate
        } = req.body;


        // =================================================
        // VALIDATE REQUIRED FIELDS
        // =================================================

        if (!vehicleId || !startDate || !endDate) {

            return res.status(400).json({
                message: "Vehicle, start date and end date are required."
            });

        }


        // =================================================
        // FIND VEHICLE
        // =================================================

        const vehicle = await Vehicle.findByPk(vehicleId);


        if (!vehicle) {

            return res.status(404).json({
                message: "Vehicle not found."
            });

        }


        // =================================================
        // VALIDATE DATES
        // =================================================

        const start = new Date(startDate);
        const end = new Date(endDate);


        if (
            Number.isNaN(start.getTime()) ||
            Number.isNaN(end.getTime())
        ) {

            return res.status(400).json({
                message: "Invalid rental dates."
            });

        }


        if (start >= end) {

            return res.status(400).json({
                message: "End date must be after start date."
            });

        }


        // =================================================
        // CHECK VEHICLE AVAILABILITY
        // =================================================

        if (vehicle.availability === false) {

            return res.status(400).json({
                message: "This vehicle is currently unavailable."
            });

        }


        // =================================================
        // CHECK OVERLAPPING APPROVED RENTALS
        // =================================================
        //
        // Existing booking overlaps requested booking when:
        //
        // existing.startDate < requested.endDate
        // AND
        // existing.endDate > requested.startDate
        //
        // This handles all overlap cases.
        // =================================================

        const existingRental = await Rental.findOne({

            where: {

                vehicleId: vehicleId,

                status: "Approved",

                startDate: {
                    [Op.lt]: endDate
                },

                endDate: {
                    [Op.gt]: startDate
                }

            }

        });


        if (existingRental) {

            return res.status(400).json({

                message:
                    "Vehicle is already booked for these dates."

            });

        }


        // =================================================
        // CREATE RENTAL REQUEST
        // =================================================

        const rental = await Rental.create({

            customerId: req.user.id,

            vehicleId: vehicleId,

            startDate: startDate,

            endDate: endDate,

            status: "Pending"

        });


        // =================================================
        // RETURN CREATED RENTAL
        // =================================================

        return res.status(201).json({

            message: "Rental request submitted successfully.",

            rental

        });


    } catch (err) {

        console.error(
            "CREATE RENTAL ERROR:",
            err
        );


        return res.status(500).json({

            message: "Failed to create rental request.",

            error: err.message

        });

    }

};


// =====================================================
// GET MY RENTALS
// CUSTOMER
// =====================================================

exports.getMyRentals = async (req, res) => {

    try {

        const rentals = await Rental.findAll({

            where: {

                customerId: req.user.id

            },

            include: [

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
                        "image"

                    ]

                }

            ],

            order: [

                ["createdAt", "DESC"]

            ]

        });


        return res.json(rentals);


    } catch (err) {

        console.error(
            "MY RENTALS ERROR:",
            err
        );


        return res.status(500).json({

            message: "Failed to load rental history.",

            error: err.message

        });

    }

};


// =====================================================
// CUSTOMER DASHBOARD
// =====================================================

exports.getDashboard = async (req, res) => {

    try {

        const myRentals = await Rental.count({

            where: {

                customerId: req.user.id

            }

        });


        const approved = await Rental.count({

            where: {

                customerId: req.user.id,

                status: "Approved"

            }

        });


        const pending = await Rental.count({

            where: {

                customerId: req.user.id,

                status: "Pending"

            }

        });


        const rejected = await Rental.count({

            where: {

                customerId: req.user.id,

                status: "Rejected"

            }

        });


        return res.json({

            myRentals,

            approved,

            pending,

            rejected

        });


    } catch (err) {

        console.error(
            "CUSTOMER DASHBOARD ERROR:",
            err
        );


        return res.status(500).json({

            message: "Failed to load customer dashboard.",

            error: err.message

        });

    }

};


// =====================================================
// VEHICLE MANAGER
// GET RENTAL REQUESTS
// =====================================================
//
// IMPORTANT:
// According to the project requirements, the Vehicle
// Manager can VIEW requests related to their vehicles,
// but cannot approve or reject them.
// =====================================================

exports.getManagerRentals = async (req, res) => {

    try {

        const rentals = await Rental.findAll({

            include: [

                // =================================================
                // VEHICLE
                // =================================================

                {

                    model: Vehicle,

                    where: {

                        managerId: req.user.id

                    }

                },


                // =================================================
                // CUSTOMER
                // =================================================

                {

                    model: User,

                    as: "Customer",

                    attributes: [

                        "id",
                        "fullName",
                        "email"

                    ]

                }

            ],

            order: [

                ["createdAt", "DESC"]

            ]

        });


        return res.json(rentals);


    } catch (err) {

        console.error(
            "MANAGER RENTALS ERROR:",
            err
        );


        return res.status(500).json({

            message:
                "Failed to load manager rental requests.",

            error: err.message

        });

    }

};


// =====================================================
// VEHICLE MANAGER APPROVE RENTAL
// =====================================================
//
// NOT ALLOWED.
//
// Project requirement:
// Only Administrators may approve or reject requests.
// =====================================================

exports.approveRental = async (req, res) => {

    return res.status(403).json({

        message:
            "Vehicle Managers cannot approve rental requests. Only Administrators can approve requests."

    });

};


// =====================================================
// VEHICLE MANAGER REJECT RENTAL
// =====================================================
//
// NOT ALLOWED.
//
// Project requirement:
// Only Administrators may approve or reject requests.
// =====================================================

exports.rejectRental = async (req, res) => {

    return res.status(403).json({

        message:
            "Vehicle Managers cannot reject rental requests. Only Administrators can reject requests."

    });

};


// =====================================================
// ADMIN APPROVE RENTAL
// =====================================================

exports.adminApproveRental = async (req, res) => {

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
        // ONLY PENDING REQUESTS
        // =================================================

        if (rental.status !== "Pending") {

            return res.status(400).json({

                message:
                    "Only pending rental requests can be approved."

            });

        }


        // =================================================
        // CHECK DOUBLE BOOKING AGAIN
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

            return res.status(400).json({

                message:
                    "This vehicle is already booked for the requested dates."

            });

        }


        // =================================================
        // APPROVE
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
// ADMIN REJECT RENTAL
// =====================================================

exports.adminRejectRental = async (req, res) => {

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
        // ONLY PENDING REQUESTS
        // =================================================

        if (rental.status !== "Pending") {

            return res.status(400).json({

                message:
                    "Only pending rental requests can be rejected."

            });

        }


        // =================================================
        // REJECT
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