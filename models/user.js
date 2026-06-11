const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    token: {
        type: String,
        default: null
    },

    rollNumber: {
        type: String,
        default: null
    },

    class: {
        type: String,
        default: null
    },

    department: {
        type: String,
        default: null
    },

    teacher: {
        type: String,
        default: null
    },

    phoneNumber: {
        type: String,
        default: null
    }
},
{
    timestamps: true
}
);

module.exports = mongoose.model("User", userSchema);