require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const authenticate = require("./middleware/authMiddleware");
const authorize = require("./middleware/roleMiddleware");
const adminRoutes = require("./routes/adminRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");
const rentalRoutes = require("./routes/rentalRoutes");
const path = require("path");

const express = require("express");
const cors = require("cors");

const db = require("./models");

const app = express();

app.get(
    "/me",
    authenticate,
    (req, res) => {

        res.json(req.user);

    }
);
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);
app.use(cors());
app.use(express.json());
app.use("/admin", adminRoutes);
app.use("/vehicles", vehicleRoutes);
app.use("/rentals", rentalRoutes);

app.use("/", authRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "DriveEase API is running successfully."
    });
});

db.sequelize.sync({ alter: true })
.then(() => {
    console.log("✅ Database Synced");
})
.catch((err) => {
    console.log(err);
});
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});