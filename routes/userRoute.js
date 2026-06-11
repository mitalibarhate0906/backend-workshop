const express = require("express");
const router = express.Router();
const { registerUser } = require("../controller/userController");

// POST /api/users/register
router.post("/users/register", registerUser);

// alias: POST /api/auth/register (some clients expect /auth)
router.post("/auth/register", registerUser);

module.exports = router;
