const express = require("express");

const router = express.Router();

const rentalController = require("../controllers/rentalController");

const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");


// =========================
// CUSTOMER
// =========================

// Create rental request
router.post(
    "/",
    authenticate,
    authorize("Customer"),
    rentalController.createRental
);


// Customer dashboard statistics
router.get(
    "/dashboard",
    authenticate,
    authorize("Customer"),
    rentalController.getDashboard
);


// Customer's own rentals
router.get(
    "/",
    authenticate,
    authorize("Customer"),
    rentalController.getMyRentals
);


// =========================
// VEHICLE MANAGER
// =========================

// Get rental requests for manager's vehicles
router.get(
    "/manager",
    authenticate,
    authorize("Vehicle Manager"),
    rentalController.getManagerRentals
);





module.exports = router;