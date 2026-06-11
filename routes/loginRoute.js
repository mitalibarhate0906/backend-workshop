const express = require("express");
const router = express.Router();
const { loginUser } = require("../controller/loginController");

// POST /api/auth/login
router.post("/auth/login", loginUser);

// POST /api/users/login
router.post("/users/login", loginUser);

module.exports = router;
