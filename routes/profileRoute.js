const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { updateProfile, getProfile, deleteProfile } = require("../controller/profileController");

/**
 * POST /api/profile
 * Protected route - Update user profile with additional details
 * Requires: Authorization: Bearer <token>
 * Body: { rollNumber, class, department, teacher, phoneNumber }
 */
router.post("/profile", authMiddleware, updateProfile);

/**
 * GET /api/profile
 * Protected route - Get logged-in user's profile details
 * Requires: Authorization: Bearer <token>
 */
router.get("/profile", authMiddleware, getProfile);

/**
 * DELETE /api/profile
 * Protected route - Delete logged-in user's profile/account
 * Requires: Authorization: Bearer <token>
 */
router.delete("/profile", authMiddleware, deleteProfile);

module.exports = router;
