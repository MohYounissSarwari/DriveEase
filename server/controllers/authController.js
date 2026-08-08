const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = require("../models");

const User = db.User;

// =========================
// REGISTER
// =========================
exports.register = async (req, res) => {
  try {

    const { fullName, email, password, role } = req.body;

    const existingUser = await User.findOne({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Email already exists."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({
      message: "User registered successfully.",
      user
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};

// =========================
// LOGIN
// =========================
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(401).json({
        message: "Invalid email or password."
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN
      }
    );

    res.json({
      message: "Login successful.",
      token
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};