const User = require("../models/user");

/**
 * POST /api/profile?rollNumber=<value>
 * Protected route - Updates user profile using rollNumber from query parameter
 * Request body: { name, rollNumber, class, department, teacher, phoneNumber }
 * Uses rollNumber query parameter to find the user
 */
const updateProfile = async (req, res) => {
  try {
    const { rollNumber } = req.query;
    const { name, rollNumber: newRollNumber, class: userClass, department, teacher, phoneNumber } = req.body;

    // Validate rollNumber query parameter
    if (!rollNumber) {
      return res.status(400).json({
        success: false,
        message: "rollNumber query parameter is required"
      });
    }

    // Validate that at least one field is provided
    if (!name && !newRollNumber && !userClass && !department && !teacher && !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update profile"
      });
    }

    // Build update object with provided fields
    const updateData = {};
    if (name) updateData.name = name;
    if (newRollNumber) updateData.rollNumber = newRollNumber;
    if (userClass) updateData.class = userClass;
    if (department) updateData.department = department;
    if (teacher) updateData.teacher = teacher;
    if (phoneNumber) updateData.phoneNumber = phoneNumber;

    // Find user by rollNumber and update profile fields
    const user = await User.findOneAndUpdate(
      { rollNumber: rollNumber },
      { $set: updateData },
      { new: true, runValidators: true } // Return updated document
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User with this rollNumber not found"
      });
    }

    // Return updated profile (excluding password and token)
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber
      }
    });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating profile"
    });
  }
};

/**
 * GET /api/profile
 * Protected route - Fetches the logged-in user's profile details
 * Uses req.user.id from authMiddleware
 */
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find user by ID
    const user = await User.findById(userId).select("-password -token");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Return profile details
    return res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        rollNumber: user.rollNumber,
        class: user.class,
        department: user.department,
        teacher: user.teacher,
        phoneNumber: user.phoneNumber
      }
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching profile"
    });
  }
};

/**
 * DELETE /api/profile
 * Protected route - Deletes the logged-in user's profile/account
 * Uses req.user.id from authMiddleware
 */
const deleteProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find user by ID and delete
    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Profile deleted successfully",
      data: {
        id: user._id,
        email: user.email,
        message: "Your account and all associated data have been deleted"
      }
    });
  } catch (error) {
    console.error("Delete profile error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while deleting profile"
    });
  }
};

module.exports = { updateProfile, getProfile, deleteProfile };
