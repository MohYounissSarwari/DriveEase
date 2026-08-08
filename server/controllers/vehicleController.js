const db = require("../models");
const { Op } = require("sequelize");

const Vehicle = db.Vehicle;

// =========================
// CREATE VEHICLE
// =========================

exports.createVehicle = async (req, res) => {

    try {

        const vehicle = await Vehicle.create({

            name: req.body.name,
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            category: req.body.category,
            transmission: req.body.transmission,
            fuelType: req.body.fuelType,
            dailyPrice: req.body.dailyPrice,

            availability: true,

            description: req.body.description,

            image: req.file
                ? req.file.filename
                : null,

            managerId: req.user.id

        });

        res.status(201).json(vehicle);

    } catch (err) {

        console.error("CREATE VEHICLE ERROR:", err);

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// GET ALL VEHICLES
// =========================

exports.getAllVehicles = async (req, res) => {

    try {

        const {
            search,
            brand,
            category,
            sort,
            page = 1,
            limit = 100
        } = req.query;


        const where = {};


        // =========================
        // SEARCH
        // =========================

        if (search) {

            where[Op.or] = [

                {
                    name: {
                        [Op.iLike]: `%${search}%`
                    }
                },

                {
                    brand: {
                        [Op.iLike]: `%${search}%`
                    }
                },

                {
                    model: {
                        [Op.iLike]: `%${search}%`
                    }
                }

            ];

        }


        // =========================
        // BRAND FILTER
        // =========================

        if (brand) {

            where.brand = brand;

        }


        // =========================
        // CATEGORY FILTER
        // =========================

        if (category) {

            where.category = category;

        }


        // =========================
        // SORTING
        // =========================

        const order = [];


        if (sort === "asc") {

            order.push([
                "dailyPrice",
                "ASC"
            ]);

        }


        if (sort === "desc") {

            order.push([
                "dailyPrice",
                "DESC"
            ]);

        }


        // =========================
        // GET VEHICLES
        // =========================

        const vehicles = await Vehicle.findAndCountAll({

            where,

            order,

            limit: parseInt(limit),

            offset:
                (parseInt(page) - 1) *
                parseInt(limit)

        });


        res.json({

            totalVehicles: vehicles.count,

            currentPage: Number(page),

            totalPages: Math.ceil(
                vehicles.count /
                parseInt(limit)
            ),

            vehicles: vehicles.rows

        });


    } catch (err) {

        console.error("GET VEHICLES ERROR:", err);

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// GET VEHICLE BY ID
// =========================

exports.getVehicleById = async (req, res) => {

    try {

        const vehicle =
            await Vehicle.findByPk(req.params.id);


        if (!vehicle) {

            return res.status(404).json({

                message:
                    "Vehicle not found."

            });

        }


        res.json(vehicle);


    } catch (err) {

        console.error(
            "GET VEHICLE ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// UPDATE VEHICLE
// =========================

exports.updateVehicle = async (req, res) => {

    try {

        const vehicle =
            await Vehicle.findByPk(req.params.id);


        if (!vehicle) {

            return res.status(404).json({

                message:
                    "Vehicle not found."

            });

        }


        // =========================
        // OWNERSHIP CHECK
        // =========================

        if (
            vehicle.managerId !==
            req.user.id
        ) {

            return res.status(403).json({

                message:
                    "Access denied."

            });

        }


        // =========================
        // UPDATE FIELDS
        // =========================

        const updateData = {

            name: req.body.name,
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            category: req.body.category,
            transmission: req.body.transmission,
            fuelType: req.body.fuelType,
            dailyPrice: req.body.dailyPrice,
            description: req.body.description

        };


        // =========================
        // UPDATE AVAILABILITY
        // =========================

        if (
            req.body.availability !==
            undefined
        ) {

            updateData.availability =
                req.body.availability;

        }


        // =========================
        // UPDATE IMAGE
        // =========================

        if (req.file) {

            updateData.image =
                req.file.filename;

        }


        await vehicle.update(
            updateData
        );


        res.json(vehicle);


    } catch (err) {

        console.error(
            "UPDATE VEHICLE ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// DELETE VEHICLE
// =========================

exports.deleteVehicle = async (req, res) => {

    try {

        const vehicle =
            await Vehicle.findByPk(req.params.id);


        if (!vehicle) {

            return res.status(404).json({

                message:
                    "Vehicle not found."

            });

        }


        // =========================
        // OWNERSHIP CHECK
        // =========================

        if (
            vehicle.managerId !==
            req.user.id
        ) {

            return res.status(403).json({

                message:
                    "Access denied."

            });

        }


        await vehicle.destroy();


        res.json({

            message:
                "Vehicle deleted successfully."

        });


    } catch (err) {

        console.error(
            "DELETE VEHICLE ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// MANAGER DASHBOARD
// =========================

exports.getDashboard = async (req, res) => {

    try {

        const myVehicles =
            await Vehicle.count({

                where: {
                    managerId:
                        req.user.id
                }

            });


        const myVehicleIds =
            await Vehicle.findAll({

                where: {

                    managerId:
                        req.user.id

                },

                attributes: ["id"]

            });


        const vehicleIds =
            myVehicleIds.map(
                vehicle => vehicle.id
            );


        const totalRentalRequests =
            await db.Rental.count({

                where: {

                    vehicleId: {
                        [Op.in]:
                            vehicleIds
                    }

                }

            });


        const approvedRentals =
            await db.Rental.count({

                where: {

                    vehicleId: {
                        [Op.in]:
                            vehicleIds
                    },

                    status:
                        "Approved"

                }

            });


        const pendingRentals =
            await db.Rental.count({

                where: {

                    vehicleId: {
                        [Op.in]:
                            vehicleIds
                    },

                    status:
                        "Pending"

                }

            });


        res.json({

            myVehicles,

            totalRentalRequests,

            approvedRentals,

            pendingRentals

        });


    } catch (err) {

        console.error(
            "MANAGER DASHBOARD ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};
// =========================
// ADMIN - UPDATE ANY VEHICLE
// =========================

exports.adminUpdateVehicle = async (req, res) => {

    try {

        const vehicle = await Vehicle.findByPk(req.params.id);

        if (!vehicle) {

            return res.status(404).json({
                message: "Vehicle not found."
            });

        }

        const updateData = {

            name: req.body.name,
            brand: req.body.brand,
            model: req.body.model,
            year: req.body.year,
            category: req.body.category,
            transmission: req.body.transmission,
            fuelType: req.body.fuelType,
            dailyPrice: req.body.dailyPrice,
            description: req.body.description

        };


        // Update availability if provided

        if (req.body.availability !== undefined) {

            updateData.availability =
                req.body.availability === true ||
                req.body.availability === "true";

        }


        // Update image if a new image was uploaded

        if (req.file) {

            updateData.image =
                req.file.filename;

        }


        await vehicle.update(updateData);


        res.json({

            message: "Vehicle updated successfully.",

            vehicle

        });


    } catch (err) {

        console.error(
            "ADMIN UPDATE VEHICLE ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};


// =========================
// ADMIN - DELETE ANY VEHICLE
// =========================

exports.adminDeleteVehicle = async (req, res) => {

    try {

        const vehicle =
            await Vehicle.findByPk(req.params.id);


        if (!vehicle) {

            return res.status(404).json({

                message:
                    "Vehicle not found."

            });

        }


        await vehicle.destroy();


        res.json({

            message:
                "Vehicle deleted successfully by administrator."

        });


    } catch (err) {

        console.error(
            "ADMIN DELETE VEHICLE ERROR:",
            err
        );

        res.status(500).json({
            error: err.message
        });

    }

};