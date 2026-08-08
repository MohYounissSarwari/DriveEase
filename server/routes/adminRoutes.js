const express = require("express");

const router = express.Router();

const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const adminController = require("../controllers/adminController");


// =========================
// ADMIN - USERS
// =========================

router.get(
    "/users",
    authenticate,
    authorize("Admin"),
    adminController.getAllUsers
);

router.delete(
    "/users/:id",
    authenticate,
    authorize("Admin"),
    adminController.deleteUser
);


// =========================
// ADMIN - RENTALS
// =========================

router.get(
    "/rentals",
    authenticate,
    authorize("Admin"),
    adminController.getAllRentals
);

router.patch(
    "/rentals/:id/approve",
    authenticate,
    authorize("Admin"),
    adminController.approveRental
);

router.patch(
    "/rentals/:id/reject",
    authenticate,
    authorize("Admin"),
    adminController.rejectRental
);


// =========================
// ADMIN - DASHBOARD
// =========================

router.get(
    "/dashboard",
    authenticate,
    authorize("Admin"),
    adminController.getDashboard
);


module.exports = router;